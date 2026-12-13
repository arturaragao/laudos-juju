/* ================= utilidades ================= */
const $ = id => document.getElementById(id);
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
};
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const nowIso = () => new Date().toISOString();
const fmtNum = v => String(v).replace(".", ",");
let sample = null, db = null;

/* ================= protocolos: parser ================= */
function parseProto(block){
  const p = { id:"", titulo:"", grupo:"Outros", cap:"", calc:"", secs:[], notas:[], texto: block.trim() };
  let sec = null;
  for (const raw of block.split("\n")){
    const l = raw.trim(); if (!l) continue;
    let m = l.match(/^@nota(\?)?\s+(.+)$/);
    if (m){ p.notas.push({ texto: m[2].trim(), on: !m[1] }); continue; }
    m = l.match(/^@ref\s+(.+)$/);
    if (m){ (p.refs = p.refs || []).push(m[1].trim()); continue; }
    m = l.match(/^@micro\s+(.*)$/);
    if (m){ (p.micros = p.micros || []).push(m[1].trim()); if (!p.micro) p.micro = m[1].trim(); continue; }
    m = l.match(/^@(\w+)\s+(.*)$/);
    if (m){ p[m[1]] = m[2].trim(); continue; }
    m = l.match(/^##\s*(.+)$/);
    if (m){ sec = { nome:m[1].trim(), fields:[] }; p.secs.push(sec); continue; }
    m = l.match(/^(.+?)\s+(::|:)\s+(.+)$/);
    if (!m) continue;
    if (!sec){ sec = { nome:"", fields:[] }; p.secs.push(sec); }
    let label = m[1].trim(), req = false;
    if (label.endsWith("*")){ req = true; label = label.slice(0,-1).trim(); }
    const spec = m[3].trim(), f = { label, req, multi: m[2] === "::", type:"opt", unit:"", opts:[] };
    let n = spec.match(/^#\s*(.*)$/);
    if (n){ f.type = "num"; f.unit = n[1].trim(); }
    else if (/^_{2,}$/.test(spec)) f.type = "text";
    else {
      f.defs = {};
      f.opts = spec.split("|").map(s => s.trim()).filter(Boolean).map(o => { const k = o.indexOf(" = "); if (k < 0) return o; const c = o.slice(0, k).trim(); f.defs[c] = o.slice(k + 3).trim(); return c; });
    }
    sec.fields.push(f);
  }
  return p;
}
function splitProtos(text){
  return text.split(/\n(?=@id\s)/).map(b => b.trim()).filter(b => b.startsWith("@id")).map(parseProto).filter(p => p.id);
}
const DEFAULTS = splitProtos($("protosDefault").textContent);
const DEF_BY_ID = Object.fromEntries(DEFAULTS.map(p => [p.id, p]));
let custom = {};           // id -> {texto, excluido}
let PROTOS = [];
function rebuildProtos(){
  const out = [];
  for (const d of DEFAULTS){
    const c = custom[d.id];
    if (c && c.excluido) continue;
    out.push(c && c.texto ? Object.assign(parseProto(c.texto), { id:d.id, editado:true }) : d);
  }
  for (const [id, c] of Object.entries(custom)){
    if (DEF_BY_ID[id] || c.excluido || !c.texto) continue;
    const p = parseProto(c.texto); p.id = id; p.editado = true; out.push(p);
  }
  PROTOS = out;
}
const GROUP_ORDER = ["Rotina","Mama","Próstata","Gastrointestinal","Pele","Endócrino","Ginecológico","Urológico","Cabeça e pescoço","Citologia","Biomarcadores","Geral"];
function groupRank(g){ const i = GROUP_ORDER.indexOf(g); return i < 0 ? 50 : i; }

/* ================= estado do caso ================= */
let cur = null;                      // protocolo atual
let vals = {}, spec = {};            // valores por rótulo; textos de "(especificar)"
let src = {};                        // origem do valor: "manual" | "ai" | "calc"
let notaSel = {};                    // notas padrão marcadas neste caso (índice → bool)
let caseId = store.get("sin.caseId") || null;
let caseInfo = { clin:"", mat:"", consenso:false };   // informações clínicas, material e consenso do caso
const allFields = p => p ? p.secs.flatMap(s => s.fields.map(f => Object.assign({ sec:s.nome }, f))) : [];
const needsSpec = o => /\(especificar/i.test(o);
const isRoutine = p => !!p && /^n[aã]o/i.test(p.sinoptico || "");
function isFilled(f){
  const v = vals[f.label];
  if (v == null) return false;
  if (Array.isArray(v)) return v.length > 0;
  return String(v).trim() !== "";
}
function microTemplate(p, i){
  if (!p) return "";
  if (p.micros && p.micros.length > 1) return p.micros[i != null ? i : (p === cur ? microVar : 0)] || p.micro;
  if (p.micro) return p.micro;
  // máscara sem microscopia padrão: monta um texto corrido com lacunas a partir dos itens obrigatórios
  const parts = [];
  for (const s of p.secs){
    const fs = s.fields.filter(f => f.req && !/^p[TNM]$|^Descritor|^Sufixo/.test(f.label));
    if (!fs.length) continue;
    parts.push("<p>" + fs.map(f => {
      const g = f.type === "num" ? `{#${f.unit}}` : f.type === "text" ? "{__}" : "{" + (f.multi ? "+" : "") + f.opts.filter(o => !/^Outro/.test(o)).map(o => o.replace(/[{}|]/g, "").replace(/\s*\(especificar[^)]*\)/i, "")).join("|") + "}";
      return esc(f.label) + ": " + g;
    }).join(". ") + ".</p>");
  }
  return parts.join("");
}
/* ================= lista de protocolos ================= */
function renderList(target, onPick, filter){
  const box = $(target); box.innerHTML = "";
  const q = fold(filter || "").trim();
  const list = q
    ? (() => { const r = PROTOS.map(p => ({ p, s: maskScore(p, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || groupRank(a.p.grupo) - groupRank(b.p.grupo)); const top = r.length ? r[0].s : 0; return r.filter(x => top < 40 || x.s >= 6).map(x => x.p); })()
    : PROTOS.slice().sort((a,b) => groupRank(a.grupo) - groupRank(b.grupo) || a.grupo.localeCompare(b.grupo));
  let g = null;
  if (q && list.length){ const h = document.createElement("div"); h.className = "pgroup"; h.textContent = "Mais parecidas com a busca"; box.append(h); }
  for (const p of list){
    if (!q && p.grupo !== g){ g = p.grupo; const h = document.createElement("div"); h.className = "pgroup"; h.textContent = g; box.append(h); }
    const b = document.createElement("button");
    b.type = "button"; b.className = "pitem"; b.dataset.id = p.id;
    b.setAttribute("aria-pressed", String(target === "plist" ? cur && cur.id === p.id : editId === p.id));
    const ver = (p.cap.match(/\d+\.\d+\.\d+\.\d+/) || [""])[0];
    const tag = (p.fonte ? " · PDF CAP" : p.editado ? " · editado" : "") + (p.micros && p.micros.length > 1 ? ` · ${p.micros.length} variantes` : "");
    b.innerHTML = `<span>${esc(p.titulo)}</span><small>${esc([q ? p.grupo : "", ver, ...tag.split(" · ").filter(Boolean)].filter(Boolean).join(" · "))}</small>`;
    b.onclick = () => onPick(p.id);
    if (target === "plist") b.ondblclick = () => { openProtoEditor(p.id); openModal("protoModal"); };
    box.append(b);
  }
  if (!list.length){ const e = document.createElement("p"); e.className = "hint"; e.style.padding = "8px"; e.textContent = "Nenhum protocolo com esse termo."; box.append(e); }
  if (q){ const f0 = box.querySelector(".pitem"); if (f0) f0.classList.add("kb"); }
}
/* teclado na busca: setas movem a seleção, Enter abre */
function kbMark(items, i){ items.forEach((b, k) => b.classList.toggle("kb", k === i)); if (items[i]) items[i].scrollIntoView({ block:"nearest" }); }
function kbNav(inputId, listId, onEnter){
  const inp = $(inputId);
  inp.addEventListener("keydown", e => {
    if (e.isComposing) return;
    const items = [...$(listId).querySelectorAll(".pitem")];
    if (e.key === "Escape" && inp.value){ e.preventDefault(); e.stopPropagation(); inp.value = ""; inp.dispatchEvent(new Event("input")); return; }
    if (!items.length) return;
    let i = items.findIndex(b => b.classList.contains("kb"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); i = e.key === "ArrowDown" ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1); kbMark(items, i); }
    else if (e.key === "Home" && e.ctrlKey){ e.preventDefault(); kbMark(items, 0); }
    else if (e.key === "End" && e.ctrlKey){ e.preventDefault(); kbMark(items, items.length - 1); }
    else if (e.key === "Enter"){ e.preventDefault(); const b = items[i >= 0 ? i : 0]; if (b) onEnter ? onEnter(b) : b.click(); }
  });
}
let lastTpl = "", microVar = 0;
function selectProto(id, keep){
  const p = PROTOS.find(x => x.id === id); if (!p) return;
  const switching = !!(cur && cur.id !== id);
  if (!keep && switching){ vals = {}; spec = {}; src = {}; notaSel = {}; notaEdit = {}; nocalc = new Set(); lastFilled = ""; }
  cur = p; store.set("sin.pid", id);
  if (!keep) microVar = 0;
  // microscopia: coloca a máscara padrão se a caixa estiver vazia ou ainda com a máscara anterior intacta
  const tpl = microTemplate(p);
  if (!keep){
    const prevHtml = $("micro").innerHTML, prevId = switching ? cur.id : null, touched = switching && microTouched();
    setMicro(tpl);
    if (touched){
      fillStatus(`A microscopia foi trocada pela máscara de ${p.titulo}. `);
      const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Desfazer";
      b.onclick = () => { $("micro").innerHTML = prevHtml; gapCount(); saveDraft(); fillStatus("Texto anterior da microscopia recuperado."); };
      $("fillStatus").append(b);
    }
  }
  lastTpl = tpl; renderMicroVar();
  const routine = isRoutine(p);
  $("pTitle").textContent = p.grupo + " · " + p.titulo;
  $("pCap").textContent = /^sem protocolo/i.test(p.cap) ? p.cap : "Base: CAP " + p.cap + (p.fonte ? " · " + p.fonte : "") + (p.editado && !p.fonte ? " · editado" : "");
  $("microProto").textContent = p.titulo;
  $("checkLabel").textContent = routine ? "Diagnóstico" : "Checklist CAP";
  $("checkLegend").hidden = routine;
  $("prog").hidden = routine;
  if (!$("plist").querySelector(`.pitem[data-id="${id}"]`)) renderList("plist", selectProto, $("busca").value);
  $("plist").querySelectorAll(".pitem").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  renderNotas(); renderForm(); saveDraft(); gapCount();
}
function microTouched(){ return [...$("micro").querySelectorAll(".gap")].some(g => g.dataset.f) || microRealText().replace(/\s+/g, " ").trim() !== nodeText(Object.assign(document.createElement("div"), { innerHTML: tplToHtml(lastTpl) }), () => "").replace(/\s+/g, " ").trim(); }
function notaDefault(i){ return !!(cur && cur.notas[i] && cur.notas[i].on && cfg.notasOn); }
let notaEdit = {};                  // textos de nota alterados só neste caso (índice → texto)
function renderNotas(){
  const box = $("notasBox"); box.innerHTML = "";
  if (!cur) return;
  cur.notas.forEach((n, i) => {
    const l = document.createElement("label"); if (notaEdit[i] != null) l.classList.add("custom");
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = notaSel[i] ?? notaDefault(i);
    c.onchange = () => { notaSel[i] = c.checked; saveDraft(); };
    const t = document.createElement("span"); t.className = "t"; t.textContent = notaEdit[i] ?? n.texto;
    const x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "✕"; x.title = "Remover esta nota da máscara"; x.setAttribute("aria-label", "Remover nota");
    x.onclick = e => { e.preventDefault(); e.stopPropagation(); if (!confirmArmEl(x, "remover?")) return; saveMaskNotas(cur.notas.filter((_, k) => k !== i)); };
    l.append(c, t, x);
    l.addEventListener("dblclick", e => { e.preventDefault(); editNota(l, i); });
    box.append(l);
  });
  extraNotas().forEach((n, k) => {
    const l = document.createElement("label"); l.classList.add("custom", "extra"); l.title = "Nota só deste caso";
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = n.on !== false;
    c.onchange = () => { n.on = c.checked; saveDraft(); };
    const t = document.createElement("span"); t.className = "t"; t.textContent = n.texto;
    const x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "✕"; x.title = "Remover esta nota do caso"; x.setAttribute("aria-label", "Remover nota");
    x.onclick = e => { e.preventDefault(); e.stopPropagation(); extraNotas().splice(k, 1); saveDraft(); renderNotas(); };
    l.append(c, t, x);
    l.addEventListener("dblclick", e => { e.preventDefault(); editNota(l, "x" + k); });
    box.append(l);
  });
  renderImuno(); autoImuno(); syncCaseInfo();
}
function renderNotasAll(){ renderNotas(); }
function extraNotas(){ if (!Array.isArray(notaEdit._extra)) notaEdit._extra = []; return notaEdit._extra; }
function confirmArmEl(el, label){
  if (el.dataset.arm){ delete el.dataset.arm; return true; }
  const old = el.textContent; el.dataset.arm = "1"; el.textContent = label; el.style.opacity = 1;
  setTimeout(() => { if (el.dataset.arm){ delete el.dataset.arm; el.textContent = old; el.style.opacity = ""; } }, 3000);
  return false;
}
function editNota(l, i, isNew){
  const xk = typeof i === "string" && i[0] === "x" ? +i.slice(1) : null;   // nota só deste caso
  const n = xk != null ? extraNotas()[xk] : cur.notas[i] || { texto:"", on:true };
  if (xk != null) i = "_x";
  l.innerHTML = ""; l.onclick = null;
  const ta = document.createElement("textarea"); ta.className = "field ed"; ta.value = notaEdit[i] ?? n.texto; ta.setAttribute("aria-label", "Texto da nota");
  const bar = document.createElement("div"); bar.className = "nbar";
  const mk = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn small " + cls; b.textContent = txt; b.onclick = e => { e.preventDefault(); e.stopPropagation(); fn(); }; bar.append(b); return b; };
  mk("Usar só neste caso", "", () => {
    const v = ta.value.trim();
    if (xk != null){ if (v) Object.assign(n, { texto:v, on:true }); else extraNotas().splice(xk, 1); }
    else if (isNew){ if (v) extraNotas().push({ texto:v, on:true }); }
    else { if (v && v !== n.texto) notaEdit[i] = v; else delete notaEdit[i]; notaSel[i] = true; }
    saveDraft(); renderNotas();
  });
  mk(isNew || xk != null ? "Adicionar à máscara" : "Salvar na máscara", "primary", () => {
    const v = ta.value.trim(); if (!v) return;
    const list = cur.notas.map(x => ({ ...x }));
    if (isNew || xk != null) list.push({ texto:v, on:true }); else list[i] = { ...list[i], texto:v };
    if (xk != null) extraNotas().splice(xk, 1);
    delete notaEdit[i]; notaSel[isNew || xk != null ? list.length - 1 : i] = true; saveMaskNotas(list);
  });
  mk("Cancelar", "ghost", () => renderNotas());
  const pad = document.createElement("span");
  l.append(pad, ta, bar);
  ta.addEventListener("click", e => e.preventDefault());
  ta.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Escape") renderNotas(); });
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
}
$("notaAdd").onclick = () => {
  if (!cur) return;
  const l = document.createElement("label"); $("notasBox").append(l); editNota(l, cur.notas.length, true);
};
async function saveMaskNotas(list){
  const lines = cur.texto.split("\n").filter(x => !/^@nota\??\s/.test(x));
  const hi = lines.reduce((k, x, j) => /^@/.test(x) ? j : k, 0) + 1;
  lines.splice(hi, 0, ...list.map(n => (n.on ? "@nota " : "@nota? ") + n.texto.replace(/\n+/g, " ")));
  const id = cur.id; await persistCustom(id, { texto: lines.join("\n") });
  cur = PROTOS.find(p => p.id === id) || cur;
  renderNotas(); saveDraft(); fillStatus("Notas padrão da máscara atualizadas.", "ok");
}
function notasText(){
  if (!cur) return [];
  return cur.notas.map((n, i) => (notaSel[i] ?? notaDefault(i)) ? (notaEdit[i] ?? n.texto) : null).filter(Boolean)
    .concat(extraNotas().filter(n => n.on !== false).map(n => n.texto), [imunoNota()].filter(Boolean));
}
/* ================= checklist ================= */
function renderForm(){
  const box = $("form"), scroll = box.closest(".pbody"), st = scroll ? scroll.scrollTop : 0;
  const closed = new Set([...box.querySelectorAll("details.sec:not([open])")].map(d => d.dataset.i));
  box.innerHTML = "";
  if (!cur) return;
  cur.secs.forEach((s, si) => {
    const d = document.createElement("details"); d.className = "sec"; d.open = !closed.has(String(si)); d.dataset.i = si;
    d.innerHTML = `<summary>${esc(s.nome || "Campos")}<span class="cnt" data-cnt="${si}"></span></summary>`;
    const body = document.createElement("div"); body.className = "sec-body";
    s.fields.forEach(f => body.append(fieldRow(f)));
    d.append(body); box.append(d);
  });
  refreshState();
  if (scroll) scroll.scrollTop = st;
}
function setVal(f, v, origin){
  if (v == null || v === "" || (Array.isArray(v) && !v.length)){ if (src[f.label] === "calc") nocalc.add(f.label); delete vals[f.label]; delete src[f.label]; }
  else { vals[f.label] = v; src[f.label] = origin || "manual"; }
}
function fieldRow(f){
  const row = document.createElement("div"); row.className = "frow"; row.dataset.label = f.label;
  const lab = document.createElement("div"); lab.className = "flab";
  lab.innerHTML = `<span>${esc(f.label)}${f.req && !isRoutine(cur) ? '<span class="req" title="Obrigatório no CAP">*</span>' : ""}</span><span class="badge" hidden></span>`;
  const ctl = document.createElement("div"); ctl.className = "fctl";
  const id = "f_" + Math.abs(hash(f.label)).toString(36);
  const hasDefs = f.defs && Object.keys(f.defs).length;
  const long = f.opts.some(o => o.length > 26) || f.opts.join("").length > 110;
  if (f.type === "num"){
    ctl.innerHTML = `<div class="numrow"><input class="field" id="${id}" type="text" inputmode="decimal" autocomplete="off" aria-label="${esc(f.label)}"><span class="meta">${esc(f.unit)}</span></div>`;
    const inp = ctl.querySelector("input"); inp.value = vals[f.label] != null ? fmtNum(vals[f.label]) : "";
    inp.oninput = () => { setVal(f, inp.value.trim().replace(",", ".")); changed(true); };
  } else if (f.type === "text"){
    ctl.innerHTML = `<input class="field" id="${id}" type="text" autocomplete="off" aria-label="${esc(f.label)}">`;
    const inp = ctl.querySelector("input"); inp.value = vals[f.label] || "";
    inp.oninput = () => { setVal(f, inp.value.trim() ? inp.value : ""); changed(true); };
  } else if (!f.multi && !hasDefs && f.opts.length > 12){
    const sel = document.createElement("select"); sel.className = "field"; sel.id = id; sel.setAttribute("aria-label", f.label);
    sel.innerHTML = `<option value="">— escolher —</option>` + f.opts.map(o => `<option>${esc(o)}</option>`).join("");
    sel.value = vals[f.label] || "";
    sel.onchange = () => { setVal(f, sel.value); renderSpec(ctl, f); changed(); };
    ctl.append(sel);
  } else {
    const list = document.createElement("div");
    list.className = (long || hasDefs ? "opts" : "chips") + (f.multi ? " multi" : "");
    list.setAttribute("role", "group"); list.setAttribute("aria-label", f.label);
    for (const o of f.opts){
      const b = document.createElement("button"); b.type = "button"; b.dataset.o = o;
      if (list.className.startsWith("opts")) b.innerHTML = hasDefs && f.defs[o] ? `<span><b>${esc(o)}</b><span class="def">${esc(f.defs[o])}</span></span>` : `<span>${esc(o)}</span>`;
      else { b.className = "chip"; b.textContent = o; }
      b.onclick = () => {
        if (f.multi){
          const a = Array.isArray(vals[f.label]) ? vals[f.label].slice() : [];
          const i = a.indexOf(o); if (i >= 0) a.splice(i, 1); else a.push(o);
          setVal(f, a);
        } else setVal(f, vals[f.label] === o ? "" : o);
        syncChips(list, f); renderSpec(ctl, f); changed();
      };
      list.append(b);
    }
    ctl.append(list); syncChips(list, f);
  }
  renderSpec(ctl, f);
  const sug = document.createElement("div"); sug.className = "sugg-slot"; ctl.append(sug);
  row.append(lab, ctl);
  return row;
}
function syncChips(list, f){
  const v = vals[f.label], a = Array.isArray(v) ? v : v ? [v] : [];
  list.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(a.includes(b.dataset.o))));
}
function renderSpec(ctl, f){
  ctl.querySelectorAll(".spec").forEach(n => n.remove());
  const v = vals[f.label], a = Array.isArray(v) ? v : v ? [v] : [];
  for (const o of a.filter(needsSpec)){
    const k = f.label + "|" + o;
    const inp = document.createElement("input"); inp.className = "field spec"; inp.type = "text"; inp.autocomplete = "off";
    inp.placeholder = o.replace(/.*\((especificar[^)]*)\).*/i, "$1"); inp.value = spec[k] || "";
    inp.setAttribute("aria-label", f.label + ": " + inp.placeholder);
    inp.oninput = () => { if (inp.value.trim()) spec[k] = inp.value; else delete spec[k]; changed(true); };
    const slot = ctl.querySelector(".sugg-slot"); slot ? ctl.insertBefore(inp, slot) : ctl.append(inp);
  }
}
function hash(s){ let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
let saveT = null;
function changed(typing){ refreshState(typing); clearTimeout(saveT); saveT = setTimeout(saveDraft, 400); }
function refreshState(typing){
  if (!cur) return;
  if (!typing && applyCalcs()) { renderForm(); return; }
  const routine = isRoutine(cur);
  const fs = allFields(cur), req = fs.filter(f => f.req), ok = req.filter(isFilled).length;
  const pr = $("prog"); pr.textContent = ok === req.length ? `Completo ${ok}/${req.length}` : `Faltam ${req.length - ok} de ${req.length}`; pr.className = "prog " + (ok === req.length ? "done" : "pend");
  document.querySelectorAll("#form .frow").forEach(r => {
    const f = fs.find(x => x.label === r.dataset.label); if (!f) return;
    const fill = isFilled(f);
    r.classList.toggle("filled", fill);
    r.classList.toggle("missing", !routine && f.req && !fill);
    const bd = r.querySelector(".badge"), o = src[f.label];
    bd.hidden = !(fill && (o === "ai" || o === "calc"));
    bd.textContent = o === "calc" ? "calculado" : "Claude";
    bd.title = o === "calc" ? "Calculado pela página a partir dos outros itens" : "Preenchido pelo Claude a partir da microscopia";
  });
  cur.secs.forEach((s, i) => {
    const c = document.querySelector(`[data-cnt="${i}"]`); if (!c) return;
    const miss = routine ? 0 : s.fields.filter(f => f.req && !isFilled(f)).length;
    c.textContent = miss ? `faltam ${miss}` : `${s.fields.filter(isFilled).length}/${s.fields.length}`;
    c.classList.toggle("miss", !!miss);
  });
  renderSuggestions();
}
$("prog").onclick = () => {
  const r = document.querySelector("#form .frow.missing"); if (!r) return;
  r.closest("details").open = true; r.scrollIntoView({ block:"center", behavior:"smooth" });
  const c = r.querySelector("input,select,button"); if (c) c.focus({ preventScroll:true });
};

/* ================= sugestões de pTNM / grau (sem Claude) ================= */
function F(re){ return allFields(cur).find(f => re.test(f.label)); }
function V(re){ const f = F(re); return f ? vals[f.label] : undefined; }
function N(re){ const f = F(re); const v = f ? vals[f.label] : undefined; if (v == null || v === "") return null; const n = parseFloat(String(v).replace(",", ".")); if (isNaN(n)) return null; return f.unit === "cm" ? Math.round(n * 100) / 10 : n; }  // tamanhos sempre em mm
function lnCount(s){
  // "todos livres" sem número → 0 comprometidos
  const st = V(/^Estado dos linfonodos/), f = F(/^Linfonodos comprometidos$/);
  if (f && !isFilled(f) && has(st, "Todos")) s.push({ label:f.label, value:"0", why:"todos livres", text:true });
  return N(/^Linfonodos comprometidos$/) ?? (has(st, "Todos") ? 0 : null);
}
const has = (v, t) => Array.isArray(v) ? v.some(x => fold(x).startsWith(fold(t))) : v != null && fold(v).startsWith(fold(t));
function opt(re, prefix){ const f = F(re); if (!f) return null; return f.opts.find(o => fold(o) === fold(prefix)) || f.opts.find(o => fold(o).startsWith(fold(prefix))) || null; }
function sug(list, re, prefix, why){ const f = F(re), o = opt(re, prefix); if (f && o) list.push({ label:f.label, value:o, why }); }
function nByCount(pos, cuts){ for (const [max, cat] of cuts) if (pos <= max) return cat; return cuts[cuts.length-1][1]; }
const CALC = {
  mama(s){
    const size = N(/maior foco invasivo|extensão do carcinoma invasivo/i);
    if (size != null && !/biópsia/i.test(cur.titulo)){
      let t = size <= 1 ? "pT1mi" : size <= 5 ? "pT1a" : size <= 10 ? "pT1b" : size <= 20 ? "pT1c" : size <= 50 ? "pT2" : "pT3";
      const pele = V(/^Pele$/), par = V(/parede torácica/);
      if (has(par, "Invasão da parede")) t = "pT4a";
      if (has(pele, "Ulceração") || has(pele, "Nódulos")) t = "pT4b";
      sug(s, /^pT$/, t, `${fmtNum(size)} mm`);
    }
    const sc = [/Formação tubular/, /Pleomorfismo/, /Contagem mitótica/].map(r => { const v = V(r); const m = v && String(v).match(/Escore (\d)/); return m ? +m[1] : null; });
    if (sc.every(x => x)){ const t = sc[0] + sc[1] + sc[2]; sug(s, /^Grau histológico \(Nottingham\)$/, t <= 5 ? "Grau 1" : t <= 7 ? "Grau 2" : "Grau 3", `escore ${t}`); }
    const macro = N(/macrometástase/), micro = N(/micrometástase/), itc = N(/células tumorais isoladas/), tot = N(/^Total de linfonodos/);
    if (tot != null){
      let n = "pN0";
      if (macro >= 10) n = "pN3a"; else if (macro >= 4) n = "pN2a"; else if (macro >= 1) n = "pN1a"; else if (micro >= 1) n = "pN1mi"; else if (itc >= 1) n = "pN0(i+)";
      sug(s, /^pN$/, n, "linfonodos axilares");
    }
  },
  prostata(s){
    const p = parseInt(V(/Gleason primário/)), q = parseInt(V(/Gleason secundário/));
    if (p && q){
      const t = p + q, g = t <= 6 ? 1 : t === 7 ? (p === 3 ? 2 : 3) : t === 8 ? 4 : 5;
      sug(s, /Grupo de grau/, "Grupo de grau " + g, `${p}+${q}=${t}`);
      const f = F(/Escore de Gleason total/); if (f && vals[f.label] !== `${p}+${q}=${t}`) s.push({ label:f.label, value:`${p}+${q}=${t}`, why:"soma dos padrões", text:true });
    }
    if (/Prostatectomia/.test(cur.titulo)){
      const ves = V(/Invasão de vesícula seminal/), eep = V(/Extensão extraprostática/), col = V(/Invasão do colo vesical/);
      if (ves || eep){ sug(s, /^pT$/, has(ves, "Presente") ? "pT3b" : (has(eep, "Presente") || has(col, "Invasão")) ? "pT3a" : "pT2", "extensão"); }
    }
    const tot = N(/^Total de linfonodos/), pos = N(/^Linfonodos comprometidos/);
    if (tot != null && pos != null) sug(s, /^pN$/, pos > 0 ? "pN1" : "pN0", `${pos}/${tot}`);
  },
  colon(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Sem evidência","pT0"],["Sem invasão","pTis"],["Invade a lâmina própria","pTis"],["Carcinoma intramucoso","pTis"],["Invade a submucosa","pT1"],["Invade a muscular própria","pT2"],["Invade através","pT3"],["Invade o peritônio","pT4a"],["Invade diretamente","pT4b"],["Adere","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = lnCount(s), td = has(V(/^Depósitos tumorais$/), "Presentes");
    if (pos != null){ const n = pos === 0 ? (td ? "pN1c" : "pN0") : nByCount(pos, [[1,"pN1a"],[3,"pN1b"],[6,"pN2a"],[1e9,"pN2b"]]); sug(s, /^pN$/, n, `${pos} linfonodo(s)` + (td && pos === 0 ? " + depósitos" : "")); }
    const lnSt = F(/^Estado dos linfonodos/);
    if (lnSt && !isFilled(lnSt) && pos != null) sug(s, /^Estado dos linfonodos/, pos > 0 ? "Neoplasia presente" : "Todos", "contagem");
  },
  apendice(s){
    const ext = V(/^Extensão tumoral/), tipo = V(/^Tipo histológico/);
    const order = [["Tumor invade a lâmina","pTis"],["Mucina acelular invade a submucosa","pT1"],["Tumor invade a submucosa","pT1"],["Mucina acelular invade a muscular","pT2"],["Tumor invade a muscular","pT2"],["Mucina acelular invade a subserosa","pT3"],["Tumor invade através","pT3"],["Mucina acelular invade o peritônio","pT4a"],["Tumor invade o peritônio","pT4a"],["Tumor invade diretamente","pT4b"]];
    let best = null;
    for (const [k, t] of order) if (has(ext, k)) best = t;
    if (best){
      if (has(tipo, "Neoplasia mucinosa apendicular de baixo grau") && ["pTis","pT1","pT2"].includes(best)) best = "pTis (LAMN)";
      sug(s, /^pT$/, best, "extensão mais profunda");
    }
    const pos = lnCount(s), td = has(V(/^Depósitos tumorais$/), "Presentes");
    if (pos != null) sug(s, /^pN$/, pos === 0 ? (td ? "pN1c" : "pN0") : nByCount(pos, [[1,"pN1a"],[3,"pN1b"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  estomago(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Sem evidência","pT0"],["Carcinoma in situ","pTis"],["Invade a lâmina própria","pT1a"],["Invade a muscular da mucosa","pT1a"],["Invade a submucosa","pT1b"],["Invade a muscular própria","pT2"],["Penetra o tecido conjuntivo subseroso","pT3"],["Invade o tecido conjuntivo","pT3"],["Invade a serosa","pT4a"],["Invade diretamente","pT4b"],["Invade estruturas","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = lnCount(s); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[2,"pN1"],[6,"pN2"],[15,"pN3a"],[1e9,"pN3b"]]), `${pos} linfonodo(s)`);
    const lnSt = F(/^Estado dos linfonodos/);
    if (lnSt && !isFilled(lnSt) && pos != null) sug(s, /^Estado dos linfonodos/, pos > 0 ? "Neoplasia presente" : "Todos", "contagem");
  },
  esofago(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Displasia","pTis"],["Invade a lâmina","pT1a"],["Invade a muscular da mucosa","pT1a"],["Invade a submucosa","pT1b"],["Invade a muscular própria","pT2"],["Invade a adventícia","pT3"],["Invade a pleura","pT4a"],["Invade aorta","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[2,"pN1"],[6,"pN2"],[1e9,"pN3"]]), `${pos} linfonodo(s)`);
  },
  pancreas(s){
    const size = N(/^Tamanho do tumor/);
    if (size != null) sug(s, /^pT$/, size <= 5 ? "pT1a" : size <= 10 ? "pT1b" : size <= 20 ? "pT1c" : size <= 40 ? "pT2" : "pT3", `${fmtNum(size)} mm (pT4 se envolver AMS, tronco celíaco ou hepática comum)`);
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[3,"pN1"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  vesicula(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Carcinoma in situ","pTis"],["Invade a lâmina","pT1a"],["Invade a camada muscular","pT1b"],["Invade o tecido perimuscular, lado peritoneal","pT2a"],["Invade o tecido perimuscular, lado hepático","pT2b"],["Perfura","pT3"],["Invade veia porta","pT4"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[3,"pN1"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  chc(s){
    const n = N(/Número de tumores/), size = N(/Tamanho do maior tumor/), vas = V(/^Invasão vascular/);
    if (n == null || size == null) return;
    let t;
    if (has(vas, "Grandes")) t = "pT4";
    else if (n === 1) t = size <= 20 ? "pT1a" : has(vas, "Não identificada") ? "pT1b" : "pT2";
    else t = size <= 50 ? "pT2" : "pT3";
    sug(s, /^pT$/, t, `${n} tumor(es), maior ${fmtNum(size)} mm`);
  },
  gist(s){
    const size = N(/^Tamanho do tumor/);
    if (size != null) sug(s, /^pT$/, size <= 20 ? "pT1" : size <= 50 ? "pT2" : size <= 100 ? "pT3" : "pT4", `${fmtNum(size)} mm`);
    const mit = N(/Índice mitótico/); if (mit != null) sug(s, /^Grau histológico/, mit <= 5 ? "G1" : "G2", `${fmtNum(mit)}/5 mm²`);
  },
  melanoma(s){
    let b = N(/Breslow/); if (b == null) return;
    b = Math.round(b * 10) / 10; const u = has(V(/^Ulceração$/), "Presente");
    const t = b < 0.8 ? (u ? "pT1b" : "pT1a") : b <= 1 ? "pT1b" : b <= 2 ? (u ? "pT2b" : "pT2a") : b <= 4 ? (u ? "pT3b" : "pT3a") : (u ? "pT4b" : "pT4a");
    sug(s, /^pT$/, t, `Breslow ${fmtNum(b.toFixed(1))} mm${u ? ", ulcerado" : ""}`);
  },
  cec(s){
    const size = N(/Maior dimensão/), dep = N(/Profundidade de invasão/);
    if (size == null) return;
    let t = size <= 20 ? "pT1" : size <= 40 ? "pT2" : "pT3", why = `${fmtNum(size)} mm`;
    const pni = V(/Invasão perineural/), fat = V(/além da gordura/), os = V(/Invasão óssea/);
    if ((dep != null && dep > 6) || has(fat, "Presente") || has(pni, "Presente, nervo ≥") || has(os, "Erosão")){ t = "pT3"; why += ", fator de alto risco"; }
    if (has(os, "Invasão da medular")) t = "pT4a";
    sug(s, /^pT$/, t, why);
  },
  tireoide(s){
    const size = N(/Tamanho do maior tumor/), ete = V(/Extensão extratireoidiana/);
    let t = null, why = "";
    if (has(ete, "Macroscópica, fáscia")) { t = "pT4b"; why = "extensão macroscópica"; }
    else if (has(ete, "Macroscópica, tecido")) { t = "pT4a"; why = "extensão macroscópica"; }
    else if (has(ete, "Macroscópica, apenas")) { t = "pT3b"; why = "músculos pré-tireoidianos"; }
    else if (size != null){ t = size <= 10 ? "pT1a" : size <= 20 ? "pT1b" : size <= 40 ? "pT2" : "pT3a"; why = `${fmtNum(size)} mm`; }
    if (t) sug(s, /^pT$/, t, why);
  },
  rim(s){
    const size = N(/^Tamanho do tumor/), ext = V(/^Extensão tumoral/);
    let t = null, why = "extensão";
    if (has(ext, "Além da fáscia") || has(ext, "Adrenal")) t = "pT4";
    else if (has(ext, "Veia cava acima")) t = "pT3c";
    else if (has(ext, "Veia cava inferior abaixo")) t = "pT3b";
    else if (has(ext, "Gordura") || has(ext, "Veia renal") || has(ext, "Sistema pielocalicial")) t = "pT3a";
    else if (size != null){ t = size <= 40 ? "pT1a" : size <= 70 ? "pT1b" : size <= 100 ? "pT2a" : "pT2b"; why = `${fmtNum(size)} mm, limitado ao rim`; }
    if (t) sug(s, /^pT$/, t, why);
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, pos > 0 ? "pN1" : "pN0", `${pos} linfonodo(s)`);
  }
};
let nocalc = new Set();
function calcList(){ const list = []; if (cur && CALC[cur.calc]) try{ CALC[cur.calc](list); }catch(e){} return list; }
function applyCalcs(){
  let ch = false;
  if (!cfg.autoCalc) return false;
  for (const sg of calcList()){
    const f = allFields(cur).find(x => x.label === sg.label);
    if (!f || isFilled(f) || nocalc.has(sg.label)) continue;
    vals[sg.label] = sg.value; src[sg.label] = "calc"; ch = true;
  }
  return ch;
}
function renderSuggestions(){
  document.querySelectorAll("#form .sugg-slot").forEach(n => n.innerHTML = "");
  if (!cur || !CALC[cur.calc]) return;
  for (const sg of calcList()){
    if (vals[sg.label] === sg.value) continue;
    const row = [...document.querySelectorAll("#form .frow")].find(r => r.dataset.label === sg.label); if (!row) continue;
    const slot = row.querySelector(".sugg-slot");
    const d = document.createElement("span"); d.className = "sugg";
    d.innerHTML = `Pelos dados: <b>${esc(sg.value)}</b> <span class="meta">(${esc(sg.why)})</span>`;
    const b = document.createElement("button"); b.type = "button"; b.textContent = "Aplicar";
    b.onclick = () => { vals[sg.label] = sg.value; src[sg.label] = "calc"; renderForm(); changed(); };
    d.append(b); slot.append(d);
  }
}

/* ================= texto do sinóptico e do laudo ================= */
function displayOpt(f, o){
  if (!needsSpec(o)) return o;
  const t = (spec[f.label + "|" + o] || "").trim();
  const base = o.replace(/\s*\(especificar[^)]*\)/i, "").trim();
  if (!t) return base;
  if (/^(outro|outra)s?$/i.test(base)) return t;
  return base + ": " + t;
}
function displayVal(f){
  const v = vals[f.label];
  if (f.type === "num"){ const u = f.unit; return fmtNum(v) + (u ? (/^[%/]/.test(u) ? "" : " ") + u : ""); }
  if (f.type === "text") return String(v).trim();
  if (Array.isArray(v)) return v.map(o => displayOpt(f, o)).join("; ");
  return displayOpt(f, v);
}
function tnmString(){
  if (!cur) return "";
  const g = re => { const f = allFields(cur).find(x => re.test(x.label) && isFilled(x)); return f ? String(vals[f.label]) : ""; };
  let t = g(/^pT$/); if (!t) return "";
  let n = g(/^pN$/), m = g(/^pM$/);
  const d = vals["Descritor TNM"], ds = Array.isArray(d) ? d.map(x => x.split(" ")[0]) : [];
  const y = ds.includes("y") ? "y" : "", r = ds.includes("r") ? "r" : "";
  const mult = ds.includes("m") || /^\(m\)/.test(g(/^Sufixo T$/));
  t = /não atribuído/i.test(t) ? "pTX" : t.replace(/\s*\(.*\)$/, "").replace(/\s+/g, "");
  let s = r + y + t + (mult ? "(m)" : "");
  if (n && !/^Não aplicável/i.test(n)){
    n = /não atribuído/i.test(n) ? "NX" : n.replace(/^p/, "").replace(/\s*\((?!i\+|mol\+|sn|f).*\)$/, "");
    s += n + (/^\(sn\)/.test(g(/^Sufixo linfonodal/)) ? "(sn)" : "");
  }
  if (m && /M1/.test(m)) s += m.replace(/^p/, "").replace(/\s*\(.*\)$/, "");
  return s;
}
const EMPTY_VAL = /^(nenhum(a)?( identificad[oa]s?)?|não (solicitad|realizad|aplicável|identificad)[oa]s?|sem (alterações|achados)|ausentes?|—|-)\.?$/i;
function synLines(){
  const out = [];
  if (!cur || isRoutine(cur)) return out;
  for (const s of cur.secs){
    if (/^diagn[oó]stico$/i.test(s.nome.trim())) continue;   // o diagnóstico já vai no quadro
    const isTnm = /pTNM/i.test(s.nome);
    let items = s.fields.filter(isFilled).filter(f => !(isTnm && /^(pT|pN|pM|Descritor TNM|Sufixo linfonodal|Sufixo T)$/.test(f.label))).map(f => ({ label:f.label, value:displayVal(f) }));
    if (isTnm && tnmString()){
      const defs = [];
      if (cfg.tnmDefs) for (const k of ["pT","pN","pM"]){
        const f = s.fields.find(x => x.label === k); if (!f || !isFilled(f)) continue;
        const v = vals[f.label], d = f.defs && f.defs[v];
        if (d) defs.push({ label:v, value:d });
      }
      items.unshift({ label:"Estadiamento patológico (pTNM)", value:tnmString() }, ...defs);
    }
    if (/achados adicionais|estudos (especiais|auxiliares|complementares)|coment[aá]rios?$|^outros achados/i.test(s.nome) || /achados adicionais|estudos especiais|coment/i.test(s.nome))
      items = items.filter(it => !EMPTY_VAL.test(String(it.value).trim()));
    if (!items.length) continue;
    if (s.nome && cfg.sec === "caps") out.push({ sec:s.nome.toUpperCase().replace("PTNM", "pTNM").replace(" ED.)", " ed.)").replace(" VERSÃO)", " versão)") });
    out.push(...items);
  }
  return out;
}
function fieldsText(){ return cur ? allFields(cur).filter(isFilled).map(f => `${f.label}: ${displayVal(f)}`).join("\n") : ""; }
function synText(){ return synLines().map(l => l.sec ? l.sec : `${l.label}: ${l.value}`).join("\n"); }
function fillPattern(pat){
  // {Rótulo} = valor do campo; [ ... ] some se algum {Rótulo} de dentro estiver vazio
  const val = lab => { const f = allFields(cur).find(x => fold(x.label) === fold(lab)); return f && isFilled(f) ? displayVal(f) : ""; };
  const sub = t => t.replace(/\{([^{}]+)\}/g, (m, k) => k === "pTNM" ? tnmString() : val(k));
  let s = pat.replace(/\[([^\[\]]*)\]/g, (m, inner) => { const ks = [...inner.matchAll(/\{([^{}]+)\}/g)].map(x => x[1]); return ks.every(k => (k === "pTNM" ? tnmString() : val(k))) ? sub(inner) : ""; });
  s = sub(s).replace(/\s+([,.;])/g, "$1").replace(/([,;])\s*([.;])/g, "$2").replace(/\s{2,}/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
function autoDiagnosis(){
  if (!cur) return "";
  if (cur.diag) return fillPattern(cur.diag);
  if (cfg.diagMode !== "completo"){
    const f = allFields(cur).find(x => /^Tipo histológico|^Subtipo histológico|^Diagnóstico$/.test(x.label) && isFilled(x));
    if (f) return displayVal(f).replace(/\s*\((ductal|OMS)\)$/i, "");
    const t = microRealText().match(/compatível com ([^.,;]+)/i);
    return t ? t[1].charAt(0).toUpperCase() + t[1].slice(1) : "";
  }
  const pick = re => { const f = allFields(cur).find(x => re.test(x.label) && isFilled(x)); return f ? displayVal(f) : null; };
  const parts = [];
  const tipo = pick(/^Tipo histológico|^Subtipo histológico/);
  if (tipo) parts.push(tipo);
  const grau = pick(/^Grupo de grau|^Grau histológico \(Nottingham\)|^Grau histológico|^Grau FIGO|^Grau nucleolar|^Grau nuclear|^Grau$/);
  if (grau){
    let g = grau.replace(/^Grau (\d) \(escore [^)]*\)/, "grau histológico $1 (Nottingham)").replace(/^FIGO grau/, "grau FIGO").replace(/^G(\d), (.+)$/, "$2 (G$1)");
    parts.push(/^grau|^grupo|diferenciad/i.test(g) ? g.charAt(0).toLowerCase() + g.slice(1) : "grau histológico: " + g.charAt(0).toLowerCase() + g.slice(1));
  }
  const gl = pick(/Escore de Gleason total/); if (gl) parts.push("escore de Gleason " + gl);
  const tam = allFields(cur).find(x => /^Tamanho|maior foco invasivo|^Maior dimensão|Breslow|^Extensão \(tamanho\)|Maior extensão horizontal/.test(x.label) && isFilled(x));
  if (tam) parts.push((/Breslow/.test(tam.label) ? "espessura de Breslow de " : "medindo ") + displayVal(tam));
  let txt = parts.join(", ");
  const marg = allFields(cur).filter(x => /^Margens?\b/.test(x.label) && isFilled(x) && x.type === "opt");
  if (marg.length){
    const all = marg.map(x => fold(displayVal(x)));
    if (all.some(v => /comprometid|presente na margem/.test(v))) txt += "; margem cirúrgica comprometida (ver resumo sinóptico)";
    else if (all.every(v => /livre|nao aplicavel/.test(v))) txt += "; margens cirúrgicas livres";
  }
  const pos = pick(/^Linfonodos comprometidos$|^Linfonodos com macrometástase/), tot = pick(/^Total de linfonodos examinados$/);
  if (pos != null && tot != null) txt += `; ${pos === "0" ? "ausência de metástase em" : pos + " de"} ${tot} linfonodo(s) examinado(s)` + (pos === "0" ? "" : " com metástase");
  const tnm = tnmString(); if (tnm) txt += `; ${tnm}`;
  const figo = pick(/^FIGO/); if (figo) txt += `; FIGO ${figo}`;
  return txt ? txt.charAt(0).toUpperCase() + txt.slice(1) + "." : "";
}
function capsDiag(t){
  if (!cfg.caps) return t;
  const keep = [];
  const s = t.replace(/\b(r?y?p[TNM][\w()+]*|mm²?|cm|mitoses\/\d+ mm²|\/\d+ mm²)/g, m => { keep.push(m); return `\u0000${keep.length - 1}\u0000`; });
  return s.toUpperCase().replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
}
/* ---------- modelo e formato ---------- */
const TPL_OLD = `MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

NOTA:
{nota}

{sinoptico}

Relatório baseado no protocolo do College of American Pathologists (CAP) {cap}; estadiamento pela {ajcc}.`;
const TPL_V2 = `INFORMAÇÕES CLÍNICAS: {clinica}
MATERIAL: {material}

MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

{sinoptico}

NOTAS:
{nota}

REFERÊNCIAS:
{referencias}

{consenso}`;
const TPL_DEFAULT = `MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

{sinoptico}

NOTAS:
{nota}

REFERÊNCIAS:
{referencias}

{consenso}`;
const CFG_DEF = { tpl: TPL_DEFAULT, font: "Arial", size: "12", sec: "caps", lab: "frase", labV3: true, caps: true, theme: "", microSize: 15, zoom: 100, density: "comfy", autoFill: true, autoDelay: 3, autoCalc: true, notasOn: true, tabGap: true, autoNext: true, tnmDefs: true, refLine: true, gapMode: "blank", tier: "default", confCopy: false, startMask: "", learn: true, autoConf: true, diagBox: true, notaDash: true, diagMode: "tipo" };
let cfg = Object.assign({}, CFG_DEF);
try{ Object.assign(cfg, JSON.parse(store.get("sin.cfg") || "{}")); }catch(e){}
function migrateTpl(){
  if (!cfg.tpl || cfg.tpl.trim() === TPL_OLD.trim() || cfg.tpl.trim() === TPL_V2.trim()) cfg.tpl = TPL_DEFAULT;
  if (!cfg.labV3){ if (cfg.lab === "plain") cfg.lab = "frase"; cfg.labV3 = true; }
  if (/\{macroscopia\}/.test(cfg.tpl) && /8ª edição do AJCC\.$/.test(cfg.tpl.trim())) cfg.tpl = TPL_DEFAULT;
  cfg.tpl = cfg.tpl.replace(/^RESUMO SINÓPTICO[^\n]*\{protocolo\}:\s*\n\{sinoptico\}\n?/m, "{sinoptico}\n\n");
}
migrateTpl();
const FONTS = ["Arial","Calibri","Cambria","Georgia","Segoe UI","Tahoma","Times New Roman","Verdana"];
const SIZES = ["9","10","10.5","11","12","13","14"];
const pstyle = () => `margin:0;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
function applyFormat(){
  const r = document.documentElement.style;
  r.setProperty("--doc-font", cfg.font);
  r.setProperty("--doc-size", cfg.size + "pt");
  r.setProperty("--micro-size", (cfg.microSize || 15) + "px");
  r.setProperty("--sheet-zoom", (cfg.zoom || 100) / 100);
  document.body.classList.toggle("compact", cfg.density === "compact");
  if (typeof applyTheme === "function") applyTheme(cfg.theme || "");
  $("fmtLabel").textContent = `${cfg.font} ${fmtNum(cfg.size)}`;
}
const isHeading = t => /:\s*$/.test(t) && t === t.toUpperCase() && /[A-ZÀ-Ý]/.test(t);
function P(inner){ return `<p style="${pstyle()}">${inner || "<br>"}</p>`; }
function frase(label, value){
  let v = String(value).trim();
  if (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(v) && !/^(Nottingham|Gleason|Breslow|Clark|Lauren|Silva|Banff|Paget|Hans)\b/.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
  if (!/[.!?)]$/.test(v) || /\)$/.test(v)) v += /[.!?]$/.test(v) ? "" : ".";
  return `${label}: ${v}`;
}
function synHtml(){
  return synLines().map(l => {
    if (l.sec) return P(`<b>${esc(l.sec)}</b>`);
    if (cfg.lab === "bold") return P(`<b>${esc(l.label)}:</b> ${esc(l.value)}`);
    if (cfg.lab === "dash") return P(`- ${esc(l.label)}: ${esc(l.value)}`);
    if (cfg.lab === "frase") return P(esc(frase(l.label, l.value)));
    return P(`${esc(l.label)}: ${esc(l.value)}`);
  });
}
const BOX_STYLE = "border:1.5px solid #3A9CA6;padding:6px 12px;margin:2px 0";
const smallStyle = () => `margin:0;font-family:${cfg.font},Helvetica,sans-serif;font-size:${Math.max(7, (+cfg.size || 12) - 3)}pt`;
function caseMaterial(){ const m = (caseInfo.mat || "").trim() || (cur && cur.material && !/__/.test(cur.material) ? cur.material : ""); return m.replace(/:\s*$/, ""); }
function diagBlock(diagText, notas){
  const mat = (caseMaterial().split(/\.\s+/).filter(x => x.trim()).pop() || "").replace(/\.$/, "");
  const lines = [];
  if (mat) lines.push(P(`<b>${esc(mat)}:</b>`));
  for (const t of String(diagText).split("\n").filter(x => x.trim())) lines.push(P(esc(t)));
  if (lines.length && cur && /^s/i.test(cur.vernotas || "") && notas && notas.length) lines.push(P("Ver notas."));
  const hf = cur && allFields(cur).find(f => /Hans/.test(f.label) && isFilled(f));
  if (hf && !/^Não aplicável/i.test(vals[hf.label])) lines.push(P(esc(`Subtipo, segundo HANS et al. (2004): ${vals[hf.label]}.`)));
  if (!lines.length) return [];
  return cfg.diagBox ? [`<div data-box="1" style="${BOX_STYLE}">${lines.join("")}</div>`] : lines;
}
function buildReport(parts){
  const notas = parts.nota != null ? [parts.nota] : [...notasText(), $("nota").value.trim()].filter(Boolean);
  const diag = capsDiag((parts.diagnostico ?? autoDiagnosis()).trim());
  const refs = cfg.refLine ? refsFor(cur) : [];
  const map = {
    macroscopia: "",
    clinica: (caseInfo.clin || "").trim(),
    material: caseMaterial(),
    ajcc: cur && cur.ajcc ? cur.ajcc : "8ª edição do AJCC",
    diagnostico: diag,
    nota: notas.map(n => cfg.notaDash && notas.length && !/^[-•]/.test(n) ? "- " + n : n).join("\n").trim(),
    referencias: refs.length ? "x" : "",
    consenso: caseInfo.consenso ? "* Este caso foi submetido à reunião de consenso entre os médicos patologistas desta instituição." : "",
    protocolo: cur ? `${cur.grupo} · ${cur.titulo}` : "",
    cap: cur && !/^sem protocolo/i.test(cur.cap) && cfg.refLine ? cur.cap.replace(/\s*\(confira.*\)$/i, "") : ""
  };
  const micro = parts.microscopia != null ? String(parts.microscopia).split(/\n+/).filter(Boolean).map(t => P(esc(t))) : [...(typeof ihqTableHtml === "function" ? ihqTableHtml() : []), ...microReportBlocks()];
  map.microscopia = micro.length ? "x" : "";
  const syn = synHtml();
  const out = [], BL = P("");
  const tpl = cur && cur.tpl ? cur.tpl.replace(/\\n/g, "\n") : cfg.tpl;
  for (const line of tpl.split("\n")){
    const k = line.trim();
    if (k === "{sinoptico}"){ if (syn.length) out.push(...syn); continue; }
    if (k === "{microscopia}"){ if (micro.length) out.push(...micro); continue; }
    if (k === "{diagnostico}"){ out.push(...diagBlock(diag, notas)); continue; }
    if (k === "{referencias}"){ for (const r of refs) out.push(`<p style="${smallStyle()}">${esc(r)}</p>`); continue; }
    if (k === "{consenso}"){ if (map.consenso) out.push(`<p style="${smallStyle()}">${esc(map.consenso)}</p>`); continue; }
    const phs = [...line.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    const bare = line.replace(/\{\w+\}/g, "").trim();
    const head = bare && bare === bare.toUpperCase() && /[A-ZÀ-Ý]/.test(bare) && /:\s*$/.test(line);
    if (phs.length && phs.every(k => !map[k]) && !head) continue;
    const text = line.replace(/\{(\w+)\}/g, (m, k) => map[k] != null ? map[k] : m);
    if (!text.trim()){ if (out.length && out[out.length-1] !== BL) out.push(BL); continue; }
    if (head){ out.push(`<p data-h="1" style="${pstyle()}"><b>${esc(text)}</b></p>`); continue; }
    const lab = text.match(/^([A-ZÀ-ÝÇ][A-ZÀ-ÝÇ ()/]+:)\s*(\S[\s\S]*)$/);
    if (lab){ const [first, ...rest] = lab[2].split("\n"); out.push(P(`<b>${esc(lab[1])}</b> ${esc(first)}`)); rest.forEach(r => out.push(P(esc(r)))); continue; }
    for (const sub of text.split("\n")) out.push(P(esc(sub)));
  }
  // remove títulos que ficaram sem conteúdo (ex.: NOTAS: vazia)
  const res = [];
  for (let i = 0; i < out.length; i++){
    if (out[i].includes("data-h") && (i + 1 >= out.length || out[i+1] === BL || out[i+1].includes("data-h"))) continue;
    res.push(out[i]);
  }
  const html = [];
  for (const h of res){ if (h === BL && (!html.length || html[html.length-1] === BL)) continue; html.push(h); }
  while (html.length && html[html.length-1] === BL) html.pop();
  return html.join("").replace(/ data-h="1"/g, "");
}
function laudoText(){
  const el = $("laudo");
  const ps = [...el.querySelectorAll("p,div,li,tr")].filter(n => n.tagName === "TR" ? true : !n.querySelector("p,div,li,table") && !n.closest("tr"));
  if (ps.some(n => n.tagName === "TR")) return [...ps].map(n => n.tagName === "TR" ? [...n.cells].map(c => c.innerText.trim()).join(" | ") : n.innerText.replace(/\n$/, "")).join("\n").trim();
  if (!ps.length) return el.innerText.trim();
  return [...ps].map(p => p.innerText.replace(/\n$/, "")).join("\n").trim();
}
function montar(){
  if (!cur){ setStatus("Escolha um protocolo na lista.", "err"); return; }
  $("laudo").innerHTML = buildReport({});
  resetReview(); saveDraft();
  const miss = isRoutine(cur) ? 0 : allFields(cur).filter(f => f.req && !isFilled(f)).length;
  const gaps = [...$("micro").querySelectorAll(".gap")].filter(g => !g.dataset.f).length;
  const msg = [miss ? `faltam ${miss} itens obrigatórios do checklist (em rosa)` : "", gaps ? `a microscopia ainda tem ${gaps} lacuna(s) sem escolha` : ""].filter(Boolean).join(" e ");
  setStatus(msg ? `Laudo montado, mas ${msg}. As lacunas vazias aparecem como ____ (ou somem, conforme as configurações).` : "Laudo montado com o checklist completo.", msg ? "" : "ok");
}

/* ================= status / erros ================= */
function setStatus(t, k){ const s = $("status"); s.textContent = t; s.className = "status" + (k ? " " + k : ""); }
function fillStatus(t, k){ const s = $("fillStatus"); s.textContent = t; s.className = "status" + (k ? " " + k : ""); }
const ERR = {
  not_granted: "O uso do Claude nesta página não foi autorizado. Recarregue e permita quando for perguntado.",
  sampling_disabled: "O Claude não está disponível para esta conta.",
  rate_limited: "Limite de uso atingido por agora. Tente de novo em alguns minutos.",
  session_expired: "Sua sessão expirou. Reabra a ponte local.",
  prompt_too_large: "Texto grande demais. Encurte o ditado.",
  refused: "O Claude não respondeu a esse pedido. Reformule o texto.",
  empty_completion: "O Claude não devolveu texto. Tente de novo.",
  cancelled: "Interrompido."
};
const errMsg = e => ERR[e && e.code] || "Falha de conexão com o Claude. Tente de novo.";
let ctl = null;
function busy(on){
  for (const id of ["preencher","conferir","enviar","capPick"]) $(id).disabled = on || !sample;
  for (const id of ["gerar","gerarTop"]) $(id).disabled = on;
  $("parar").hidden = !on;
}
$("parar").onclick = () => { if (ctl) ctl.abort(); };

/* ================= Claude: preencher o checklist pela microscopia ================= */
function fieldCatalog(){
  return allFields(cur).map((f, i) => {
    let t = f.type === "num" ? `número (${f.unit || "sem unidade"})` : f.type === "text" ? "texto livre" : (f.multi ? "várias escolhas: " : "uma escolha: ") + f.opts.join(" | ");
    const lock = src[f.label] === "manual" && isFilled(f) ? " [MARCADO PELA MÉDICA: " + displayVal(f) + " — não altere]" : "";
    return `F${i} | ${f.sec ? f.sec + " › " : ""}${f.label}${f.req ? " (obrigatório)" : ""} | ${t}${lock}`;
  }).join("\n");
}
function matchOpt(f, v){
  const t = fold(v);
  return f.opts.find(o => fold(o) === t) || f.opts.find(o => fold(o).startsWith(t) || t.startsWith(fold(o).replace(/\s*\(especificar.*$/, ""))) || f.opts.find(o => fold(o).includes(t) && t.length > 3) || null;
}
let lastFilled = "", fillBusy = false;
async function preencher(auto){
  if (!sample || !cur || fillBusy) return;
  const mic = microText(), nota = $("nota").value.trim();
  const chosen = [...$("micro").querySelectorAll(".gap")].filter(g => g.dataset.f).length;
  if (!chosen && microRealText() === nodeText(Object.assign(document.createElement("div"), { innerHTML: tplToHtml(lastTpl) }), () => "")){ if (!auto){ fillStatus("Escolha as opções das lacunas da microscopia antes de preencher.", "err"); $("micro").focus(); } return; }
  const key = mic + "|" + nota + "|" + cur.id;
  if (auto && key === lastFilled) return;
  lastFilled = key;
  const prompt = `Você é assistente de uma médica patologista brasileira. A partir da MICROSCOPIA que ela escreveu, preencha o checklist do protocolo (CAP/OMS, em português).

PROTOCOLO: ${cur.grupo} · ${cur.titulo} (CAP ${cur.cap})

CHECKLIST (id | seção › rótulo | tipo e opções):
${fieldCatalog()}

MICROSCOPIA:
"""${mic}"""
${nota ? `\nNOTA:\n"""${nota}"""\n` : ""}
REGRAS
- A microscopia parte de um texto padrão com lacunas: "[__]" é uma lacuna AINDA NÃO escolhida. Ignore-a; nunca preencha um campo com base nela nem nas palavras ao redor que dependem dela.
- Preencha só o que o texto afirma ou que decorre direto dele (ex.: "túbulos 3, pleomorfismo 2, mitoses 1" → os três escores e grau 2; "0/12 linfonodos" → 12 examinados, 0 comprometidos e "todos livres"; "margens livres" → a opção de margens livres).
- Escolha: devolva o texto EXATO de uma opção. Várias escolhas: lista de opções exatas.
- Opção com "(especificar)": escolha-a e ponha o detalhe em "especificar" com o mesmo id.
- Número: só o número, na unidade do campo (converta mm↔cm quando preciso). Ponto decimal.
- pT/pN/pM: preencha só se o texto disser; a página calcula o resto.
- Campos marcados pela médica ficam como estão: não os devolva.
- Nada inventado. Campo sem informação fica de fora.${hasFrascos() ? `
- A microscopia descreve vários órgãos/frascos numerados (1), 2)…). O checklist é SÓ do tumor principal (${cur.titulo}): use apenas o trecho que trata dele e ignore os achados dos outros frascos (ex.: um cisto de ovário não entra no checklist do endométrio, salvo se for acometimento pelo tumor).` : ""}

Responda só com JSON: {"valores": {"F0": "opção exata" | ["opções"] | número | "texto"}, "especificar": {"F3": "detalhe"}}`;
  const myCtl = new AbortController(); fillBusy = true;
  if (!auto){ ctl = myCtl; busy(true); }
  fillStatus(auto ? "Atualizando o checklist pela microscopia…" : "Lendo a microscopia…");
  try{
    const out = await sample.json(prompt, { modelTier:"quick", cache:false, signal: myCtl.signal });
    const fs = allFields(cur); let n = 0; const fail = [];
    for (const [k, v] of Object.entries(out.valores || {})){
      const f = fs[parseInt(String(k).replace(/\D/g, ""))]; if (!f || v == null || v === "") continue;
      if (src[f.label] === "manual" && isFilled(f)) continue;
      let nv = null;
      if (f.type === "num"){ const x = parseFloat(String(v).replace(",", ".")); if (!isNaN(x)) nv = String(x); }
      else if (f.type === "text") nv = String(v);
      else if (f.multi){ const a = (Array.isArray(v) ? v : [v]).map(x => matchOpt(f, String(x))).filter(Boolean); if (a.length) nv = [...new Set(a)]; else fail.push(f.label); }
      else { const o = matchOpt(f, String(Array.isArray(v) ? v[0] : v)); if (o) nv = o; else fail.push(f.label); }
      if (nv != null && JSON.stringify(nv) !== JSON.stringify(vals[f.label])){ vals[f.label] = nv; src[f.label] = "ai"; n++; }
    }
    for (const [k, t] of Object.entries(out.especificar || {})){
      const f = fs[parseInt(String(k).replace(/\D/g, ""))]; if (!f || !t) continue;
      const v = vals[f.label], a = Array.isArray(v) ? v : v ? [v] : [];
      const o = a.find(needsSpec); if (o) spec[f.label + "|" + o] = String(t);
    }
    renderForm(); saveDraft();
    const miss = isRoutine(cur) ? 0 : fs.filter(f => f.req && !isFilled(f)).length;
    fillStatus((n ? `${n} item(ns) atualizado(s) pela microscopia.` : "Nada novo na microscopia.") + (miss ? ` Faltam ${miss} obrigatórios (em rosa no checklist).` : isRoutine(cur) ? "" : " Checklist completo.") + (fail.length ? ` Sem opção correspondente: ${fail.join(", ")}.` : ""), miss ? "" : "ok");
  }catch(e){
    lastFilled = "";
    if (!(e && e.code === "cancelled")) fillStatus(errMsg(e), "err");
    if (e && (e.code === "not_granted" || e.code === "sampling_disabled")) disableClaude();
  }
  finally{ fillBusy = false; if (!auto) busy(false); }
}
$("preencher").onclick = () => preencher(false);
let autoT = null;
$("autoFill").onchange = () => { cfg.autoFill = $("autoFill").checked; saveCfg(); };
/* ================= Claude: gerar o laudo no formato da médica ================= */
let rules = [];
const rulesBlock = () => rules.length ? "REGRAS DE ESTILO DA MÉDICA (siga sempre):\n" + rules.map(r => "- " + r.texto).join("\n") : "";
/* marcação simples usada entre a página e o Claude: [b]negrito[/b] [u]sublinhado[/u] [i]itálico[/i], {{centro}} no início da linha, "• " = item de lista, linha vazia = espaço */
const AL = { center:"centro", justify:"justificado", right:"direita" }, AL_CSS = { centro:"center", justificado:"justify", direita:"right" };
function inlineMarkup(node){
  let out = "";
  for (const n of node.childNodes){
    if (n.nodeType === 3){ out += n.nodeValue.replace(/ /g, " "); continue; }
    if (n.nodeType !== 1) continue;
    if (n.tagName === "BR"){ out += "\n"; continue; }
    let inner = inlineMarkup(n);
    const st = n.style || {};
    const bold = /^(B|STRONG)$/.test(n.tagName) || /bold|[6-9]00/.test(st.fontWeight || "");
    const und = n.tagName === "U" || /underline/.test(st.textDecoration || "");
    const ita = /^(I|EM)$/.test(n.tagName) || st.fontStyle === "italic";
    if (inner.trim()){
      if (ita) inner = `[i]${inner}[/i]`;
      if (und) inner = `[u]${inner}[/u]`;
      if (bold) inner = `[b]${inner}[/b]`;
    }
    out += inner;
  }
  return out;
}
function htmlToMarkup(root){
  const lines = [];
  const small = el => { const fs = parseFloat((el.style && el.style.fontSize) || ""); return fs && fs < (+cfg.size || 12) - 0.5; };
  const block = (el, prefix = "", pre = "") => {
    const al = AL[el.style && el.style.textAlign];
    const t = inlineMarkup(el).replace(/\n+$/, "");
    t.split("\n").forEach(x => lines.push(pre + (small(el) ? "{{pequeno}}" : "") + (al ? `{{${al}}}` : "") + prefix + x));
  };
  const walk = (nodes, pre) => {
    for (const n of nodes){
      if (n.nodeType === 3){ if (n.nodeValue.trim()) lines.push(pre + n.nodeValue.trim()); continue; }
      if (n.nodeType !== 1) continue;
      if (n.tagName === "TABLE"){ [...n.rows].forEach(r => lines.push(pre + "{{tabela}}" + [...r.cells].map(c => inlineMarkup(c).replace(/\n/g, " ").trim()).join(" | "))); continue; }
      if (n.tagName === "DIV" && (n.dataset.box || /border/.test(n.getAttribute("style") || "")) && n.querySelector("p,div")){ walk(n.childNodes, pre + "{{caixa}}"); continue; }
      if (/^(UL|OL)$/.test(n.tagName)) [...n.children].forEach((li, i) => block(li, n.tagName === "UL" ? "• " : `${i + 1}. `, pre));
      else if (n.tagName === "BR") lines.push(pre);
      else block(n, "", pre);
    }
  };
  walk(root.childNodes, "");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function markupInline(t){
  return esc(t).replace(/\[b\]([\s\S]*?)\[\/b\]/g, "<b>$1</b>").replace(/\[u\]([\s\S]*?)\[\/u\]/g, "<u>$1</u>").replace(/\[i\]([\s\S]*?)\[\/i\]/g, "<i>$1</i>").replace(/\[\/?[bui]\]/g, "");
}
function markupToHtml(text){
  const out = []; let list = null, box = null, table = null;
  const ls = `margin:0;padding-left:24px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
  const cellSt = `border:1px solid #9aa3ad;padding:3px 8px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
  const sink = () => box || out;
  const flushList = () => { if (list){ sink().push(`<ul style="${ls}">${list.join("")}</ul>`); list = null; } };
  const flushTable = () => { if (table){ sink().push(`<table style="border-collapse:collapse;width:100%">${table.map((r, i) => `<tr>${r.map(c => i === 0 ? `<td style="${cellSt};font-weight:bold;background:#eef1f4">${markupInline(c)}</td>` : `<td style="${cellSt}">${/^positiv/i.test(c.trim()) ? "<b>" + markupInline(c) + "</b>" : markupInline(c)}</td>`).join("")}</tr>`).join("")}</table>`); table = null; } };
  const flushBox = () => { flushList(); flushTable(); if (box){ out.push(`<div data-box="1" style="${BOX_STYLE}">${box.join("")}</div>`); box = null; } };
  for (let line of String(text).replace(/\r/g, "").split("\n")){
    let inBox = false, small = false, tab = false, al = "", m;
    while ((m = line.match(/^\{\{(caixa|pequeno|tabela|centro|justificado|direita)\}\}/))){
      if (m[1] === "caixa") inBox = true; else if (m[1] === "pequeno") small = true; else if (m[1] === "tabela") tab = true; else al = AL_CSS[m[1]];
      line = line.slice(m[0].length);
    }
    if (!inBox && box) flushBox();
    if (inBox && !box){ flushList(); flushTable(); box = []; }
    if (tab){ flushList(); (table = table || []).push(line.split("|").map(c => c.trim())); continue; }
    flushTable();
    const bullet = line.match(/^\s*•\s+(.*)$/);
    if (bullet && !small){ if (!list){ list = []; } list.push(`<li>${markupInline(bullet[1])}</li>`); continue; }
    flushList();
    const st = small ? smallStyle() : pstyle();
    sink().push(line.trim() ? `<p style="${st}${al ? ";text-align:" + al : ""}">${markupInline(line)}</p>` : P(""));
  }
  flushBox(); flushList(); flushTable();
  return out.join("");
}
function draftMarkup(){ const d = document.createElement("div"); d.innerHTML = buildReport({}); return htmlToMarkup(d); }
let examples = {}, lastGenerated = "";
function examplesFor(id){
  const own = (examples[id] || []).slice(-2);
  if (own.length) return own.map(e => ({ tipo:"desta máscara", texto:e }));
  const other = (examples._ultimo || []).slice(-1);
  return other.map(e => ({ tipo:"de outra máscara (use só a estrutura e a formatação, não os dados)", texto:e }));
}
const DIAG_RULE = () => cfg.diagMode === "completo"
  ? "DIAGNÓSTICO: nome do diagnóstico seguido de grau, tamanho, margens, linfonodos e estadiamento no formato pT2N1a."
  : "DIAGNÓSTICO: escreva SÓ o nome do diagnóstico (ex.: \"Carcinoma neuroendócrino de pequenas células\"), sem grau, tamanho, margens ou estadiamento, a menos que os exemplos ou as regras da médica mostrem outro formato.";
async function gerarLaudo(){
  if (!cur){ genStatus("Escolha uma máscara.", "err"); return; }
  const miss = isRoutine(cur) ? 0 : allFields(cur).filter(f => f.req && !isFilled(f)).length;
  const gaps = [...$("micro").querySelectorAll(".gap")].filter(g => !g.dataset.f).length;
  const edited = laudoText() && htmlToMarkup($("laudo")) !== lastGenerated;
  if (edited && !confirmArm("gerar", "Substituir o laudo editado?")) return;
  const draft = draftMarkup();
  showLaudo(true); resetReview();
  if (!sample){
    $("laudo").innerHTML = markupToHtml(draft); lastGenerated = draft; saveDraft();
    genStatus("Laudo montado sem o Claude (abra a ponte local para ele ajustar ao seu estilo).", "ok");
    warnAfter(miss, gaps); return;
  }
  const exs = examplesFor(cur.id);
  const prompt = `Você monta o laudo final de anatomia patológica de uma médica patologista brasileira, em português do Brasil.

RASCUNHO MONTADO PELA PÁGINA (os DADOS são definitivos):
<<<
${draft}
>>>

${exs.length ? "LAUDOS FINAIS QUE A MÉDICA JÁ APROVOU (" + exs[0].tipo + "):\n" + exs.map((e, i) => `--- exemplo ${i + 1} ---\n${e.texto}`).join("\n") + "\n" : "(Ainda não há laudos aprovados pela médica: mantenha a estrutura do rascunho.)\n"}
${rulesBlock()}

TAREFA
- Reescreva o rascunho no formato da médica: mesma ordem de tópicos, mesmos títulos, mesmo uso de negrito/sublinhado/itálico, mesmo espaçamento (linhas em branco) e as frases fixas que ela usa nos exemplos.
- Não altere nenhum DADO do rascunho (tipos, graus, medidas, margens, linfonodos, pTNM, opções escolhidas). Não acrescente achados. Pode corrigir ortografia e concordância.
- ${DIAG_RULE()}${cfg.caps ? " O diagnóstico vai em CAIXA ALTA (mantenha pTNM e unidades como estão)." : ""}
${hasFrascos() ? `- A microscopia tem órgãos/frascos numerados (1), 2)…): mantenha a numeração e os títulos de cada frasco na microscopia. No DIAGNÓSTICO, escreva um diagnóstico por frasco com o mesmo número e a identificação (ex.: "1) Útero – …", "2) Ovário direito – …"), tirando da própria microscopia o diagnóstico dos frascos que não são o tumor principal. O bloco sinóptico/checklist e as notas referem-se só ao tumor principal (${cur.titulo}) e ficam junto dele.
` : ""}- Seções "Achados adicionais" e "Estudos especiais e comentários": só entram se houver conteúdo real; se estiverem vazias ou com "nenhum"/"não solicitados", remova-as inteiras (título incluso).
- Lacunas "____" do rascunho: ${cfg.gapMode === "drop" ? "remova o trecho que dependia delas." : "mantenha como ____."}
- Marcação: [b]negrito[/b], [u]sublinhado[/u], [i]itálico[/i]; {{centro}}, {{justificado}} ou {{direita}} no começo da linha para alinhamento; "• " para item de lista; linha vazia = espaço entre blocos. Prefixos de linha que você DEVE manter exatamente onde estão: {{caixa}} (linha dentro do quadro do diagnóstico), {{tabela}} (linha de tabela, células separadas por " | "), {{pequeno}} (letra menor, usada nas referências). Nada de markdown.
- Estrutura do serviço da médica: microscopia descritiva; itens do checklist como frases curtas no formato "Rótulo: valor." (ex.: "Margens para carcinoma invasivo: livres."), mantendo todos os itens do rascunho; DIAGNÓSTICO em quadro com a topografia/material em negrito seguida de dois-pontos e o diagnóstico em CAIXA ALTA; notas como itens iniciados por "- "; "REFERÊNCIAS:" no fim, em letra menor, no formato ABNT. Não invente referências novas: use só as do rascunho.
- Depois do laudo, escreva uma linha exatamente "===ALERTAS===" e, uma por linha, inconsistências (ex.: tamanho × pT, linfonodos × pN) ou itens obrigatórios do CAP que faltam. Se não houver, nada depois dela.

Responda só com o laudo marcado e os alertas.`;
  ctl = new AbortController(); busy(true); genStatus("Gerando o laudo no seu formato…"); setStatus("Gerando…");
  try{
    const t0 = performance.now();
    const { text } = await sample(prompt, { modelTier: cfg.tier || "default", cache:false, signal: ctl.signal,
      onText: ({ text }) => { $("laudo").innerHTML = markupToHtml(text.split("===ALERTAS===")[0].replace(/^<<<\n?|>>>$/g, "")); } });
    const [body, al = ""] = text.split("===ALERTAS===");
    const mk = body.replace(/^\s*<<<\n?/, "").replace(/\n?>>>\s*$/, "").trim();
    $("laudo").innerHTML = markupToHtml(mk); lastGenerated = htmlToMarkup($("laudo")); saveDraft();
    const alerts = al.split("\n").map(x => x.replace(/^[-•\s]+/, "").trim()).filter(Boolean);
    if (alerts.length) showReview(alerts.map(a => ({ categoria:"Atenção", trecho:"", correcao:"", motivo:a })));
    autoConfExtra = alerts.map(a => ({ categoria:"Atenção", trecho:"", correcao:"", motivo:a }));
    genStatus(`Laudo gerado em ${((performance.now() - t0) / 1000).toFixed(0)} s.` + (exs.length ? " Segui o formato dos seus laudos anteriores." : ""), "ok");
    setStatus(alerts.length ? `${alerts.length} ponto(s) para conferir abaixo.` : "Revise e copie quando estiver pronto.", alerts.length ? "" : "ok");
    warnAfter(miss, gaps);
  }catch(e){
    if (e && e.code === "cancelled"){ genStatus("Geração interrompida."); }
    else { $("laudo").innerHTML = markupToHtml(draft); lastGenerated = draft; genStatus(errMsg(e) + " Montei o laudo sem o Claude.", "err"); if (e && (e.code === "not_granted" || e.code === "sampling_disabled")) disableClaude(); }
  }finally{ busy(false); }
  if (autoConfExtra && cfg.autoConf !== false && sample && laudoText()){ const ex = autoConfExtra; autoConfExtra = null; setStatus("Laudo gerado. Conferindo com o Claude…"); await conferir(ex); }
  autoConfExtra = null;
}
let autoConfExtra = null;
function warnAfter(miss, gaps){
  const msg = [miss ? `faltam ${miss} itens obrigatórios do checklist (em rosa)` : "", gaps ? `${gaps} lacuna(s) da microscopia sem escolha` : ""].filter(Boolean).join(" e ");
  if (msg) setStatus("Atenção: " + msg + ".", "err");
}
function genStatus(t, k){ const s = $("genStatus"); s.textContent = t; s.className = "status" + (k ? " " + k : ""); }
$("gerar").onclick = gerarLaudo;
$("gerarTop").onclick = gerarLaudo;
$("laudoHide").onclick = () => showLaudo(false);
/* ---------- aprender com as edições ao copiar ---------- */
async function saveExample(id, mk){
  const push = (k) => { const a = (examples[k] || []).filter(x => x !== mk); a.push(mk); examples[k] = a.slice(-3); };
  push(id); push("_ultimo");
  store.set("sin.exemplos", JSON.stringify(examples));
  if (db){ try{ await db.doc("exemplos/" + id).set({ laudos: examples[id] }); await db.doc("exemplos/_ultimo").set({ laudos: examples._ultimo }); }catch(e){} }
}
async function learnFromEdit(before, after){
  if (!sample || !before || !after || before === after) return;
  const norm = s => s.replace(/\s+/g, " ").trim();
  if (norm(before) === norm(after)) return;
  const prompt = `A médica patologista editou o laudo gerado antes de copiá-lo. Compare as duas versões e identifique PREFERÊNCIAS GERAIS de estilo que devem valer para os próximos laudos: estrutura e ordem dos tópicos, títulos, negrito/sublinhado, espaçamento entre blocos, frases fixas, forma de escrever o diagnóstico, termos preferidos.

GERADO:
<<<
${before}
>>>

FINAL (versão da médica):
<<<
${after}
>>>

REGRAS QUE JÁ EXISTEM (não repita):
${rules.map(r => "- " + r.texto).join("\n") || "(nenhuma)"}

Ignore mudanças de DADOS deste caso (medidas, achados, diagnóstico específico). Escreva no máximo 4 regras curtas, no imperativo, em português (ex.: "Títulos das seções em negrito e sublinhado, seguidos de dois-pontos"; "Deixar uma linha em branco entre os blocos"). Se não houver preferência geral nova, lista vazia.

Responda só com JSON: {"regras": ["..."]}`;
  try{
    const out = await sample.json(prompt, { modelTier:"quick", cache:false });
    const novas = (Array.isArray(out.regras) ? out.regras : []).map(x => String(x).trim()).filter(x => x && !rules.some(r => fold(r.texto) === fold(x))).slice(0, 4);
    for (const t of novas){
      if (db){ try{ await db.collection("regras").add({ texto:t, origem:"aprendida", criadoEm: nowIso() }); }catch(e){} }
      else { rules.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), texto:t, origem:"aprendida" }); store.set("sin.rules", JSON.stringify(rules)); }
    }
    if (!db) renderRules();
    if (novas.length) setStatus(`Laudo copiado. Aprendi ${novas.length} preferência(s) com suas edições: ${novas.join(" · ")}`, "ok");
  }catch(e){}
}
/* ================= Claude: conferência ================= */
const CAT = { "inconsistencia":"t-crit", "dado faltante":"t-warn", "atencao":"t-warn", "ortografia":"t-info", "concordancia":"t-info", "terminologia":"t-info", "sugestao":"t-ok" };
let revItems = [];
function resetReview(){ revItems = []; $("revCount").textContent = ""; $("reviewBody").innerHTML = '<p class="hint">O Claude confere coerência entre os campos (tamanho × pT, linfonodos × pN, Gleason × grupo de grau), dados obrigatórios faltando, ortografia e concordância.</p>'; }
function showReview(items){
  revItems = items;
  const body = $("reviewBody"); body.innerHTML = "";
  if (!items.length){ body.innerHTML = '<p class="hint" style="color:var(--ok)">Nada a corrigir.</p>'; $("revCount").textContent = "ok"; return; }
  $("revCount").textContent = `${items.length} item(ns)`;
  const ul = document.createElement("ul");
  items.forEach((it, i) => {
    const li = document.createElement("li");
    const cls = CAT[fold(it.categoria || "")] || "t-info";
    li.innerHTML = `<span class="tag ${cls}">${esc(it.categoria || "Nota")}</span><span>${it.trecho ? `<del>${esc(it.trecho)}</del> → <ins>${esc(it.correcao || "")}</ins>` : ""}<span class="why">${esc(it.motivo || "")}</span></span>`;
    const act = document.createElement("span");
    if (it.trecho && it.correcao != null){
      const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Aceitar";
      b.onclick = () => { if (replaceInSheet(it.trecho, it.correcao)){ li.classList.add("done"); b.disabled = true; saveDraft(); } else setStatus("Não encontrei esse trecho exato na folha. Corrija à mão.", "err"); };
      act.append(b);
    }
    li.append(act); ul.append(li);
  });
  body.append(ul);
}
function replaceInSheet(a, b){
  const w = document.createTreeWalker($("laudo"), NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())){ const i = n.nodeValue.indexOf(a); if (i >= 0){ n.nodeValue = n.nodeValue.slice(0, i) + b + n.nodeValue.slice(i + a.length); return true; } }
  return false;
}
async function conferir(extra){
  if (!sample) return;
  const txt = laudoText();
  if (!txt){ setStatus("Monte ou redija o laudo antes de conferir.", "err"); return; }
  const miss = cur ? allFields(cur).filter(f => f.req && !isFilled(f)).map(f => f.label) : [];
  const prompt = `Confira este laudo de anatomia patológica (português do Brasil), protocolo ${cur ? cur.grupo + " · " + cur.titulo + " (CAP " + cur.cap + ", AJCC 8ª ed.)" : "livre"}.

LAUDO:
"""${txt}"""

Campos obrigatórios do CAP ainda vazios no formulário: ${miss.length ? miss.join("; ") : "nenhum"}.
${rulesBlock()}

Procure:
- Inconsistência: pT incompatível com tamanho/extensão; pN incompatível com número de linfonodos; Gleason × grupo de grau; escores de Nottingham × grau; FIGO × achados; diagnóstico contradizendo o resumo sinóptico; lateralidade divergente.
- Dado faltante: itens obrigatórios do CAP ausentes que mudam estadiamento ou conduta (liste no máximo os mais importantes).
- Ortografia, Concordância, Terminologia (nomes da OMS em português: 6ª ed. para digestivo, mama e genital feminino; 5ª ed. para os demais). O estadiamento é escrito junto, no formato pT2N1a: não aponte isso como erro. O diagnóstico em caixa alta é intencional.
Para correções de texto, "trecho" deve ser cópia EXATA de um pedaço do laudo (curto, dentro de uma linha) e "correcao" o texto que o substitui. Para dado faltante ou inconsistência sem correção textual, deixe "trecho" e "correcao" vazios.
Não invente achados. Se estiver tudo certo, lista vazia.

Responda só com JSON: {"itens":[{"categoria":"Inconsistência|Dado faltante|Ortografia|Concordância|Terminologia|Sugestão","trecho":"","correcao":"","motivo":""}]}`;
  ctl = new AbortController(); busy(true); setStatus("Conferindo…"); $("reviewBox").open = true;
  try{
    const out = await sample.json(prompt, { modelTier:"quick", cache:false, signal: ctl.signal });
    showReview([...(extra || []), ...(Array.isArray(out.itens) ? out.itens : [])]);
    const nIt = revItems.length; setStatus(nIt ? `Conferido: ${nIt} ponto(s) para revisar ao lado.` : "Conferido pelo Claude: nada a corrigir.", nIt ? "" : "ok");
  }catch(e){ setStatus(errMsg(e), "err"); }
  finally{ busy(false); }
}
$("conferir").onclick = conferir;

/* ================= copiar ================= */
let copyChecked = false;
function clipboardHtml(){
  const tmp = document.createElement("div"); tmp.innerHTML = $("laudo").innerHTML;
  tmp.querySelectorAll("font").forEach(f => { const sp = document.createElement("span"); if (f.face) sp.style.fontFamily = f.face; sp.append(...f.childNodes); f.replaceWith(sp); });
  tmp.querySelectorAll("[style]").forEach(n => { n.style.removeProperty("color"); n.style.removeProperty("background-color"); });
  tmp.querySelectorAll("p,div,li").forEach(n => { if (n.dataset.box) return; const own = n.getAttribute("style") || ""; const keep = own.split(";").filter(x => /^\s*(text-align|font-weight|font-style|text-decoration)/.test(x)); const fs = own.match(/font-size:\s*([\d.]+)pt/); if (fs && +fs[1] < (+cfg.size || 12)) keep.push("font-size:" + fs[1] + "pt"); n.setAttribute("style", pstyle() + (keep.length ? ";" + keep.join(";") : "")); });
  tmp.querySelectorAll("ul,ol").forEach(n => n.setAttribute("style", `margin:0;padding-left:24px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`));
  return `<div style="font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt">${tmp.innerHTML}</div>`;
}
async function copyToClipboard(plain, html){
  try{ await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type:"text/html" }), "text/plain": new Blob([plain], { type:"text/plain" }) })]); return true; }catch(e){}
  try{
    const h = document.createElement("div"); h.style.cssText = "position:fixed;left:-9999px;top:0;background:#fff;color:#000"; h.innerHTML = html; document.body.append(h);
    const r = document.createRange(); r.selectNodeContents(h); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    const ok = document.execCommand("copy"); s.removeAllRanges(); h.remove(); if (ok) return true;
  }catch(e){}
  return false;
}
$("copiar").onclick = async () => {
  const plain = laudoText();
  if (!plain){ setStatus("Nada para copiar ainda. Clique em Montar do formulário.", "err"); return; }
  if (cfg.confCopy && sample && !copyChecked){ copyChecked = true; await conferir(); if (revItems.length) { setStatus("Confira os pontos abaixo; clique em Copiar laudo de novo para copiar assim mesmo."); return; } }
  copyChecked = false;
  const ok = await copyToClipboard(plain, clipboardHtml());
  if (ok) setStatus(`Laudo copiado em ${cfg.font} ${fmtNum(cfg.size)}. Cole no sistema.`, "ok");
  else { const r = document.createRange(); r.selectNodeContents($("laudo")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); setStatus("Laudo selecionado. Aperte Ctrl+C para copiar."); }
  saveCase();
  if (cfg.learn && cur){ const fin = htmlToMarkup($("laudo")); const before = lastGenerated; saveExample(cur.id, fin); learnFromEdit(before, fin); lastGenerated = fin; }
};

/* ================= chat ================= */
let turns = [];
function addMsg(role, text){ const d = document.createElement("div"); d.className = "msg " + role; d.textContent = text; $("chat").append(d); $("chat").scrollTop = 1e9; return d; }
async function ask(){
  const q = $("pergunta").value.trim(); if (!q || !sample) return;
  $("pergunta").value = ""; addMsg("me", q);
  const ctx = `Você ajuda uma médica patologista brasileira. Responda em português, direto e técnico, citando a OMS (6ª ed. para digestivo, mama e genital feminino; 5ª ed. para os demais), o CAP e o AJCC quando couber. Se não souber, diga.

CASO NA TELA
Protocolo: ${cur ? cur.grupo + " · " + cur.titulo : "nenhum"}
Campos: ${fieldsText() || "(vazios)"}
Microscopia: ${microText() || "(vazia)"}
Laudo: ${laudoText() || "(vazio)"}`;
  const input = turns.length ? [{ role:"user", content: ctx + "\n\nPergunta: " + turns[0].q }, { role:"assistant", content: turns[0].a }, ...turns.slice(1).flatMap(t => [{ role:"user", content:t.q }, { role:"assistant", content:t.a }]), { role:"user", content:q }] : ctx + "\n\nPergunta: " + q;
  const box = addMsg("ai", "…");
  ctl = new AbortController(); busy(true);
  try{
    const { text } = await sample(input, { signal: ctl.signal, cache:false, onText: ({ text }) => { box.textContent = text; $("chat").scrollTop = 1e9; } });
    box.textContent = text; turns.push({ q, a:text }); if (turns.length > 8) turns = turns.slice(-8);
  }catch(e){ box.textContent = errMsg(e); }
  finally{ busy(false); }
}
$("enviar").onclick = ask;
$("limparChat").onclick = () => { turns = []; $("chat").innerHTML = '<div class="msg hint">Conversa limpa.</div>'; };

/* ================= regras de estilo ================= */
function renderRules(){
  const ul = $("ruleList"); ul.innerHTML = "";
  $("ruleCount").textContent = rules.length ? `(${rules.length})` : "";
  for (const r of rules){
    const li = document.createElement("li"); const s = document.createElement("span"); s.textContent = r.texto; if (r.origem === "aprendida"){ const t = document.createElement("span"); t.className = "meta"; t.textContent = " · aprendida"; s.append(t); }
    const d = document.createElement("button"); d.className = "del"; d.type = "button"; d.textContent = "Excluir";
    d.onclick = async () => { if (db) try{ await db.doc("regras/" + r.id).delete(); }catch(e){} else { rules = rules.filter(x => x !== r); store.set("sin.rules", JSON.stringify(rules)); renderRules(); } };
    li.append(s, d); ul.append(li);
  }
}
async function addRegra(){
  const t = $("novaRegra").value.trim(); if (!t) return;
  $("novaRegra").value = "";
  if (db){ try{ await db.collection("regras").add({ texto:t, criadoEm: nowIso() }); }catch(e){ setStatus("Não foi possível salvar a regra.", "err"); } }
  else { rules.push({ id: Date.now().toString(36), texto:t }); store.set("sin.rules", JSON.stringify(rules)); renderRules(); }
}
$("addRegra").onclick = addRegra;
$("novaRegra").onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); addRegra(); } };

/* ================= rascunho e histórico ================= */
function saveDraft(){
  store.set("sin.draft", JSON.stringify({ pid: cur && cur.id, mv: microVar, vals, spec, src, notaSel, notaEdit, caseInfo, laudoOn: false, lastGenerated, micro: microHtml(), nota: $("nota").value, laudo: $("laudo").innerHTML }));
}
function loadDraft(){
  try{
    const d = JSON.parse(store.get("sin.draft") || "null"); if (!d) return false;
    vals = d.vals || {}; spec = d.spec || {}; microVar = d.mv || 0;
    src = d.src || {}; notaSel = d.notaSel || {}; lastGenerated = d.lastGenerated || ""; notaEdit = d.notaEdit || {}; caseInfo = Object.assign({ clin:"", mat:"", consenso:false }, d.caseInfo || {}); syncCaseInfo(); $("micro").innerHTML = /class="gap/.test(d.micro || "") ? sanitize(d.micro) : tplToHtml(d.micro || d.ditado || ""); $("nota").value = d.nota || ""; $("laudo").innerHTML = d.laudo || "";
    if (d.pid && PROTOS.find(p => p.id === d.pid)){ selectProto(d.pid, true); return true; }
  }catch(e){}
  return false;
}
function hasContent(){ return microTouched() || $("laudo").textContent.trim() || Object.keys(vals).length; }
async function saveCase(){
  if (!db || !hasContent()) return;
  if (!caseId){ caseId = new Date().toISOString().slice(0,10) + "-" + Date.now().toString(36); store.set("sin.caseId", caseId); }
  try{
    await db.doc("casos/" + caseId).set({
      protocolo: cur ? cur.id : "", titulo: cur ? cur.grupo + " · " + cur.titulo : "Livre",
      resumo: autoDiagnosis().slice(0, 200), vals, spec, src, notaSel, notaEdit, caseInfo, micro: microHtml(), nota: $("nota").value,
      laudoHtml: $("laudo").innerHTML, atualizadoEm: nowIso(), criadoEm: caseCreated || nowIso()
    });
    caseCreated = caseCreated || nowIso();
  }catch(e){}
}
let caseCreated = null;
$("novoCaso").onclick = async () => {
  if (hasContent()) await saveCase();
  vals = {}; spec = {}; caseId = null; caseCreated = null; store.set("sin.caseId", "");
  src = {}; nocalc = new Set(); lastFilled = "";
  notaSel = {}; notaEdit = {}; caseInfo = { clin:"", mat:"", consenso:false }; syncCaseInfo(); lastGenerated = ""; showLaudo(false); genStatus(""); setMicro(microTemplate(cur)); renderNotas(); $("nota").value = ""; $("laudo").innerHTML = "";
  resetReview(); fillStatus(""); setStatus(db ? "Caso anterior salvo no histórico. Novo caso aberto." : "Novo caso aberto.", "ok");
  renderForm(); saveDraft(); gapCount(); const g0 = nextGap(null); if (g0) openGap(g0); else $("micro").focus();
};
$("limparForm").onclick = () => { vals = {}; spec = {}; src = {}; nocalc = new Set(); lastFilled = ""; renderForm(); saveDraft(); fillStatus("Checklist limpo. A microscopia foi mantida."); };
for (const id of ["nota"]) $(id).addEventListener("input", () => { clearTimeout(saveT); saveT = setTimeout(saveDraft, 500); clearTimeout(imunoT); imunoT = setTimeout(autoImuno, 1200); });
$("laudo").addEventListener("input", () => { clearTimeout(saveT); saveT = setTimeout(saveDraft, 800); });

let hist = [], hSel = null;
function renderHist(){
  const ul = $("hList"); ul.innerHTML = "";
  if (!db){ ul.innerHTML = '<li style="cursor:default">O histórico precisa do armazenamento local do navegador.</li>'; return; }
  if (!hist.length){ ul.innerHTML = '<li style="cursor:default">Nenhum laudo salvo ainda. Os laudos entram aqui ao copiar ou abrir um novo caso.</li>'; return; }
  for (const h of hist){
    const li = document.createElement("li"); li.setAttribute("aria-selected", String(hSel === h.id)); li.tabIndex = 0;
    const d = new Date(h.atualizadoEm || h.criadoEm);
    li.innerHTML = `<span><b>${esc(h.titulo || "")}</b><br><span class="meta">${esc(h.resumo || "")}</span></span><span class="meta">${d.toLocaleDateString("pt-BR")} ${d.toLocaleTimeString("pt-BR", { hour:"2-digit", minute:"2-digit" })}</span>`;
    li.onclick = li.onkeydown = e => { if (e.type === "keydown" && e.key !== "Enter") return; hSel = h.id; $("hPrev").innerHTML = h.laudoHtml || "<p>(sem laudo montado)</p>"; ["hAbrir","hCopiar","hExcluir"].forEach(x => $(x).disabled = false); renderHist(); };
    ul.append(li);
  }
}
$("histBtn").onclick = () => { renderHist(); openModal("histModal"); };
$("hAbrir").onclick = () => {
  const h = hist.find(x => x.id === hSel); if (!h) return;
  vals = h.vals || {}; spec = h.spec || {}; caseId = h.id; caseCreated = h.criadoEm; store.set("sin.caseId", caseId);
  src = h.src || {}; notaSel = h.notaSel || {}; notaEdit = h.notaEdit || {}; caseInfo = Object.assign({ clin:"", mat:"", consenso:false }, h.caseInfo || {}); syncCaseInfo(); showLaudo(!!h.laudoHtml); lastGenerated = ""; $("micro").innerHTML = /class="gap/.test(h.micro || "") ? sanitize(h.micro) : tplToHtml(h.micro || ""); $("nota").value = h.nota || ""; $("laudo").innerHTML = h.laudoHtml || "";
  if (h.protocolo && PROTOS.find(p => p.id === h.protocolo)) selectProto(h.protocolo, true); else renderForm();
  closeModal("histModal"); setStatus("Caso reaberto do histórico.", "ok");
};
$("hCopiar").onclick = async () => { const h = hist.find(x => x.id === hSel); if (!h) return; const t = document.createElement("div"); t.innerHTML = h.laudoHtml || ""; const ok = await copyToClipboard(t.innerText, h.laudoHtml || ""); $("hMsg").textContent = ok ? "Copiado." : "Não foi possível copiar."; };
let hDelArm = false;
$("hExcluir").onclick = async () => {
  if (!hDelArm){ hDelArm = true; $("hExcluir").textContent = "Confirmar exclusão"; setTimeout(() => { hDelArm = false; $("hExcluir").textContent = "Excluir"; }, 4000); return; }
  hDelArm = false; $("hExcluir").textContent = "Excluir";
  try{ await db.doc("casos/" + hSel).delete(); hSel = null; $("hPrev").innerHTML = ""; ["hAbrir","hCopiar","hExcluir"].forEach(x => $(x).disabled = true); $("hMsg").textContent = "Excluído."; }catch(e){ $("hMsg").textContent = "Não foi possível excluir."; }
};


/* ================= modais ================= */
function openModal(id){ $(id).hidden = false; const f = $(id).querySelector("textarea,input,select,button"); if (f) f.focus(); }
function closeModal(id){ $(id).hidden = true; }
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => closeModal(b.dataset.close));
document.querySelectorAll(".modal").forEach(m => m.addEventListener("mousedown", e => { if (e.target === m) m.hidden = true; }));

/* ---------- editor de máscaras ---------- */
let editId = null, edMicroExtra = [], edExtra = [], edNotas = [], codeDirty = false, edGap = null, edRange = null;
async function persistCustom(id, data){
  const prev = PROTOS.find(p => p.id === id);
  if (data.texto && prev && prev.texto && prev.texto !== data.texto && !("anterior" in data)) data.anterior = prev.texto;
  custom[id] = data;
  if (db){ try{ await db.doc("protocolos/" + id).set(Object.assign({ atualizadoEm: nowIso() }, data)); }catch(e){ $("pMsg").textContent = "Salvo só neste navegador (sem permissão para gravar)."; } }
  store.set("sin.custom", JSON.stringify(custom));
  rebuildProtos(); renderList("plist", selectProto, $("busca").value);
}
function previewGap(g){
  const o = parseGap(g);
  if (o.type === "num") return "número" + (o.unit ? " (" + o.unit + ")" : "");
  if (o.type === "text") return "texto livre";
  const list = o.opts.map(x => x === "" ? "∅" : x);
  const t = (o.type === "many" ? "várias: " : "") + list.slice(0, 3).join(" / ") + (list.length > 3 ? ` / … (+${list.length - 3})` : "");
  return t.length > 70 ? t.slice(0, 68) + "…" : t;
}
function edGapHtml(g){ return `<span class="gap" contenteditable="false" tabindex="0" data-g="${escAttr(g)}">${esc(previewGap(g))}</span>`; }
function loadEditor(p){
  $("mTitulo").value = p.titulo || ""; $("mGrupo").value = p.grupo || ""; $("mCap").value = p.cap || "";
  $("mRotina").checked = isRoutine(p);
  const h = tplToHtml(p.micro || "");
  const t = document.createElement("div"); t.innerHTML = h;
  t.querySelectorAll(".gap").forEach(g => g.outerHTML = edGapHtml(g.dataset.g));
  $("mEd").innerHTML = t.innerHTML || "<p><br></p>";
  const lines = (p.texto || "").split("\n");
  edExtra = lines.filter(l => /^@\w+/.test(l) && !/^@(id|titulo|grupo|cap|micro|nota\??|sinoptico)\b/.test(l));
  $("mCheck").value = lines.filter(l => !/^@/.test(l)).join("\n").trim();
  edNotas = (p.notas || []).map(n => ({ ...n }));
  edMicroExtra = (p.micros || []).slice(1);
  const vh = $("mVarHint"); if (vh){ vh.hidden = !edMicroExtra.length; vh.textContent = `Esta máscara tem ${edMicroExtra.length + 1} variantes de microscopia. Aqui você edita a 1ª; as outras ficam na aba Código (linhas @micro) e são preservadas ao salvar.`; }
  renderNotaEd(); closeGapEd();
}
function openProtoEditor(id){
  editId = id || (cur && cur.id) || (PROTOS[0] && PROTOS[0].id);
  const p = PROTOS.find(x => x.id === editId);
  if (p) loadEditor(p);
  $("protoTitle").textContent = p ? "Editar máscara · " + p.titulo : "Nova máscara";
  $("pRestaurar").disabled = !(p && DEF_BY_ID[p.id] && p.editado);
  $("pAnterior").disabled = !(custom[editId] && custom[editId].anterior);
  $("pExcluir").disabled = !p;
  $("pMsg").textContent = ""; codeDirty = false; mTab("micro");
  renderList("plist2", openProtoEditor, $("busca2").value);
}
$("busca2").oninput = () => renderList("plist2", openProtoEditor, $("busca2").value);
function serializeEd(){
  const t = document.createElement("div"); t.innerHTML = $("mEd").innerHTML;
  t.querySelectorAll(".gap").forEach(g => g.replaceWith(document.createTextNode("{" + g.dataset.g + "}")));
  t.querySelectorAll("div").forEach(d => { const p = document.createElement("p"); if (d.getAttribute("style")) p.setAttribute("style", d.getAttribute("style")); p.append(...d.childNodes); d.replaceWith(p); });
  let h = sanitize(t.innerHTML).replace(/\n/g, " ").replace(/<p><br><\/p>/g, "<p></p>").trim();
  if (h && !/^<(p|ul|ol)\b/.test(h)) h = "<p>" + h + "</p>";
  return h;
}
function slugify(t){ return fold(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "mascara"; }
function composeDSL(){
  let id = editId;
  if (!id){ id = slugify($("mTitulo").value); let k = 2; while (PROTOS.some(p => p.id === id)) id = slugify($("mTitulo").value) + "-" + k++; }
  const head = [`@id ${id}`, `@titulo ${$("mTitulo").value.trim() || "Nova máscara"}`, `@grupo ${$("mGrupo").value.trim() || "Geral"}`, `@cap ${$("mCap").value.trim() || "Sem protocolo CAP"}`, ...edExtra];
  if ($("mRotina").checked) head.push("@sinoptico nao");
  const mic = serializeEd(); if (mic) head.push("@micro " + mic);
  for (const m of edMicroExtra) head.push("@micro " + m);
  for (const n of edNotas) if (n.texto.trim()) head.push((n.on ? "@nota " : "@nota? ") + n.texto.trim().replace(/\n+/g, " "));
  return head.join("\n") + "\n" + $("mCheck").value.trim() + "\n";
}
function mTab(t){
  const from = document.querySelector('[data-mt][aria-selected="true"]')?.dataset.mt;
  if (from === "code" && t !== "code" && codeDirty){ const p = parseProto($("pTexto").value); if (p.id){ editId = p.id; loadEditor(p); } codeDirty = false; }
  if (t === "code" && from !== "code"){ $("pTexto").value = composeDSL(); codeDirty = false; }
  document.querySelectorAll("[data-mt]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mt === t)));
  document.querySelectorAll("[data-mp]").forEach(p => p.hidden = p.dataset.mp !== t);
}
document.querySelectorAll("[data-mt]").forEach(b => b.onclick = () => mTab(b.dataset.mt));
$("pTexto").oninput = () => codeDirty = true;
/* notas padrão */
function renderNotaEd(){
  const ul = $("mNotas"); ul.innerHTML = "";
  edNotas.forEach((n, i) => {
    const li = document.createElement("li");
    const ta = document.createElement("textarea"); ta.className = "field"; ta.value = n.texto; ta.oninput = () => n.texto = ta.value; ta.setAttribute("aria-label", "Texto da nota " + (i + 1));
    const side = document.createElement("div"); side.className = "side";
    const lab = document.createElement("label"); lab.className = "toggle"; const c = document.createElement("input"); c.type = "checkbox"; c.checked = n.on; c.onchange = () => n.on = c.checked; lab.append(c, " marcada por padrão");
    const del = document.createElement("button"); del.className = "del"; del.type = "button"; del.textContent = "Remover"; del.onclick = () => { edNotas.splice(i, 1); renderNotaEd(); };
    side.append(lab, del); li.append(ta, side); ul.append(li);
  });
}
$("mNotaAdd").onclick = () => { edNotas.push({ texto:"", on:true }); renderNotaEd(); $("mNotas").querySelector("li:last-child textarea").focus(); };
/* barra de formatação do editor */
function initMBar(){
  $("mFont").innerHTML = FONTS.map(f => `<option>${f}</option>`).join(""); $("mFont").value = "Arial";
  $("mSize").innerHTML = SIZES.map(s => `<option value="${s}">${fmtNum(s)}</option>`).join(""); $("mSize").value = "12";
}
document.addEventListener("selectionchange", () => { const s = getSelection(); if (s.rangeCount && $("mEd").contains(s.getRangeAt(0).commonAncestorContainer)) edRange = s.getRangeAt(0).cloneRange(); });
function edRestore(){ $("mEd").focus(); if (edRange){ const s = getSelection(); s.removeAllRanges(); s.addRange(edRange); } }
document.querySelectorAll("[data-mcmd]").forEach(b => { b.addEventListener("mousedown", e => e.preventDefault()); b.onclick = () => { edRestore(); document.execCommand(b.dataset.mcmd, false, null); }; });
function edWrap(fn){
  edRestore(); const s = getSelection(); if (!s.rangeCount || s.isCollapsed){ $("pMsg").textContent = "Selecione um trecho do texto primeiro."; return; }
  document.execCommand("styleWithCSS", false, false); document.execCommand("fontSize", false, "7");
  $("mEd").querySelectorAll('font[size="7"]').forEach(f => { const sp = document.createElement("span"); fn(sp); sp.append(...f.childNodes); f.replaceWith(sp); });
}
$("mFont").onchange = () => edWrap(sp => sp.style.fontFamily = $("mFont").value);
$("mSize").onchange = () => edWrap(sp => sp.style.fontSize = $("mSize").value + "pt");
/* lacunas no editor */
function closeGapEd(){ if (edGap) edGap.classList.remove("active"); edGap = null; $("gapEdForm").hidden = true; $("gapEdHint").hidden = false; }
function renderGeOpts(opts){
  const ol = $("geOpts"); ol.innerHTML = "";
  opts.forEach((o, i) => {
    const li = document.createElement("li");
    const inp = document.createElement("input"); inp.className = "field"; inp.value = o; inp.placeholder = "(vazio = nada)"; inp.setAttribute("aria-label", "Opção " + (i + 1));
    inp.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); $("geAdd").click(); } };
    const up = document.createElement("button"); up.type = "button"; up.textContent = "↑"; up.title = "Subir"; up.onclick = () => { const a = geRead(); if (i > 0){ [a[i-1], a[i]] = [a[i], a[i-1]]; renderGeOpts(a); } };
    const dn = document.createElement("button"); dn.type = "button"; dn.textContent = "↓"; dn.title = "Descer"; dn.onclick = () => { const a = geRead(); if (i < a.length - 1){ [a[i+1], a[i]] = [a[i], a[i+1]]; renderGeOpts(a); } };
    const x = document.createElement("button"); x.type = "button"; x.textContent = "✕"; x.title = "Remover opção"; x.onclick = () => { const a = geRead(); a.splice(i, 1); renderGeOpts(a); };
    li.append(inp, up, dn, x); ol.append(li);
  });
}
const geRead = () => [...$("geOpts").querySelectorAll("input")].map(i => i.value.replace(/[{}|]/g, "").trim());
function geSync(){ const t = $("geTipo").value; $("geUnitL").hidden = t !== "num"; $("geOptsL").hidden = t === "num" || t === "text"; }
$("geTipo").onchange = geSync;
function editGap(el){
  closeGapEd(); edGap = el; el.classList.add("active");
  const o = parseGap(el.dataset.g);
  $("geTipo").value = o.type; $("geUnit").value = o.unit || ""; $("geOutro").checked = !!o.other;
  renderGeOpts(o.opts && o.opts.length ? o.opts : ["", ""]);
  geSync(); $("gapEdHint").hidden = true; $("gapEdForm").hidden = false;
}
$("mEd").addEventListener("click", e => { const g = e.target.closest(".gap"); if (g){ e.preventDefault(); editGap(g); } });
$("mEd").addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".gap"); if (g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); editGap(g); } });
$("geAdd").onclick = () => { const a = geRead(); a.push(""); renderGeOpts(a); const ins = $("geOpts").querySelectorAll("input"); ins[ins.length - 1].focus(); };
$("geOk").onclick = () => {
  if (!edGap) return;
  const type = $("geTipo").value, opts = geRead();
  const g = gapSpec({ type, unit: $("geUnit").value.trim(), opts: type === "one" || type === "many" ? opts.filter((o, i) => o !== "" || i < opts.length) : [], other: $("geOutro").checked });
  if ((type === "one" || type === "many") && !opts.some(Boolean)){ $("pMsg").textContent = "Coloque pelo menos uma opção."; return; }
  edGap.dataset.g = g; edGap.textContent = previewGap(g); $("pMsg").textContent = "Lacuna atualizada. Lembre de salvar a máscara.";
};
$("geDel").onclick = () => { if (!edGap) return; const g = edGap; closeGapEd(); g.remove(); };
$("mAddGap").addEventListener("mousedown", e => e.preventDefault());
$("mAddGap").onclick = () => {
  edRestore();
  const s = getSelection(); if (!s.rangeCount){ $("pMsg").textContent = "Clique no texto onde a lacuna deve entrar."; return; }
  const r = s.getRangeAt(0); r.deleteContents();
  const tmp = document.createElement("span"); tmp.innerHTML = edGapHtml("opção 1|opção 2"); const g = tmp.firstChild;
  r.insertNode(g); r.setStartAfter(g); r.collapse(true); s.removeAllRanges(); s.addRange(r);
  editGap(g); $("geOpts").querySelector("input").select();
};
/* salvar e demais ações */
$("editProtos").onclick = () => { openProtoEditor(); openModal("protoModal"); };
$("pNovo").onclick = () => {
  editId = null;
  loadEditor({ titulo:"", grupo: cur ? cur.grupo : "Geral", cap:"Sem protocolo CAP", micro:"<p>Cortes histológicos exibem {opção 1|opção 2|__}.</p>", texto:"## Diagnóstico\nDiagnóstico* : opção 1 | opção 2 | Outro (especificar)", notas:[] });
  $("protoTitle").textContent = "Nova máscara"; $("pMsg").textContent = "Dê um nome e salve."; mTab("micro"); $("mTitulo").focus();
  renderList("plist2", openProtoEditor, $("busca2").value);
};
$("pSalvar").onclick = async () => {
  const txt = document.querySelector('[data-mt="code"]').getAttribute("aria-selected") === "true" && codeDirty ? $("pTexto").value.trim() : composeDSL();
  const p = parseProto(txt);
  if (!p.id || !/^[\w-]+$/.test(p.id)){ $("pMsg").textContent = "Falta um @id válido (letras, números e hífen)."; return; }
  if (!allFields(p).length && !p.micro){ $("pMsg").textContent = "A máscara está vazia: escreva a microscopia ou os itens do checklist."; return; }
  if (editId && editId !== p.id && !DEF_BY_ID[editId]) await persistCustom(editId, { excluido:true });
  await persistCustom(p.id, { texto: txt });
  const wasCur = cur && cur.id === p.id;
  editId = p.id; openProtoEditor(p.id);
  $("pMsg").textContent = "Máscara salva.";
  if (wasCur){ const touched = microTouched(); selectProto(p.id, true); if (!touched){ lastTpl = microTemplate(cur); setMicro(lastTpl); } }
};
$("pRestaurar").onclick = async () => { if (!editId || !DEF_BY_ID[editId]) return; await persistCustom(editId, { texto:"" }); openProtoEditor(editId); $("pMsg").textContent = "Original restaurado."; if (cur && cur.id === editId) selectProto(editId, true); };
$("pExcluir").onclick = async () => {
  if (!editId) return;
  if (!confirmArm("pExcluir", "Confirmar exclusão")) return;
  await persistCustom(editId, { excluido:true, texto:"" });
  if (cur && cur.id === editId){ cur = null; $("form").innerHTML = ""; $("pTitle").textContent = "Selecione uma máscara"; $("pCap").textContent = ""; }
  openProtoEditor(PROTOS[0] && PROTOS[0].id); $("pMsg").textContent = "Máscara removida da lista.";
};
$("pAnterior").onclick = async () => {
  const c = custom[editId]; if (!c || !c.anterior) return;
  await persistCustom(editId, { texto: c.anterior, anterior: c.texto || "" });
  openProtoEditor(editId); $("pMsg").textContent = "Versão anterior restaurada (a que estava vira a nova 'anterior').";
  if (cur && cur.id === editId) selectProto(editId, true);
};

/* ================= atualização pelo PDF / Word do CAP ================= */
const LIBS = {
  pdf: ["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"],
  docx: ["https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"]
};
const loaded = {};
function loadScript(u){ return loaded[u] || (loaded[u] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = () => { delete loaded[u]; no(new Error("Não foi possível carregar o leitor de arquivos.")); }; document.head.append(s); })); }
async function readPdf(file){
  for (const u of LIBS.pdf) await loadScript(u);
  const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = LIBS.pdf[1];
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), disableWorker: true, isEvalSupported: false }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++){
    const pg = await doc.getPage(i), tc = await pg.getTextContent();
    let last = null, line = "", lines = [];
    for (const it of tc.items){
      const y = Math.round(it.transform[5]);
      if (last !== null && Math.abs(y - last) > 2){ lines.push(line); line = ""; }
      line += (line && !line.endsWith(" ") && !it.str.startsWith(" ") ? " " : "") + it.str; last = y;
      if (it.hasEOL){ lines.push(line); line = ""; last = null; }
    }
    if (line) lines.push(line);
    pages.push(lines.join("\n"));
  }
  return pages.join("\n");
}
async function readDocx(file){
  await loadScript(LIBS.docx[0]);
  const r = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return r.value;
}
function caseSummary(txt){
  const a = txt.search(/CASE SUMMARY/i);
  let b = txt.search(/\n\s*Explanatory Notes/i);
  if (a < 0) return { body: txt.slice(0, 60000), found:false };
  if (b < a) b = a + 60000;
  const body = txt.slice(a, b).split("\n").filter(l => !/^\s*CAP\s*$|^\s*Approved\s*$|REL_CAPCP\s*$|^\s*\d+\s*$/.test(l)).join("\n");
  return { body, found:true };
}
function capMeta(txt, name){
  const ver = (txt.match(/Version:\s*([\d.]+)/i) || name.match(/_(\d+\.\d+\.\d+\.\d+)/) || [])[1] || "";
  const date = (txt.match(/Protocol Posting Date:\s*([A-Za-z]+ \d{4})/i) || [])[1] || "";
  const code = (name.match(/^([A-Za-z0-9._]+?)_\d+\.\d+/) || [])[1] || "";
  const title = (txt.match(/Protocol for the Examination of ([^\n]+(?:\n[^\n]+)?)/i) || [])[1] || "";
  return { ver, date, code, title: title.replace(/\s+/g, " ").trim() };
}
const MES = { january:"jan", february:"fev", march:"mar", april:"abr", may:"mai", june:"jun", july:"jul", august:"ago", september:"set", october:"out", november:"nov", december:"dez" };
function capLog(html, cls){ const li = document.createElement("li"); li.className = cls || ""; li.innerHTML = html; $("capLog").prepend(li); return li; }
function mergeKeep(newTxt, old){
  // mantém as linhas @calc, @micro, @diag, @macro, @sinoptico da máscara antiga quando a nova não trouxer
  if (!old) return newTxt;
  const keep = old.split("\n").filter(l => /^@(calc|micro|diag|macro|sinoptico|ajcc)\s/.test(l) && !new RegExp("^@" + l.match(/^@(\w+)/)[1] + "\\s", "m").test(newTxt));
  if (!keep.length) return newTxt;
  const lines = newTxt.split("\n"); const i = lines.findIndex(l => l.startsWith("## ")); lines.splice(i < 0 ? lines.length : i, 0, ...keep);
  return lines.join("\n");
}
async function importCapFile(file){
  const li = capLog(`<b>${esc(file.name)}</b><span class="meta">lendo o arquivo…</span>`);
  const st = t => li.querySelector(".meta").textContent = t;
  try{
    if (!sample) throw new Error("O Claude não está disponível com a ponte local desligada. Abra a ponte local (127.0.0.1:47831) para usar a IA.");
    const name = file.name;
    const raw = /\.pdf$/i.test(name) ? await readPdf(file) : /\.docx$/i.test(name) ? await readDocx(file) : await file.text();
    const { body, found } = caseSummary(raw);
    if (!found) st("Não achei o título CASE SUMMARY; vou usar o início do texto.");
    const meta = capMeta(raw, name);
    const dt = meta.date ? " (" + (MES[meta.date.split(" ")[0].toLowerCase()] || meta.date.split(" ")[0]) + "/" + meta.date.split(" ")[1] + ")" : "";
    const capStr = (meta.code || "CAP") + " " + meta.ver + dt;
    const catalog = PROTOS.map(p => `${p.id} | ${p.grupo} · ${p.titulo} | ${p.cap}`).join("\n");
    st("Traduzindo e montando a máscara com o Claude… (1 a 2 minutos)");
    const prompt = `Converta o CASE SUMMARY deste protocolo do College of American Pathologists (em inglês) para o formato de máscara abaixo, em português do Brasil, com a terminologia usual da patologia brasileira e da OMS.

MÁSCARAS QUE JÁ EXISTEM (id | nome | protocolo):
${catalog}

Se o arquivo for uma versão de uma dessas máscaras (mesmo órgão e mesmo tipo de espécime), use o MESMO @id dela. Se for um protocolo novo, crie um @id curto em minúsculas com hífens.

FORMATO (uma linha por item, sem comentários):
@id <id>
@titulo <Órgão/lesão · Procedimento>
@grupo <Mama|Próstata|Gastrointestinal|Pele|Endócrino|Ginecológico|Urológico|Cabeça e pescoço|Tórax|Partes moles|Hematológico|Sistema nervoso|Outros>
@cap ${capStr}
@fonte PDF oficial do CAP
@micro <p>Microscopia padrão em TEXTO CORRIDO (parágrafos em <p>…</p>), com lacunas de escolha entre chaves.</p>
@nota <nota padrão sobre imuno-histoquímica, teste molecular ou exame complementar indicado pelo protocolo (uma linha por nota; use "@nota?" para notas que não devem vir marcadas)>
${/AJCC[^\n]{0,15}9|Version 9|9th Version/i.test(body) ? "@ajcc versão 9 do AJCC\n" : ""}## <Seção em português, na ordem do CAP: Espécime, Tumor, Margens, Linfonodos regionais, Metástase à distância, Classificação pTNM (AJCC ...), Achados adicionais, Estudos especiais e comentários>
<Rótulo>* : <opção> | <opção> | Outro (especificar)      ← escolha única
<Rótulo>* :: <opção> | <opção>                            ← "select all that apply"
<Rótulo>* : # cm                                          ← número com unidade (use a unidade do CAP)
<Rótulo> : ___                                            ← texto livre / comentário

REGRAS
- Inclua TODOS os elementos do case summary, na mesma ordem. Os que NÃO começam com "+" são obrigatórios: marque com "*". Os "(required only if applicable)" NÃO levam "*"; ponha a condição entre parênteses no rótulo, ex.: "(só tumores retais)". Os "+" (opcionais) entram sem "*".
- Traduza as opções fielmente. Opções com "(specify)" ou com linha "_____" terminam com "(especificar)". Omita "Cannot be determined" só quando ele não tiver sentido clínico; em geral mantenha como "Não pode ser determinado".
- Blocos "Exact number / At least" de linfonodos viram números. Use EXATAMENTE estes rótulos quando existirem: "Estado dos linfonodos regionais", "Linfonodos comprometidos", "Total de linfonodos examinados", "Extensão tumoral", "Tipo histológico", "Grau histológico", "Tamanho do tumor (maior dimensão)", "Depósitos tumorais", "Descritor TNM", "pT", "Sufixo T", "pN", "pM".
- "pT", "pN" e "pM": uma opção por categoria, no formato "código = definição traduzida do CAP" (ex.: "pT3 = Tumor invade através da muscular própria até os tecidos pericolorretais"); "pT not assigned" vira "pT não atribuído = Não pode ser determinado…"; subcategoria indeterminada vira "pT4 (subcategoria indeterminada) = …".
- "@micro": escreva a microscopia padrão como um patologista brasileiro escreveria o laudo (frases completas, texto corrido, sem formato de lista), cobrindo tipo histológico, grau, tamanho, extensão, invasões, margens e linfonodos. Cada dado variável vira uma lacuna: {opção 1|opção 2|opção 3} para escolha única, {+opção 1|opção 2} para várias, {#cm} ou {#mm} ou {#%} ou {#} para número, {__} para texto livre, e "__" dentro de uma opção para um trecho a completar (ex.: {livres|comprometidas (margem __)}). Use as opções do próprio protocolo, redigidas para caber na frase. Não use chaves, "|" ou "<" fora dessas regras. Tudo numa única linha.
- "@nota": inclua notas padrão para os biomarcadores, testes moleculares ou exames complementares recomendados pelo protocolo (seção SPECIAL STUDIES / Biomarker); se não houver, não inclua @nota.
- Não use ":" dentro de rótulos nem de opções. Não use "|" fora das listas. Sem linhas em branco dentro das seções.

CASE SUMMARY:
"""${body.slice(0, 70000)}"""

Responda só com a máscara, começando por @id.`;
    const { text } = await sample(prompt, { modelTier:"default", cache:false, onText: ({ text }) => st(`Recebendo… ${text.split("\n").length} linhas`) });
    let txt = text.replace(/^```\w*\n?/, "").replace(/```\s*$/, "").trim();
    txt = txt.slice(Math.max(0, txt.indexOf("@id")));
    let p = parseProto(txt);
    if (!p.id || !/^[\w-]+$/.test(p.id) || allFields(p).length < 5) throw new Error("A conversão não gerou uma máscara válida. Tente de novo ou envie a versão Word.");
    const old = PROTOS.find(x => x.id === p.id);
    txt = mergeKeep(txt, old && old.texto);
    await persistCustom(p.id, { texto: txt });
    p = PROTOS.find(x => x.id === p.id);
    const n = allFields(p).length, req = allFields(p).filter(f => f.req).length;
    li.className = "ok";
    li.innerHTML = `<b>${esc(p.grupo + " · " + p.titulo)}</b><span class="meta">${old ? "Atualizada" : "Criada"}: ${esc(p.cap)} · ${n} itens (${req} obrigatórios)${old ? ` · antes: ${esc(old.cap)}` : ""}. A versão anterior fica em Editar → Voltar à versão anterior.</span>`;
    const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Abrir esta máscara"; b.style.alignSelf = "flex-start";
    b.onclick = () => { selectProto(p.id); closeModal("capModal"); }; li.append(b);
    if (cur && cur.id === p.id) selectProto(p.id, true);
  }catch(e){
    li.className = "err"; st((e && (ERR[e.code] || e.message)) || "Falha ao ler o arquivo.");
  }
}
$("capUpBtn").onclick = () => openModal("capModal");
$("capPick").onclick = () => $("capFile").click();
$("capFile").onchange = async () => {
  const files = [...$("capFile").files]; $("capFile").value = "";
  for (const f of files) await importCapFile(f);
};
$("capModal").addEventListener("dragover", e => e.preventDefault());
$("capModal").addEventListener("drop", async e => { e.preventDefault(); for (const f of [...e.dataTransfer.files]) await importCapFile(f); });

/* ---------- modelo do laudo ---------- */
function fillTplForm(){
  $("tplTexto").value = cfg.tpl;
  $("setFont").innerHTML = FONTS.map(f => `<option>${f}</option>`).join(""); $("setFont").value = cfg.font;
  $("setSize").innerHTML = SIZES.map(s => `<option value="${s}">${fmtNum(s)}</option>`).join(""); $("setSize").value = cfg.size;
  $("tplMsg").textContent = "";
}
$("tplBtn").onclick = () => { fillTplForm(); openModal("tplModal"); };
let cfgT = null;
function saveCfg(){
  store.set("sin.cfg", JSON.stringify(cfg)); applyFormat();
  clearTimeout(cfgT); cfgT = setTimeout(async () => { if (db) try{ await db.doc("config/modelo").set(cfg); }catch(e){} }, 600);
}
$("tplSalvar").onclick = () => {
  Object.assign(cfg, { tpl: $("tplTexto").value.trim() || TPL_DEFAULT, font: $("setFont").value, size: $("setSize").value });
  saveCfg(); initToolbar(); $("tplMsg").textContent = "Salvo. Clique em Montar para aplicar.";
};
$("tplPadrao").onclick = () => { $("tplTexto").value = TPL_DEFAULT; $("tplMsg").textContent = "Padrão carregado. Clique em Salvar."; };
/* ---------- configurações gerais ---------- */
function fillSettings(){
  const sm = document.querySelector('[data-cfg="startMask"]');
  sm.innerHTML = `<option value="">A última usada</option>` + [...PROTOS].sort((a,b) => groupRank(a.grupo) - groupRank(b.grupo)).map(p => `<option value="${p.id}">${esc(p.grupo + " · " + p.titulo)}</option>`).join("");
  document.querySelectorAll("[data-cfg]").forEach(el => {
    const k = el.dataset.cfg, v = cfg[k];
    if (el.type === "checkbox") el.checked = !!v; else el.value = v ?? "";
  });
  outs();
}
function outs(){
  document.querySelectorAll("[data-out]").forEach(o => { const k = o.dataset.out, v = cfg[k]; o.textContent = k === "zoom" ? v + "%" : k === "autoDelay" ? fmtNum(v) + " s" : v + "px"; });
}
document.querySelectorAll("[data-cfg]").forEach(el => {
  el.addEventListener(el.type === "range" ? "input" : "change", () => {
    const k = el.dataset.cfg;
    cfg[k] = el.type === "checkbox" ? el.checked : el.type === "range" ? parseFloat(el.value) : el.value;
    outs(); saveCfg();
    if (k === "autoFill") $("autoFill").checked = cfg.autoFill;
    if (k === "autoCalc" || k === "density") renderForm();
    if (k === "notasOn") renderNotas();
  });
});
$("setBtn").onclick = () => { fillSettings(); openModal("setModal"); };
$("openTpl").onclick = () => { closeModal("setModal"); fillTplForm(); openModal("tplModal"); };
$("layoutReset2").onclick = () => { $("layoutReset").click(); $("bkMsg").textContent = "Layout restaurado."; };
let downloads = null;
$("bkDown").onclick = async () => {
  const data = JSON.stringify({ app:"Sinóptico", versao:1, data: nowIso(), mascaras: custom, regras: rules.map(r => ({ texto:r.texto })), config: cfg }, null, 2);
  try{
    downloads = downloads || (window.claude ? await window.claude.use("downloads") : null);
    if (!downloads) throw { code:"unavailable" };
    await downloads.save({ filename: "sinoptico-backup-" + new Date().toISOString().slice(0,10) + ".json", data });
    $("bkMsg").textContent = "Backup salvo.";
  }catch(e){ $("bkMsg").textContent = e && e.code === "declined" ? "Download cancelado." : "Não foi possível baixar aqui. Abra a ponte local (127.0.0.1:47831) para usar a IA."; }
};
$("bkFile").onchange = async () => {
  const f = $("bkFile").files[0]; $("bkFile").value = ""; if (!f) return;
  try{
    const d = JSON.parse(await f.text());
    if (!d || d.app !== "Sinóptico") throw 0;
    for (const [id, c] of Object.entries(d.mascaras || {})) await persistCustom(id, c);
    for (const r of d.regras || []) if (!rules.some(x => x.texto === r.texto)){ if (db) try{ await db.collection("regras").add({ texto:r.texto, criadoEm: nowIso() }); }catch(e){} else rules.push({ id: Math.random().toString(36).slice(2), texto:r.texto }); }
    if (d.config) { Object.assign(cfg, d.config); migrateTpl(); saveCfg(); fillSettings(); }
    renderRules(); $("bkMsg").textContent = "Backup restaurado.";
  }catch(e){ $("bkMsg").textContent = "Esse arquivo não é um backup do Sinóptico."; }
};

/* ================= barra de formatação da folha ================= */
function initToolbar(){
  $("fontSel").innerHTML = FONTS.map(f => `<option>${f}</option>`).join("");
  $("sizeSel").innerHTML = SIZES.map(s => `<option value="${s}">${fmtNum(s)}</option>`).join("");
  $("fontSel").value = cfg.font; $("sizeSel").value = cfg.size;
}
let savedRange = null;
document.addEventListener("selectionchange", () => {
  const s = getSelection(); if (!s.rangeCount) return;
  const r = s.getRangeAt(0); if ($("laudo").contains(r.commonAncestorContainer)) savedRange = r.cloneRange();
});
function restoreSel(){
  const el = $("laudo"); el.focus();
  if (savedRange){ const s = getSelection(); s.removeAllRanges(); s.addRange(savedRange); }
}
function wrapSelection(styleFn){
  restoreSel();
  const s = getSelection(); if (!s.rangeCount || s.isCollapsed){ setStatus("Selecione um trecho na folha primeiro."); return false; }
  document.execCommand("styleWithCSS", false, false);
  document.execCommand("fontSize", false, "7");
  $("laudo").querySelectorAll('font[size="7"]').forEach(f => { const sp = document.createElement("span"); styleFn(sp, f); sp.append(...f.childNodes); f.replaceWith(sp); });
  saveDraft(); return true;
}
$("fontSel").onchange = () => { const v = $("fontSel").value; wrapSelection(sp => sp.style.fontFamily = v); };
$("sizeSel").onchange = () => { const v = $("sizeSel").value; wrapSelection(sp => sp.style.fontSize = v + "pt"); };
document.querySelectorAll(".fmt-bar button[data-cmd]").forEach(b => {
  b.addEventListener("mousedown", e => e.preventDefault());
  b.onclick = () => {
    restoreSel();
    const cmd = b.dataset.cmd;
    if (cmd === "caps"){
      const s = getSelection(); if (!s.rangeCount || s.isCollapsed){ setStatus("Selecione um trecho para passar a caixa alta."); return; }
      const t = s.toString(); const up = t === t.toUpperCase() ? t.toLowerCase() : t.toUpperCase();
      document.execCommand("insertText", false, up);
    } else document.execCommand(cmd, false, null);
    saveDraft();
  };
});

/* ================= microscopia: lacunas com opções ================= */
const escAttr = s => esc(s).replace(/"/g, "&quot;");
function parseGap(g){
  g = String(g);
  if (g.startsWith("#")) return { type:"num", unit:g.slice(1).trim() };
  if (g.trim() === "__") return { type:"text" };
  const multi = g.startsWith("+");
  const opts = (multi ? g.slice(1) : g).split("|").map(s => s.trim());
  const other = opts.includes("__");
  return { type: multi ? "many" : "one", opts: opts.filter(o => o !== "__"), other };
}
function gapSpec(o){
  if (o.type === "num") return "#" + (o.unit || "");
  if (o.type === "text") return "__";
  return (o.type === "many" ? "+" : "") + [...o.opts, ...(o.other ? ["__"] : [])].join("|");
}
function gapLabel(g, v, filled){
  const o = parseGap(g);
  if (filled) return v === "" ? "∅" : v;
  if (o.type === "num") return "__" + (o.unit ? (/^%/.test(o.unit) ? "" : " ") + o.unit : "");
  if (o.type === "text") return "__";
  return o.type === "many" ? "escolher (várias)" : "escolher";
}
function gapHtml(g, v, filled){
  return `<span class="gap${filled ? " filled" + (v === "" ? " empty-val" : "") : ""}" contenteditable="false" tabindex="0" data-g="${escAttr(g)}"${filled ? ` data-v="${escAttr(v)}" data-f="1"` : ""}>${esc(gapLabel(g, v, filled))}</span>`;
}
function tplToHtml(t){
  if (!t) return "";
  let h = String(t);
  if (!/<(p|div|br|ul|ol)\b/i.test(h)) h = h.replace(/\\n/g, "\n").split(/\n{2,}/).map(par => "<p>" + esc(par).replace(/\n/g, "<br>").replace(/\{([^{}<>]*)\}/g, (m, g) => "{" + g.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") + "}") + "</p>").join("");
  return h.replace(/\{([^{}<>]*)\}/g, (m, g) => gapHtml(g.replace(/&amp;/g, "&"), "", false));
}
const ALLOWED = new Set(["P","DIV","BR","B","STRONG","I","EM","U","UL","OL","LI","SPAN"]);
const STYLE_OK = /^(text-align|font-family|font-size|font-weight|font-style|text-decoration)$/;
function sanitize(html){
  const t = document.createElement("template"); t.innerHTML = html;
  const walk = node => {
    for (const el of [...node.children]){
      if (!ALLOWED.has(el.tagName)){ if (/^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(el.tagName)) el.remove(); else { walk(el); el.replaceWith(...el.childNodes); } continue; }
      const isGap = el.classList.contains("gap");
      for (const a of [...el.attributes]){
        if (isGap && /^(class|contenteditable|tabindex|data-g|data-v|data-f)$/.test(a.name)) continue;
        if (a.name === "style"){ const keep = [...el.style].filter(p => STYLE_OK.test(p)).map(p => `${p}:${el.style.getPropertyValue(p)}`).join(";"); if (keep) el.setAttribute("style", keep); else el.removeAttribute("style"); continue; }
        el.removeAttribute(a.name);
      }
      if (!isGap) walk(el);
    }
  };
  walk(t.content);
  return t.innerHTML;
}
function setMicro(t){ $("micro").innerHTML = tplToHtml(t); gapCount(); }
function microHtml(){ return sanitize($("micro").innerHTML); }
function gapVal(el){ return el.dataset.f ? el.dataset.v || "" : null; }
function nodeText(root, gapFn){
  let out = "";
  const walk = n => {
    if (n.nodeType === 3){ out += n.nodeValue; return; }
    if (n.nodeType !== 1) return;
    if (n.classList && n.classList.contains("gap")){ out += gapFn(n); return; }
    if (n.tagName === "BR"){ out += "\n"; return; }
    const block = /^(P|DIV|LI|UL|OL)$/.test(n.tagName);
    if (block && out && !out.endsWith("\n")) out += "\n";
    for (const c of n.childNodes) walk(c);
    if (block && !out.endsWith("\n")) out += "\n";
  };
  for (const c of root.childNodes) walk(c);
  return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
function microText(){ return nodeText($("micro"), g => { const v = gapVal(g); return v == null ? "[__]" : v; }); }
function microRealText(){ return nodeText($("micro"), g => gapVal(g) || ""); }
function tidy(s){ return s.replace(/\s+([,.;:)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;])\s*([,;.])/g, "$2").replace(/ {2,}/g, " ").replace(/^\s*[,;.]\s*/, ""); }
function microReportBlocks(){
  const t = document.createElement("div"); t.innerHTML = $("micro").innerHTML;
  t.querySelectorAll(".gap").forEach(g => {
    const v = gapVal(g);
    g.replaceWith(document.createTextNode(v != null ? v : cfg.gapMode === "drop" ? "" : "____"));
  });
  t.innerHTML = sanitize(t.innerHTML);
  const blocks = [];
  let inline = [];
  const flush = () => { if (inline.length){ const d = document.createElement("div"); inline.forEach(n => d.append(n)); const h = tidy(d.innerHTML.trim()); if (h && h !== "<br>") blocks.push(`<p style="${pstyle()}">${h}</p>`); inline = []; } };
  for (const n of [...t.childNodes]){
    if (n.nodeType === 1 && /^(P|DIV)$/.test(n.tagName)){ flush(); const al = n.style.textAlign; const h = tidy(n.innerHTML.trim()); blocks.push(h && h !== "<br>" ? `<p style="${pstyle()}${al ? ";text-align:" + al : ""}">${h}</p>` : P("")); }
    else if (n.nodeType === 1 && /^(UL|OL)$/.test(n.tagName)){ flush(); n.setAttribute("style", `margin:0;padding-left:24px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`); blocks.push(n.outerHTML); }
    else inline.push(n);
  }
  flush();
  // tira parágrafos vazios repetidos
  return blocks.filter((b, i) => !(b === P("") && (i === 0 || blocks[i-1] === P(""))));
}
function gapCount(){
  const all = $("micro").querySelectorAll(".gap"), open = [...all].filter(g => !g.dataset.f).length;
  $("gapCount").textContent = all.length ? (open ? `${open} lacuna(s) em aberto` : "todas as lacunas escolhidas") : "";
  $("gapCount").style.color = open ? "var(--eosin)" : "var(--ok)";
}
/* ---------- popover de opções ---------- */
let popGap = null, popKb = -1;
const joinList = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " e " + a[a.length - 1];
function setGap(el, v){
  el.dataset.v = v; el.dataset.f = "1"; el.className = "gap filled" + (v === "" ? " empty-val" : ""); el.textContent = gapLabel(el.dataset.g, v, true);
  microChanged();
}
function clearGap(el){ delete el.dataset.v; delete el.dataset.f; el.className = "gap"; el.textContent = gapLabel(el.dataset.g, "", false); microChanged(); }
function closePop(){ $("gapPop").hidden = true; if (popGap) popGap.classList.remove("active"); popGap = null; popKb = -1; }
function nextGap(from, onlyEmpty = true){
  const gs = [...$("micro").querySelectorAll(".gap")];
  const i = from ? gs.indexOf(from) : -1;
  return gs.slice(i + 1).find(g => !onlyEmpty || !g.dataset.f) || (onlyEmpty ? gs.slice(0, Math.max(0, i)).find(g => !g.dataset.f) : null);
}
function done(el, v){
  setGap(el, v); closePop();
  if (cfg.autoNext){ const n = nextGap(el); if (n){ n.scrollIntoView({ block:"nearest" }); openGap(n); return; } }
  el.focus();
}
function openGap(el){
  closePop();
  popGap = el; el.classList.add("active");
  const o = parseGap(el.dataset.g), pop = $("gapPop"); pop.innerHTML = "";
  const cur = el.dataset.f ? (el.dataset.v || "") : null;
  const mkRow = (ph, onOk, val, unit) => {
    const r = document.createElement("div"); r.className = "row";
    const i = document.createElement("input"); i.className = "field"; i.type = "text"; i.placeholder = ph; i.value = val || ""; i.autocomplete = "off";
    if (o.type === "num") i.inputMode = "decimal";
    const u = document.createElement("span"); u.className = "meta"; u.textContent = unit || "";
    const b = document.createElement("button"); b.className = "btn small primary"; b.type = "button"; b.textContent = "OK";
    const go = () => { const t = i.value.trim(); if (t) onOk(t); };
    b.onclick = go; i.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); go(); } if (e.key === "Escape"){ e.preventDefault(); closePop(); el.focus(); } e.stopPropagation(); };
    r.append(i); if (unit) r.append(u); r.append(b); pop.append(r); return i;
  };
  let focusEl = null;
  if (o.type === "num"){
    const lenUnit = /^(mm|cm)$/i.test(o.unit);
    const curUnit = cur && (cur.match(/\b(mm|cm)\s*$/) || [])[1];
    let unit = curUnit || o.unit;
    focusEl = mkRow("valor", t => done(el, fmtNum(t.replace(",", ".")) + (unit ? (/^%/.test(unit) ? "" : " ") + unit : "")), cur ? cur.replace(/\s*[^\d.,].*$/, "") : "", lenUnit ? "" : o.unit);
    if (lenUnit){
      const seg = document.createElement("div"); seg.className = "unit-seg"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Unidade");
      for (const u of ["mm", "cm"]){
        const b = document.createElement("button"); b.type = "button"; b.textContent = u; b.setAttribute("aria-pressed", String(u === unit));
        b.onclick = () => { unit = u; seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x.textContent === u))); focusEl.focus(); };
        seg.append(b);
      }
      focusEl.after(seg);
      focusEl.addEventListener("keydown", e => { if (e.key === "m" || e.key === "c"){ e.preventDefault(); seg.querySelector(`button:nth-child(${e.key === "m" ? 1 : 2})`).click(); } });
    }
  } else if (o.type === "text"){
    focusEl = mkRow("digite o texto", t => done(el, t), cur || "");
  } else {
    const chosen = new Set(o.type === "many" && cur ? o.opts.filter(x => x && cur.includes(x)) : []);
    o.opts.forEach((opt, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "opt"; b.setAttribute("role", o.type === "many" ? "menuitemcheckbox" : "menuitemradio");
      const isOn = o.type === "many" ? chosen.has(opt) : cur === opt || (cur != null && opt.includes("__") && cur.startsWith(opt.split("__")[0]) && opt.split("__")[0] !== "");
      b.setAttribute("aria-checked", String(!!isOn));
      b.innerHTML = `<span class="n">${i < 9 ? i + 1 : i === 9 ? 0 : ""}</span><span>${opt === "" ? "<i>(nada)</i>" : esc(opt).replace(/__/g, "<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</span>`;
      b.onclick = () => pick(i);
      pop.append(b);
    });
    const pick = i => {
      const opt = o.opts[i]; if (opt == null) return;
      if (o.type === "many"){
        if (chosen.has(opt)) chosen.delete(opt); else chosen.add(opt);
        pop.querySelectorAll("button.opt")[i].setAttribute("aria-checked", String(chosen.has(opt))); return;
      }
      if (opt.includes("__")){
        pop.querySelectorAll(".row.fill").forEach(r => r.remove());
        const inp = mkRow("complete: " + opt.replace(/__/g, "…"), t => done(el, opt.replace("__", t)));
        inp.parentElement.classList.add("fill"); inp.focus(); return;
      }
      done(el, opt);
    };
    pop._pick = pick;
    if (o.type === "many"){
      const r = document.createElement("div"); r.className = "row";
      const ok = document.createElement("button"); ok.className = "btn small primary"; ok.type = "button"; ok.textContent = "Pronto";
      ok.onclick = () => done(el, joinList(o.opts.filter(x => chosen.has(x))));
      r.append(ok); pop.append(r);
    }
    mkRow("Outro: digite", t => done(el, t));
  }
  const tools = document.createElement("div"); tools.className = "row";
  tools.innerHTML = `<span class="meta">${o.type === "one" || o.type === "many" ? "1–9 escolhe · Esc fecha" : o.type === "num" && /^(mm|cm)$/i.test(o.unit) ? "m = mm · c = cm · Enter confirma" : "Enter confirma · Esc fecha"}</span><span class="spacer"></span>`;
  if (el.dataset.f){ const c = document.createElement("button"); c.className = "btn ghost small"; c.type = "button"; c.textContent = "Limpar"; c.onclick = () => { clearGap(el); closePop(); el.focus(); }; tools.append(c); }
  pop.append(tools);
  pop.hidden = false;
  const r = el.getBoundingClientRect(), ph = pop.offsetHeight, pw = pop.offsetWidth;
  let top = r.bottom + 6; if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
  let left = Math.min(r.left, innerWidth - pw - 8);
  pop.style.top = top + "px"; pop.style.left = Math.max(8, left) + "px";
  (focusEl || pop.querySelector("button.opt[aria-checked='true']") || pop.querySelector("button.opt") || pop.querySelector("input"))?.focus();
}
$("gapPop").addEventListener("keydown", e => {
  const pop = $("gapPop"), bs = [...pop.querySelectorAll("button.opt")];
  if (e.target.tagName === "INPUT") return;
  if (e.key === "Escape"){ e.preventDefault(); const g = popGap; closePop(); g && g.focus(); return; }
  if (/^[0-9]$/.test(e.key) && pop._pick){ e.preventDefault(); pop._pick(e.key === "0" ? 9 : +e.key - 1); return; }
  if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); const i = bs.indexOf(document.activeElement); const n = bs[(i + (e.key === "ArrowDown" ? 1 : -1) + bs.length) % bs.length]; n && n.focus(); }
  if (e.key === "Tab"){ e.preventDefault(); const g = popGap; closePop(); const n = nextGap(g, false); if (n) openGap(n); }
});
document.addEventListener("mousedown", e => { if (!$("gapPop").hidden && !e.target.closest("#gapPop") && !e.target.closest(".gap")) closePop(); });
$("micro").addEventListener("click", e => { const g = e.target.closest(".gap"); if (g) { e.preventDefault(); openGap(g); } });
$("micro").addEventListener("keydown", e => {
  const g = e.target.closest && e.target.closest(".gap");
  if (g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); openGap(g); return; }
  if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && cfg.tabGap){
    const sel = getSelection(); let from = null;
    if (g) from = g; else if (sel.rangeCount){ const all = [...$("micro").querySelectorAll(".gap")]; from = all.filter(x => sel.getRangeAt(0).comparePoint(x, 0) < 0).pop() || null; }
    const n = nextGap(from); if (n){ e.preventDefault(); n.scrollIntoView({ block:"nearest" }); openGap(n); }
  }
});
$("micro").addEventListener("input", () => microChanged(true));
$("microTpl").onclick = () => {
  if (!cur) return;
  const has = microRealText().trim(), t = microTemplate(cur);
  if (has && !confirmArm("microTpl", "Substituir o texto?")) return;
  setMicro(t); lastTpl = t; microChanged(); const n = nextGap(null); if (n) openGap(n);
};
function renderMicroVar(){
  const s = $("microVar"), vs = cur && cur.micros && cur.micros.length > 1 ? cur.micros : null;
  s.hidden = !vs; if (!vs) return;
  const pl = vs.map(h => h.replace(/<[^>]+>/g, " ").replace(/\{([^{}]*)\}/g, (m, g) => g.split("|")[0].replace(/^[+#]/, "")).replace(/&amp;/g, "&").replace(/\s+/g, " ").trim());
  let c = 0; while (pl[0][c] && pl.every(x => x[c] === pl[0][c])) c++;
  c = Math.max(0, pl[0].lastIndexOf(" ", c) + 1);
  s.innerHTML = pl.map((x, i) => { const t = x.slice(c) ? x.slice(c) : x; return `<option value="${i}">Variante ${i + 1}: ${esc((x.slice(c) && c ? "… " : "") + t.slice(0, 50))}${t.length > 50 ? "…" : ""}</option>`; }).join("");
  s.value = String(Math.min(microVar, vs.length - 1));
}
$("microVar").onchange = () => {
  if (!cur) return;
  const prevHtml = $("micro").innerHTML, prevVar = microVar, touched = microTouched();
  microVar = +$("microVar").value; const t = microTemplate(cur); setMicro(t); lastTpl = t; microChanged();
  fillStatus(`Variante ${microVar + 1} da microscopia carregada. ` + (touched ? "O texto anterior foi trocado. " : ""));
  if (touched){
    const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Desfazer";
    b.onclick = () => { microVar = prevVar; renderMicroVar(); $("micro").innerHTML = prevHtml; lastTpl = microTemplate(cur); gapCount(); saveDraft(); fillStatus("Texto anterior da microscopia recuperado."); };
    $("fillStatus").append(b);
  }
  const g = nextGap(null); if (g) openGap(g);
};
$("nextBlank").onclick = () => { const n = nextGap(popGap || null); if (n){ n.scrollIntoView({ block:"nearest" }); openGap(n); } else fillStatus("Todas as lacunas já foram escolhidas."); };
const armed = {};
function confirmArm(id, label){
  if (armed[id]) { clearTimeout(armed[id].t); $(id).textContent = armed[id].txt; delete armed[id]; return true; }
  armed[id] = { txt: $(id).textContent, t: setTimeout(() => { $(id).textContent = armed[id].txt; delete armed[id]; }, 3500) };
  $(id).textContent = label; return false;
}
let microT = null;
let imunoT = null;
function microChanged(typing){
  gapCount();
  clearTimeout(imunoT); imunoT = setTimeout(autoImuno, 1200);
  clearTimeout(saveT); saveT = setTimeout(saveDraft, 500);
  clearTimeout(autoT);
  if (cfg.autoFill && sample && cur && !isRoutine(cur)) autoT = setTimeout(() => preencher(true), (cfg.autoDelay || 3) * 1000);
}

/* ================= teclado, busca, tema ================= */
$("busca").oninput = () => renderList("plist", selectProto, $("busca").value);
kbNav("busca", "plist", b => { b.click(); const g = nextGap(null); if (g){ g.scrollIntoView({ block:"nearest" }); openGap(g); } else $("micro").focus(); });
kbNav("busca2", "plist2");
kbNav("addBusca", "addList", b => { if (addPick === b.dataset.id && !$("addOk").disabled) $("addOk").click(); else b.click(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ document.querySelectorAll(".modal").forEach(m => m.hidden = true); }
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "k" || e.key === "K")){ e.preventDefault(); if (layout.collapsed) setCollapsed(false); $("busca").focus(); $("busca").select(); return; }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "Enter"){ e.preventDefault(); gerarLaudo(); return; }
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "c" || e.key === "C") && !$("laudoModal").hidden){
    const sel = getSelection(), a2 = document.activeElement;
    const typing = a2 && (a2.tagName === "INPUT" || a2.tagName === "TEXTAREA");
    if (!typing && (!sel || sel.isCollapsed || !sel.toString().trim())){ e.preventDefault(); $("copiar").click(); return; }
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter"){
    const a = document.activeElement;
    e.preventDefault();
    if (a === $("pergunta")) ask(); else preencher(false);
  }
  if (e.altKey && !e.ctrlKey && (e.key === "s" || e.key === "S")){
    e.preventDefault(); const t = $("micro"); t.focus(); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r);
  }
});
const THEMES = ["", "dark", "light"];
var applyTheme = function(t){ if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); $("themeBtn").textContent = "Tema: " + (t === "dark" ? "escuro" : t === "light" ? "claro" : "do sistema"); };
if (!cfg.theme && store.get("sin.theme")) cfg.theme = store.get("sin.theme");
applyTheme(cfg.theme || "");
$("themeBtn").onclick = () => { cfg.theme = THEMES[(THEMES.indexOf(cfg.theme || "") + 1) % 3]; saveCfg(); };

/* ================= layout: painéis arrastáveis, divisórias e lista recolhível ================= */
const PANELS = {}; document.querySelectorAll("#panelStore .panel").forEach(p => PANELS[p.dataset.panel] = p);
const LAYOUT_DEF = { cols:[ { w:1.15, panels:[{ id:"micro", h:1 }] }, { w:1, panels:[{ id:"check", h:1 }] } ], side:250, collapsed:false };
let layout;
try{ layout = JSON.parse(store.get("sin.layout") || "null"); }catch(e){ layout = null; }
function validLayout(l){
  if (!l || !Array.isArray(l.cols)) return false;
  const ids = l.cols.flatMap(c => (c.panels || []).map(p => p.id));
  return ["micro","check"].every(i => ids.includes(i));
}
if (!validLayout(layout)) layout = JSON.parse(JSON.stringify(LAYOUT_DEF));
function saveLayout(){ store.set("sin.layout", JSON.stringify(layout)); }
let laudoOn = false;
function renderLayout(){
  const work = $("work");
  Object.values(PANELS).forEach(p => $("panelStore").append(p));
  work.innerHTML = "";
  layout.cols.forEach(c => c.panels = c.panels.filter(p => PANELS[p.id]));
  layout.cols = layout.cols.filter(c => c.panels.length);
  const visCols = layout.cols.map(c => ({ c, ps: c.panels })).filter(x => x.ps.length);
  let prevCol = null, prevLc = null;
  visCols.forEach(({ c, ps }) => {
    const col = document.createElement("div"); col.className = "lcol"; col.style.flexGrow = c.w;
    if (prevCol) work.append(makeSplit("v", prevLc, c, "w", prevCol, col));
    let prevEl = null, prevP = null;
    ps.forEach(p => {
      const el = PANELS[p.id];
      if (prevEl) col.append(makeSplit("h", prevP, p, "h", prevEl, el));
      el.style.flexGrow = p.h; col.append(el); prevEl = el; prevP = p;
    });
    work.append(col); prevCol = col; prevLc = c;
  });
  document.body.classList.toggle("side-collapsed", !!layout.collapsed);
  document.documentElement.style.setProperty("--side-w", (layout.side || 250) + "px");
}
function showLaudo(on){
  laudoOn = on; $("laudoModal").hidden = !on;
  if (on) setTimeout(() => $("laudo").focus({ preventScroll:true }), 50);
  syncVerLaudo();
}
function syncVerLaudo(){ $("verLaudo").hidden = !laudoText() || laudoOn; }
new MutationObserver(() => { laudoOn = !$("laudoModal").hidden; syncVerLaudo(); }).observe($("laudoModal"), { attributes:true, attributeFilter:["hidden"] });
$("verLaudo").onclick = () => showLaudo(true);
function makeSplit(kind, la, lb, key, A, B){
  const s = document.createElement("div"); s.className = "splitter " + kind; s.tabIndex = 0; s.setAttribute("role", "separator");
  s.setAttribute("aria-orientation", kind === "v" ? "vertical" : "horizontal");
  s.title = "Arraste para ajustar · dois cliques para igualar";
  s.addEventListener("pointerdown", e => {
    e.preventDefault(); s.setPointerCapture(e.pointerId); s.classList.add("dragging"); document.body.classList.add("resizing");
    const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect();
    const total = kind === "v" ? ra.width + rb.width : ra.height + rb.height, start = kind === "v" ? e.clientX : e.clientY, a0 = kind === "v" ? ra.width : ra.height;
    const ga = la[key] + lb[key];
    const move = ev => {
      const d = (kind === "v" ? ev.clientX : ev.clientY) - start;
      const a = Math.min(total - 120, Math.max(120, a0 + d)), fa = ga * a / total, fb = ga - fa;
      la[key] = fa; lb[key] = fb; A.style.flexGrow = fa; B.style.flexGrow = fb;
    };
    const up = () => { s.releasePointerCapture(e.pointerId); s.classList.remove("dragging"); document.body.classList.remove("resizing"); s.removeEventListener("pointermove", move); s.removeEventListener("pointerup", up); saveLayout(); };
    s.addEventListener("pointermove", move); s.addEventListener("pointerup", up);
  });
  s.addEventListener("dblclick", () => { const g = (la[key] + lb[key]) / 2; la[key] = lb[key] = g; saveLayout(); renderLayout(); });
  s.addEventListener("keydown", e => {
    const step = (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -0.08 : (e.key === "ArrowRight" || e.key === "ArrowDown") ? 0.08 : 0;
    if (!step) return; e.preventDefault();
    if (la[key] + step > .2 && lb[key] - step > .2){ la[key] += step; lb[key] -= step; A.style.flexGrow = la[key]; B.style.flexGrow = lb[key]; saveLayout(); }
  });
  return s;
}
/* arrastar o título de um painel: solte à esquerda/direita para virar coluna, em cima/embaixo para empilhar */
let dragId = null, dropAt = null;
document.querySelectorAll("[data-drag]").forEach(h => {
  h.addEventListener("pointerdown", e => {
    if (e.button !== 0 || e.target.closest("button,select,input,label")) return;
    dragId = h.dataset.drag; const sx = e.clientX, sy = e.clientY; let moving = false;
    const move = ev => {
      if (!moving && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
      if (!moving){ moving = true; PANELS[dragId].classList.add("dragging"); document.body.classList.add("resizing"); }
      dropAt = null; $("dropHint").hidden = true;
      for (const [id, el] of Object.entries(PANELS)){
        if (id === dragId || !el.isConnected) continue;
        const r = el.getBoundingClientRect();
        if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) continue;
        const fx = (ev.clientX - r.left) / r.width, fy = (ev.clientY - r.top) / r.height;
        const zone = fx < .28 ? "left" : fx > .72 ? "right" : fy < .5 ? "top" : "bottom";
        dropAt = { id, zone };
        const hint = $("dropHint"); hint.hidden = false;
        const box = zone === "left" ? [r.left, r.top, r.width/2, r.height] : zone === "right" ? [r.left + r.width/2, r.top, r.width/2, r.height] : zone === "top" ? [r.left, r.top, r.width, r.height/2] : [r.left, r.top + r.height/2, r.width, r.height/2];
        Object.assign(hint.style, { left: box[0] + "px", top: box[1] + "px", width: box[2] + "px", height: box[3] + "px" });
      }
    };
    const up = () => {
      document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up);
      PANELS[dragId].classList.remove("dragging"); document.body.classList.remove("resizing"); $("dropHint").hidden = true;
      if (moving && dropAt) movePanel(dragId, dropAt.id, dropAt.zone);
      dragId = null; dropAt = null;
    };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up);
  });
});
function movePanel(id, target, zone){
  let item = null;
  layout.cols.forEach(c => { const i = c.panels.findIndex(p => p.id === id); if (i >= 0) item = c.panels.splice(i, 1)[0]; });
  layout.cols = layout.cols.filter(c => c.panels.length);
  const ci = layout.cols.findIndex(c => c.panels.some(p => p.id === target));
  const col = layout.cols[ci], pi = col.panels.findIndex(p => p.id === target);
  if (zone === "left" || zone === "right") layout.cols.splice(zone === "left" ? ci : ci + 1, 0, { w: 1, panels: [{ id, h: 1 }] });
  else { item.h = col.panels[pi].h || 1; col.panels.splice(zone === "top" ? pi : pi + 1, 0, item); }
  saveLayout(); renderLayout();
}
$("layoutReset").onclick = () => { layout = JSON.parse(JSON.stringify(LAYOUT_DEF)); saveLayout(); renderLayout(); };
/* lista de protocolos: esconder / mostrar e largura */
function setCollapsed(on){ layout.collapsed = on; saveLayout(); renderLayout(); if (!on) $("busca").focus(); }
$("sideBtn").onclick = () => setCollapsed(true);
$("rail").onclick = () => setCollapsed(false);
(() => {
  const s = $("splitSide");
  s.addEventListener("pointerdown", e => {
    e.preventDefault(); s.setPointerCapture(e.pointerId); s.classList.add("dragging"); document.body.classList.add("resizing");
    const x0 = e.clientX, w0 = layout.side || 250;
    const move = ev => { layout.side = Math.min(480, Math.max(170, w0 + ev.clientX - x0)); document.documentElement.style.setProperty("--side-w", layout.side + "px"); };
    const up = () => { s.releasePointerCapture(e.pointerId); s.classList.remove("dragging"); document.body.classList.remove("resizing"); s.removeEventListener("pointermove", move); s.removeEventListener("pointerup", up); saveLayout(); };
    s.addEventListener("pointermove", move); s.addEventListener("pointerup", up);
  });
  s.addEventListener("dblclick", () => { layout.side = 250; saveLayout(); renderLayout(); });
})();
renderLayout();

/* ================= outra máscara na mesma microscopia (vários órgãos / frascos) ================= */
let addPick = null, microRange = null;
document.addEventListener("selectionchange", () => {
  const s = getSelection(); if (!s.rangeCount) return;
  const r = s.getRangeAt(0); if ($("micro").contains(r.commonAncestorContainer)) microRange = r.cloneRange();
});
const FRASCO_RE = /^\s*(\d{1,2})\s*[).-]\s*\S/;
function microParas(){ return [...$("micro").children].filter(el => el.tagName === "P" || el.tagName === "DIV"); }
function frascoNums(){ return microParas().map(p => (p.textContent.match(FRASCO_RE) || [])[1]).filter(Boolean).map(Number); }
function hasFrascos(){ return frascoNums().length > 0; }
function topoOf(p){
  if (!p) return "";
  if (p.topo) return p.topo;
  const t = p.titulo.split("·")[0].trim();
  if (/^(Rotina|Ginecológico|Urológico|Gastrointestinal|Geral|Biomarcadores|Endócrino|Pele|Órgãos associados)$/.test(p.grupo)) return t;
  return p.grupo;
}
function renderAddList(){
  renderList("addList", id => { addPick = id; syncAddList(); const p = PROTOS.find(x => x.id === id); $("addLabel").value = topoOf(p); $("addOk").disabled = false; $("addMsg").textContent = ""; }, $("addBusca").value);
  syncAddList();
}
function syncAddList(){ $("addList").querySelectorAll(".pitem").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === addPick))); }
$("addBusca").addEventListener("input", renderAddList);
$("addMask").onclick = () => {
  if (!cur) return;
  addPick = null; $("addOk").disabled = true; $("addMsg").textContent = ""; $("addBusca").value = ""; $("addLabel").value = "";
  $("addMain").textContent = cur.titulo;
  const nums = frascoNums(), numbered = nums.length > 0, hasText = !!microRealText().trim();
  const next = numbered ? Math.max(...nums) + 1 : hasText ? 2 : 1;
  $("addNum").innerHTML = '<option value="">Sem número</option>' + Array.from({ length: 15 }, (_, i) => `<option value="${i + 1}">${i + 1})</option>`).join("");
  $("addNum").value = String(next);
  $("addFirstWrap").hidden = numbered || !hasText; $("addFirst").checked = true;
  $("addFirstLabel").value = topoOf(cur);
  syncFirst();
  $("addCursor").disabled = !microRange; document.querySelector('input[name="addWhere"][value="fim"]').checked = true;
  renderAddList(); openModal("addModal"); $("addBusca").focus();
};
function syncFirst(){
  const show = !$("addFirstWrap").hidden && $("addFirst").checked && $("addNum").value !== "";
  $("addFirstLabelWrap").hidden = !show;
}
$("addFirst").onchange = syncFirst; $("addNum").onchange = syncFirst;
function frascoHead(n, label){
  const t = (n ? n + ") " : "") + (label || "").trim();
  return t.trim() ? `<p><b>${esc(t.trim())}${/[:.]$/.test(t.trim()) ? "" : ":"}</b></p>` : "";
}
$("addOk").onclick = () => {
  const p = PROTOS.find(x => x.id === addPick); if (!p) return;
  const n = $("addNum").value, label = $("addLabel").value;
  const body = tplToHtml(microTemplate(p)) || "<p><br></p>";
  const html = frascoHead(n, label) + body;
  const ed = $("micro");
  // numera o texto atual como 1) se pedido
  if (!$("addFirstWrap").hidden && $("addFirst").checked && n !== "" && microRealText().trim()){
    const tmp = document.createElement("div"); tmp.innerHTML = frascoHead(1, $("addFirstLabel").value);
    if (tmp.firstChild) ed.prepend(tmp.firstChild);
  }
  const where = document.querySelector('input[name="addWhere"]:checked').value;
  const frag = document.createElement("template"); frag.innerHTML = html;
  const nodes = [...frag.content.childNodes];
  if (where === "cursor" && microRange && ed.contains(microRange.commonAncestorContainer)){
    // entra depois do parágrafo onde está o cursor
    let blk = microRange.endContainer; while (blk && blk.parentNode !== ed) blk = blk.parentNode;
    if (blk && blk !== ed) blk.after(...nodes); else ed.append(...nodes);
  } else {
    // tira parágrafos vazios do fim antes de acrescentar
    while (ed.lastElementChild && !ed.lastElementChild.textContent.trim() && !ed.lastElementChild.querySelector(".gap")) ed.lastElementChild.remove();
    ed.append(...nodes);
  }
  closeModal("addModal");
  microChanged();
  fillStatus(`Microscopia de ${p.titulo} acrescentada${n ? " como frasco " + n + ")" : ""}. O checklist segue o tumor principal.`, "ok");
  const first = nodes.find(x => x.nodeType === 1 && x.querySelector && x.querySelector(".gap:not([data-f])"));
  const g = first && first.querySelector(".gap:not([data-f])");
  if (g){ g.scrollIntoView({ block:"nearest" }); openGap(g); } else if (nodes[0] && nodes[0].scrollIntoView) nodes[0].scrollIntoView({ block:"nearest" });
};
$("addList").addEventListener("dblclick", e => { if (e.target.closest(".pitem") && addPick) $("addOk").click(); });

/* altura da microscopia: guarda o tamanho que a médica ajustou */
(() => {
  const ed = $("micro");
  const h = +(store.get("sin.microH") || 0); if (h > 120) ed.style.height = h + "px";
  let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { const v = Math.round(ed.getBoundingClientRect().height); if (v > 120 && ed.style.height) store.set("sin.microH", v); }, 300); }).observe(ed);
  ed.addEventListener("dblclick", e => { /* duplo clique na alça volta ao tamanho padrão */
    const r = ed.getBoundingClientRect(); if (e.clientX > r.right - 18 && e.clientY > r.bottom - 18){ ed.style.height = ""; store.set("sin.microH", ""); }
  });
})();

/* ================= painel de imuno-histoquímica sugerido ================= */
// marcador: [nome, para que serve, 1ª linha?]
const PAINEIS = [
  { id:"linfoma", nome:"Proliferação linfoide atípica / suspeita de linfoma", fin:"caracterização da proliferação linfoide",
    re:/linfom|linfoide.{0,25}at[ií]pic|at[ií]pic.{0,25}linf|prolifera[cç][aã]o linfoide|infiltrado linfoide (denso|monomórfico|difuso)|células linfoides (grandes|at[ií]picas)/i,
    m:[["CD45 (LCA)","linhagem hematolinfoide",1],["CD20","linfócitos B",1],["PAX5","linfócitos B",0],["CD3","linfócitos T",1],["CD5","T; aberrante em LLC e manto",1],["CD10","centro germinativo",1],["BCL6","centro germinativo",1],["BCL2","folicular × hiperplasia",1],["MUM1","pós-centro germinativo",0],["Ciclina D1","linfoma de manto",1],["SOX11","linfoma de manto",0],["CD23","LLC / células dendríticas",0],["CD21","rede de células dendríticas",0],["CD30","anaplásico / Hodgkin",0],["CD15","Hodgkin",0],["MYC","linfoma de alto grau",0],["TdT","linfoblástico",0],["CD34","precursores",0],["Ki-67","índice proliferativo",1],["EBER (ISH)","vírus Epstein-Barr",0],["Kappa / lambda (ISH)","clonalidade plasmocitária",0]] },
  { id:"hodgkin", nome:"Suspeita de linfoma de Hodgkin", fin:"investigação de linfoma de Hodgkin",
    re:/hodgkin|reed[- ]?sternberg|células de hodgkin/i,
    m:[["CD30","células de Hodgkin/RS",1],["CD15","células de Hodgkin/RS",1],["PAX5 (fraco)","células de Hodgkin/RS",1],["CD20","B (predomínio linfocitário nodular)",1],["CD3","fundo T",1],["CD45","negativo nas células RS",1],["MUM1","",0],["OCT2","",0],["BOB1","",0],["EBER (ISH)","",0],["PD-L1","",0]] },
  { id:"primario", nome:"Carcinoma metastático / sítio primário indeterminado", fin:"investigação do sítio primário",
    re:/s[ií]tio primário|primário (desconhecido|indeterminado|oculto)|metást.{0,40}(carcinoma|adenocarcinoma)|adenocarcinoma metastático/i,
    m:[["CK7","",1],["CK20","",1],["CDX2","intestinal",1],["SATB2","colorretal",0],["TTF-1","pulmão / tireoide",1],["Napsina A","pulmão",0],["GATA3","mama / urotélio",1],["RE","mama / ginecológico",0],["PAX8","ginecológico / renal / tireoide",1],["WT1","seroso / mesotélio",0],["NKX3.1","próstata",0],["PSA","próstata",0],["HepPar-1 / arginase-1","fígado",0],["p40","escamoso",0],["SOX10","afastar melanoma",0]] },
  { id:"indif", cue:1, nome:"Neoplasia maligna pouco diferenciada / indiferenciada (triagem)", fin:"definição da linhagem da neoplasia",
    re:/pouco diferenciad|indiferenciad|neoplasia maligna (de padrão )?(sólido|epitelioide)|linhagem (indefinida|indeterminada)/i,
    m:[["AE1/AE3 (pancitoqueratina)","epitelial",1],["CD45 (LCA)","hematolinfoide",1],["SOX10","melanocítico",1],["S100","melanocítico / neural",1],["Desmina","muscular",0],["CD34","vascular / estromal",0],["Sinaptofisina","neuroendócrino",0],["SALL4","células germinativas",0],["INI1 (SMARCB1)","perda em tumores rabdoides",0],["Ki-67","",0]] },
  { id:"fuso", cue:1, nome:"Neoplasia de células fusiformes", fin:"caracterização da neoplasia de células fusiformes",
    re:/células fusiformes|fusocelular|sarcomatoide|mesenquimal/i,
    m:[["AE1/AE3","carcinoma sarcomatoide",1],["S100","bainha neural / melanoma",1],["SOX10","melanoma / bainha neural",1],["Desmina","músculo liso / esquelético",1],["AML (actina de músculo liso)","músculo liso / miofibroblasto",1],["h-caldesmon","músculo liso",0],["CD34","TFS, DFSP",1],["STAT6","tumor fibroso solitário",0],["CD117 (KIT)","GIST",1],["DOG1","GIST",1],["β-catenina (nuclear)","fibromatose",0],["MDM2 / CDK4","lipossarcoma",0],["ALK","tumor miofibroblástico inflamatório",0],["Ki-67","",0]] },
  { id:"redondas", nome:"Neoplasia de pequenas células redondas azuis", fin:"investigação de neoplasia de pequenas células redondas",
    re:/pequenas células redondas|células redondas azuis|small round/i,
    m:[["CD99","Ewing (membrana)",1],["NKX2.2","Ewing",1],["FLI1","Ewing",0],["Desmina","rabdomiossarcoma",1],["Miogenina","rabdomiossarcoma",1],["MyoD1","rabdomiossarcoma",0],["WT1","tumor desmoplásico",0],["Sinaptofisina","neuroendócrino / neuroblastoma",1],["Cromogranina A","neuroendócrino",0],["PHOX2B","neuroblastoma",0],["TdT","linfoblástico",1],["CD45","hematolinfoide",1],["AE1/AE3","carcinoma",1]] },
  { id:"ne", cue:1, nome:"Neoplasia neuroendócrina", fin:"confirmação da diferenciação neuroendócrina e graduação",
    re:/neuroend[oó]crin|carcin[oó]ide|sal e pimenta|rosetas/i,
    m:[["Sinaptofisina","",1],["Cromogranina A","",1],["INSM1","",1],["Ki-67","graduação",1],["AE1/AE3","",0],["SSTR2","",0],["TTF-1","pulmão",0],["CDX2","intestinal",0],["ISL1","pâncreas",0],["p53 / Rb","NEC × NET G3",0]] },
  { id:"melano", cue:1, nome:"Lesão melanocítica", fin:"caracterização da lesão melanocítica",
    re:/melan[oó]|nevo|melanocít/i,
    m:[["SOX10","",1],["S100","",0],["Melan-A","",1],["HMB-45","padrão de maturação",1],["PRAME","melanoma × nevo",1],["Ki-67","",1],["p16","",0],["BRAF V600E (VE1)","",0]] },
  { id:"mama", cue:1, nome:"Mama: biomarcadores do carcinoma", fin:"avaliação dos biomarcadores do carcinoma mamário",
    re:/carcinoma (invasivo|ductal|lobular|mamário)|mama/i, grupo:/^Mama$/,
    m:[["RE","receptor de estrógeno",1],["RP","receptor de progesterona",1],["HER2","",1],["Ki-67","",1],["E-caderina","ductal × lobular",0],["GATA3","",0]] },
  { id:"mioepi", cue:1, nome:"Mama: invasão × lesão in situ / esclerosante (mioepitélio)", fin:"avaliação da camada mioepitelial",
    re:/cicatriz radial|esclerosante|adenose|papilífer|papiloma|microinvas/i,
    m:[["p63","mioepitélio",1],["Calponina","mioepitélio",1],["SMMHC","mioepitélio",0],["CK5/6","hiperplasia usual × atípica",1],["E-caderina","lobular",0],["RE","",0]] },
  { id:"prostata", cue:1, nome:"Próstata: foco atípico (ASAP)", fin:"avaliação de foco glandular atípico",
    re:/asap|foco (glandular )?at[ií]pico|proliferação microacinar|pequenas glândulas at[ií]picas/i, grupo:/^Próstata$/,
    m:[["p63","células basais",1],["CK 34βE12","células basais",1],["AMACR (P504S)","",1],["ERG","",0],["NKX3.1","origem prostática",0],["PSA","origem prostática",0]] },
  { id:"pulmao", cue:1, nome:"Pulmão: adenocarcinoma × escamoso", fin:"classificação do carcinoma de pulmão",
    re:/pulm[aã]o|pulmonar|brônqu/i,
    m:[["TTF-1","",1],["Napsina A","",0],["p40","escamoso",1],["CK5/6","",0],["Sinaptofisina","",0],["PD-L1 (22C3)","preditivo",0],["ALK (D5F3)","preditivo",0],["ROS1","preditivo",0]] },
  { id:"gist", cue:1, nome:"GIST", fin:"confirmação de GIST", re:/\bgist\b|estromal gastrointestinal/i,
    m:[["CD117 (KIT)","",1],["DOG1","",1],["CD34","",0],["SDHB","GIST deficiente em SDH",0],["Desmina","",0],["S100","",0],["Ki-67","",0]] },
  { id:"germ", nome:"Tumor de células germinativas", fin:"classificação do tumor de células germinativas",
    re:/germinativ|seminoma|disgerminoma|saco vitelino|coriocarcinoma/i,
    m:[["SALL4","",1],["OCT3/4","seminoma / embrionário",1],["CD117","seminoma",1],["D2-40","seminoma",0],["CD30","carcinoma embrionário",1],["AFP","saco vitelino",1],["Glipican-3","saco vitelino",0],["β-hCG","coriocarcinoma",0]] },
  { id:"meso", nome:"Mesotelioma × adenocarcinoma", fin:"diferenciação entre mesotelioma e adenocarcinoma",
    re:/mesotel|pleura|serosa at[ií]pica/i,
    m:[["Calretinina","",1],["WT1","",1],["D2-40","",1],["CK5/6","",1],["BAP1 (perda)","mesotelioma",1],["MTAP (perda)","mesotelioma",0],["Claudina-4","adenocarcinoma",1],["MOC-31","",0],["Ber-EP4","",0],["TTF-1","",0]] },
  { id:"gineco", cue:1, nome:"Ginecológico: seroso / endometrial", fin:"classificação do carcinoma ginecológico",
    re:/seroso|endometri|ovário|tuba/i, grupo:/^Ginecológico$/,
    m:[["PAX8","",1],["WT1","",1],["p53","",1],["p16","",1],["RE","",1],["RP","",0],["MLH1","MMR",1],["PMS2","MMR",1],["MSH2","MMR",1],["MSH6","MMR",1],["Napsina A","células claras",0],["HNF-1β","células claras",0]] },
  { id:"crc", cue:1, nome:"Colorretal / trato gastrointestinal", fin:"avaliação complementar do adenocarcinoma gastrointestinal",
    re:/c[oó]lon|colorretal|reto\b|gástric|estômago/i, grupo:/^Gastrointestinal$/,
    m:[["MLH1","MMR",1],["PMS2","MMR",1],["MSH2","MMR",1],["MSH6","MMR",1],["CDX2","",0],["SATB2","",0],["CK7","",0],["CK20","",0],["HER2","estômago / JEG",0],["Claudina 18.2","estômago",0],["PD-L1 (CPS)","",0]] },
  { id:"colo", cue:1, nome:"Colo uterino: lesão escamosa / glandular", fin:"avaliação da associação com HPV e do grau da lesão",
    re:/nic|hsil|lsil|intraepitelial|colo uterino|cérvi/i,
    m:[["p16","associação com HPV",1],["Ki-67","",1],["p53","",0],["PAX8","",0]] },
  { id:"figado", cue:1, nome:"Nódulo hepático", fin:"caracterização da lesão hepatocelular",
    re:/hepatocel|hepatócit|fígado|hepátic/i,
    m:[["HepPar-1","",1],["Arginase-1","",1],["Glipican-3","",1],["Glutamina sintetase","",1],["CK7","",0],["CK19","",0],["CD34","capilarização sinusoidal",0]] },
  { id:"rim", cue:1, nome:"Neoplasia renal", fin:"classificação da neoplasia renal",
    re:/renal|rim\b/i, grupo:/^Urológico$/,
    m:[["PAX8","",1],["CA-IX","",1],["CD10","",1],["CK7","",1],["AMACR","papilífero",0],["CD117","cromófobo / oncocitoma",0],["FH","",0],["SDHB","",0],["TFE3","",0]] },
  { id:"uro", cue:1, nome:"Urotelial", fin:"confirmação da origem urotelial",
    re:/urotel|bexiga|vesical/i,
    m:[["GATA3","",1],["p63","",1],["CK7","",1],["CK20","",1],["Uroplaquina II","",0],["p53","CIS",0],["CD44","CIS × reativo",0]] },
  { id:"tireoide", cue:1, nome:"Tireoide", fin:"caracterização da neoplasia tireoidiana",
    re:/tireo|folicular|papilífero da tireoide|medular/i, grupo:/^Endócrino$/,
    m:[["TTF-1","",1],["Tireoglobulina","",1],["PAX8","",0],["Calcitonina","medular",1],["CEA","medular",0],["BRAF V600E (VE1)","",0]] }
];
const PAINEL_BY = Object.fromEntries(PAINEIS.map(p => [p.id, p]));
function imunoState(){ if (!notaEdit._imuno || typeof notaEdit._imuno !== "object") notaEdit._imuno = { painel:"", sel:[], extra:[], on:false, texto:"", auto:"" }; return notaEdit._imuno; }
function imunoPainel(st){ return st.painel === "claude" && st.claude ? st.claude : PAINEL_BY[st.painel] || null; }
function imunoMarkers(st){ const p = imunoPainel(st); return [...(p ? p.m : []), ...st.extra.filter(x => !(p && p.m.some(m => m[0] === x))).map(x => [x, "", 0])]; }
function imunoDefaultText(st){
  const p = imunoPainel(st); if (!st.sel.length) return "";
  return `Sugere-se estudo imuno-histoquímico complementar${p ? " para " + p.fin : ""}, com os marcadores: ${joinList(st.sel)}.`;
}
function imunoContext(){ return [microRealText(), $("nota").value, typeof fieldsText === "function" ? fieldsText() : ""].join(" \n"); }
function detectPainel(){
  const t = imunoContext();
  // painéis de suspeita (linfoma, primário oculto…) valem direto; os demais só quando o texto indica dúvida diagnóstica
  const cue = /suspeit|a esclarecer|indetermin|sugestiv|favorec|afastar|diferencia[lç]|investiga|imuno-?histoq|não classific|at[ií]pic/i.test(t);
  for (const p of PAINEIS) if (!p.cue && p.re.test(t)) return p.id;
  if (cue) for (const p of PAINEIS) if (p.cue && p.re.test(microRealText() + " " + $("nota").value)) return p.id;
  return "";
}
function renderImuno(){
  if (!cur) return;
  const st = imunoState(), box = $("imunoBox");
  const sel = $("imunoPainel");
  sel.innerHTML = `<option value="">— escolher a suspeita —</option>` + (st.claude ? `<option value="claude">Sugestão do Claude: ${esc(st.claude.nome)}</option>` : "") + PAINEIS.map(p => `<option value="${p.id}">${esc(p.nome)}</option>`).join("");
  sel.value = st.painel || "";
  const p = imunoPainel(st), grid = $("imunoGrid"); grid.innerHTML = "";
  for (const [n, why, first] of imunoMarkers(st)){
    const l = document.createElement("label"); if (first) l.className = "first";
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = st.sel.includes(n);
    c.onchange = () => { if (c.checked){ if (!st.sel.includes(n)) st.sel.push(n); } else st.sel = st.sel.filter(x => x !== n); if (!st.textoEd) st.texto = ""; if (st.sel.length && !st.touchedOn) st.on = true; syncImunoText(); renderIhqTable(); saveDraft(); };
    const s = document.createElement("span"); s.innerHTML = esc(n) + (why ? `<small>${esc(why)}</small>` : "");
    l.append(c, s); grid.append(l);
  }
  $("imunoHint").textContent = p ? (st.auto === st.painel && st.painel ? "Sugerido pela microscopia. " : "") + "Os marcados como 1ª linha formam o painel inicial; marque os que for pedir." : "Escolha a suspeita clínica/diagnóstica, ou peça uma sugestão ao Claude.";
  box.classList.toggle("sugerido", !!(st.auto && st.auto === st.painel && !st.sel.length));
  $("imunoMeta").textContent = st.sel.length ? `${st.sel.length} marcador(es)${st.on ? " · no laudo" : ""}` : p ? "painel sugerido" : "";
  $("imunoOn").checked = !!st.on;
  const ihq = isIhq();
  $("imunoTextoWrap").hidden = ihq; $("imunoOnWrap").hidden = ihq;
  document.querySelector("#imunoBox > summary .label").textContent = ihq ? "Anticorpos do estudo (tabela do laudo)" : "Painel de imuno-histoquímica";
  if (ihq && !box.open) box.open = true;
  const body = document.querySelector(".micro-body");
  if (ihq && box.nextElementSibling !== $("micro")) $("micro").before(box);
  if (!ihq && box.parentElement === body) $("casoConsenso").parentElement.after(box);
  body.classList.toggle("ihq-mode", ihq);
  syncImunoText(); renderIhqTable();
}
function syncImunoText(){
  const st = imunoState();
  if (!st.textoEd) st.texto = imunoDefaultText(st);
  if (document.activeElement !== $("imunoTexto")) $("imunoTexto").value = st.texto;
  $("imunoMeta").textContent = st.sel.length ? `${st.sel.length} marcador(es)${st.on ? " · no laudo" : ""}` : imunoPainel(st) ? "painel sugerido" : "";
}
function autoImuno(){
  if (!cur) return;
  const st = imunoState(); if (st.sel.length || st.manual) return;
  const id = detectPainel();
  if (id && id !== st.painel){ st.painel = id; st.auto = id; renderImuno(); if (!$("imunoBox").open) $("imunoBox").classList.add("sugerido"); }
}
function applyPainelFirst(st){ st.sel = imunoMarkers(st).filter(m => m[2]).map(m => m[0]); st.textoEd = false; }
$("imunoPainel").onchange = () => { const st = imunoState(); st.painel = $("imunoPainel").value; st.manual = true; st.sel = []; applyPainelFirst(st); if (st.sel.length && !st.touchedOn) st.on = true; renderImuno(); saveDraft(); };
$("imunoOn").onchange = () => { const st = imunoState(); st.on = $("imunoOn").checked; st.touchedOn = true; syncImunoText(); saveDraft(); };
$("imunoTexto").oninput = () => { const st = imunoState(); st.texto = $("imunoTexto").value; st.textoEd = true; saveDraft(); };
$("imunoLimpar").onclick = () => { const st = imunoState(); st.sel = []; st.textoEd = false; renderImuno(); saveDraft(); };
$("imunoAdd").onkeydown = e => {
  if (e.key !== "Enter") return; e.preventDefault();
  const v = $("imunoAdd").value.trim(); if (!v) return;
  const st = imunoState(); if (!st.extra.includes(v)) st.extra.push(v); if (!st.sel.includes(v)) st.sel.push(v);
  if (!st.touchedOn) st.on = true; $("imunoAdd").value = ""; if (!st.textoEd) st.texto = ""; renderImuno(); saveDraft();
};
$("imunoBox").addEventListener("toggle", () => { if ($("imunoBox").open){ const st = imunoState(); if (st.painel && !st.sel.length){ applyPainelFirst(st); if (!st.touchedOn) st.on = true; renderImuno(); saveDraft(); } $("imunoBox").classList.remove("sugerido"); } });
$("imunoClaude").onclick = async () => {
  if (!sample){ $("imunoHint").textContent = "O Claude não está disponível com a ponte local desligada (abra a ponte local)."; return; }
  const b = $("imunoClaude"); b.disabled = true; $("imunoHint").textContent = "O Claude está lendo a microscopia…";
  const prompt = `Você ajuda uma médica patologista brasileira. Com base na microscopia e na suspeita abaixo, sugira o PAINEL INICIAL de imuno-histoquímica mais custo-efetivo (OMS atual), em português.

MÁSCARA: ${cur ? cur.grupo + " · " + cur.titulo : "livre"}
MICROSCOPIA / ACHADOS:
"""${microRealText().slice(0, 4000)}"""
${$("nota").value.trim() ? "NOTA: " + $("nota").value.trim() : ""}

Dê de 4 a 12 marcadores: os de primeira linha (primeira=true) e alguns de segunda linha para os diferenciais. "motivo" em até 6 palavras.
Responda só com JSON: {"suspeita":"nome curto da suspeita","finalidade":"para quê (ex.: caracterização da proliferação linfoide)","marcadores":[{"nome":"CD20","motivo":"linfócitos B","primeira":true}]}`;
  try{
    const out = await sample.json(prompt, { modelTier:"quick", cache:false });
    const ms = (Array.isArray(out.marcadores) ? out.marcadores : []).filter(x => x && x.nome).slice(0, 16);
    if (!ms.length) throw { code:"empty_completion" };
    const st = imunoState();
    st.claude = { id:"claude", nome: String(out.suspeita || "painel sugerido"), fin: String(out.finalidade || "complementação diagnóstica"), m: ms.map(x => [String(x.nome), String(x.motivo || ""), x.primeira ? 1 : 0]) };
    st.painel = "claude"; st.manual = true; applyPainelFirst(st); if (!st.touchedOn) st.on = true;
    $("imunoBox").open = true; renderImuno(); saveDraft();
  }catch(e){ $("imunoHint").textContent = errMsg(e); }
  finally{ b.disabled = false; }
};
function imunoNota(){ if (isIhq()) return ""; const st = notaEdit && notaEdit._imuno; return st && st.on && st.sel && st.sel.length ? (st.texto || imunoDefaultText(st)) : ""; }
/* ================= dados do caso (informações clínicas, material, consenso) ================= */
function syncCaseInfo(){
  $("casoConsenso").checked = !!caseInfo.consenso;
}
function materialHint(){
  if (!cur) return "Ex.: Biópsia de linfonodo axilar esquerdo";
  if (cur.material) return "Ex.: " + cur.material;
  const proc = vals["Procedimento"]; const topo = cur.topo || cur.grupo;
  return "Ex.: " + (proc && typeof proc === "string" && !/outro/i.test(proc) ? proc.replace(/\s*\(.*\)$/, "") + " (" + topo.toLowerCase() + ")" : topo);
}
$("casoConsenso").onchange = () => { caseInfo.consenso = $("casoConsenso").checked; saveDraft(); };

/* ================= referências (ABNT) ================= */
const WHO_REFS = {
  dig:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Digestive system tumours. 6th ed. v. 1. Lyon: IARC, 2026.",
  mama: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Breast tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int.",
  gin:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Female genital tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int.",
  uro:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Urinary and male genital tumours. 5th ed. v. 8. Lyon: IARC, 2022.",
  pele: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Skin tumours. 5th ed. v. 12. Lyon: IARC, 2023. Disponível em: https://tumourclassification.iarc.who.int.",
  endo: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Endocrine and neuroendocrine tumours. 5th ed. v. 10. Lyon: IARC, 2022.",
  hem:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Haematolymphoid tumours. 5th ed. v. 11. Lyon: IARC, 2024.",
  pm:   "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Soft tissue and bone tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int."
};
const AJCC8 = "AMIN, M. B. et al. (ed.). AJCC cancer staging manual. 8th ed. New York: Springer, 2017.";
const AJCC9_APP = "AMERICAN JOINT COMMITTEE ON CANCER. AJCC cancer staging system: appendix. Version 9. Chicago: American College of Surgeons, 2023.";
function whoKey(p){
  if (p.who) return p.who;
  const t = fold(p.id + " " + p.titulo + " " + (p.topo || ""));
  if (/apendic|colecist|vesicul|figado|hepat|colon|estomag|esofag|pancrea|gist|intest|gastr|barrett|net-gi/.test(t)) return "dig";
  if (/leiomio|hsil|colo|endometri|ovario|anexo|utero|tuba/.test(t)) return "gin";
  if (/linfom|linfono/.test(t)) return "hem";
  if (/lipoma|partes moles/.test(t)) return "pm";
  return { "Gastrointestinal":"dig", "Mama":"mama", "Ginecológico":"gin", "Próstata":"uro", "Urológico":"uro", "Pele":"pele", "Endócrino":"endo", "Partes moles":"pm" }[p.grupo] || "";
}
function capRef(cap){
  if (!cap || /^sem protocolo/i.test(cap)) return "";
  const code = (cap.match(/^([A-Za-z_.]+[A-Za-z])/) || [])[1] || "";
  const ver = (cap.match(/(\d+\.\d+\.\d+\.\d+)/) || [])[1] || "";
  const yr = (cap.match(/\/(\d{4})\)/) || [])[1] || "";
  if (!code || !ver) return "";
  return `COLLEGE OF AMERICAN PATHOLOGISTS. Cancer protocol templates: ${code.replace(/[_.]/g, " ")}. Version ${ver}. Northfield: CAP${yr ? ", " + yr : ""}.`;
}
function refsFor(p){
  if (!p) return [];
  const out = [];
  const own = p.refs || [];
  {
    const k = whoKey(p); if (k && WHO_REFS[k]) out.push(WHO_REFS[k]);
    const c = capRef(p.cap); if (c) out.push(c);
    if (allFields(p).some(f => f.label === "pT")) out.push(/9/.test(p.ajcc || "") ? AJCC9_APP : AJCC8);
  }
  out.push(...own);
  const st = notaEdit && notaEdit._imuno;
  if (isIhq() && st && /linfoma|hodgkin/.test(st.painel || "") || /ICC/.test(String(vals["Classificação de referência"] || ""))){
    out.push(WHO_REFS.hem, "CAMPO, E. et al. The International Consensus Classification of mature lymphoid neoplasms: a report from the Clinical Advisory Committee. Blood, v. 140, n. 11, p. 1229–1253, 2022.");
  }
  const hf = allFields(p).find(f => /Hans/.test(f.label) && isFilled(f));
  if ((hf && !/^Não aplicável/i.test(vals[hf.label])) || hansResult()) out.push("HANS, C. P. et al. Confirmation of the molecular classification of diffuse large B-cell lymphoma by immunohistochemistry using a tissue microarray. Blood, v. 103, n. 1, p. 275–282, 2004.");
  return [...new Set(out)].sort((a, b) => a.localeCompare(b, "pt"));
}

/* ================= laudo de imuno-histoquímica em tabela ================= */
const CLONES_DEF = { "CD3":"Policlonal", "CD20":"L26", "CD5":"4C7", "CD10":"DAK-CD10", "BCL2":"124", "BCL6":"PG-B6p", "CD23":"DAK-CD23", "LEF1":"ZR336", "Ciclina D1":"EP12", "SOX11":"SOX11-C1", "Ki-67":"MIB-1" };
const clonesOf = n => Object.assign({}, CLONES_DEF, cfg.clones || {})[n] || "";
const RESULTADOS = ["Positivo", "Negativo", "Positivo focal", "Positivo fraco", "Positivo em células não neoplásicas", "Perda de expressão", "Expressão preservada", "Inconclusivo"];
const isIhq = () => !!(cur && cur.tabela === "ihq");
function ihqRows(){ const st = imunoState(); st.res = st.res || {}; return (st.sel || []).map(n => ({ n, clone: (st.res[n] || {}).clone ?? clonesOf(n), r: (st.res[n] || {}).r || "", obs: (st.res[n] || {}).obs || "" })); }
function ihqTableHtml(){
  if (!isIhq()) return [];
  const rows = ihqRows(); if (!rows.length) return [];
  const cs = `border:1px solid #9aa3ad;padding:3px 8px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
  const head = ["Anticorpo", "Clone", "Resultado", "Observação"].map(h => `<td style="${cs};font-weight:bold;background:#eef1f4">${h}</td>`).join("");
  const body = rows.map(r => `<tr><td style="${cs}">${esc(r.n.replace(/\s*\(.*\)$/, ""))}</td><td style="${cs}">${esc(r.clone)}</td><td style="${cs}">${/^positiv/i.test(r.r) ? "<b>" + esc(r.r) + "</b>" : esc(r.r || "____")}</td><td style="${cs}">${esc(r.obs)}</td></tr>`).join("");
  return [`<table style="border-collapse:collapse;width:100%"><tr>${head}</tr>${body}</table>`];
}
function renderIhqTable(){
  const host = $("ihqHost"); if (!host) return;
  if (!isIhq()){ host.hidden = true; return; }
  host.hidden = false;
  const st = imunoState(); st.res = st.res || {};
  const rows = ihqRows();
  if (!rows.length){ host.innerHTML = '<p class="hint">Marque os anticorpos no painel acima: cada um vira uma linha da tabela do laudo.</p>'; return; }
  host.innerHTML = `<table class="ihq-tab"><tr><th>Anticorpo</th><th>Clone</th><th>Resultado</th><th>Observação</th></tr></table><p class="ihq-hans" id="ihqHans"></p>`;
  const t = host.querySelector("table");
  for (const r of rows){
    const tr = document.createElement("tr");
    const set = (k, v) => { st.res[r.n] = Object.assign({}, st.res[r.n], { [k]: v }); saveDraft(); hansShow(); };
    const c0 = document.createElement("td"); c0.textContent = r.n;
    const c1 = document.createElement("td"); const i1 = document.createElement("input"); i1.className = "field"; i1.value = r.clone; i1.placeholder = "clone";
    i1.onchange = () => { set("clone", i1.value.trim()); cfg.clones = Object.assign({}, cfg.clones, { [r.n]: i1.value.trim() }); saveCfg(); };
    c1.append(i1);
    const c2 = document.createElement("td"); const s2 = document.createElement("select"); s2.className = "field";
    s2.innerHTML = `<option value="">—</option>` + RESULTADOS.map(x => `<option>${x}</option>`).join(""); s2.value = r.r; s2.onchange = () => set("r", s2.value); c2.append(s2);
    const c3 = document.createElement("td"); const i3 = document.createElement("input"); i3.className = "field"; i3.value = r.obs; i3.placeholder = /ki-?67/i.test(r.n) ? "ex.: 80%" : "";
    i3.oninput = () => set("obs", i3.value); c3.append(i3);
    tr.append(c0, c1, c2, c3); t.append(tr);
  }
  hansShow();
}
function ihqRes(re){ const st = imunoState(); const k = (st.sel || []).find(n => re.test(n)); const r = k && st.res && st.res[k] && st.res[k].r; return r ? /^positiv/i.test(r) ? "+" : /^negativ/i.test(r) ? "-" : "" : ""; }
function hansResult(){
  if (!isIhq()) return "";
  const cd10 = ihqRes(/^CD10\b/), bcl6 = ihqRes(/^BCL6\b/), mum1 = ihqRes(/^MUM1\b/);
  if (cd10 === "+") return "grupo células B do centro germinativo (GCB)";
  if (cd10 === "-" && bcl6 === "-") return "NÃO grupo células B do centro germinativo (NÃO GCB)";
  if (cd10 === "-" && bcl6 === "+" && mum1 === "+") return "NÃO grupo células B do centro germinativo (NÃO GCB)";
  if (cd10 === "-" && bcl6 === "+" && mum1 === "-") return "grupo células B do centro germinativo (GCB)";
  return "";
}
function hansShow(){
  const el = $("ihqHans"); if (!el) return;
  const h = hansResult();
  el.innerHTML = h ? `Algoritmo de Hans (CD10, BCL6, MUM1): <b>${esc(h)}</b>` : "";
  const f = cur && allFields(cur).find(x => /Hans/.test(x.label));
  if (f && h){ const o = f.opts.find(x => fold(x).startsWith(fold(h).slice(0, 12))) || null; if (o && vals[f.label] !== o && src[f.label] !== "manual"){ vals[f.label] = o; src[f.label] = "calc"; renderForm(); } }
}

/* ================= Banff (fígado transplantado) ================= */
CALC.banff = function(s){
  const g = re => { const v = V(re); const m = v && String(v).match(/^(\d)/); return m ? +m[1] : null; };
  const a = g(/^Inflamação portal/), b = g(/^Dano e inflamação dos ductos/), c = g(/^Inflamação do endotélio/);
  if (a == null || b == null || c == null) return;
  const tot = a + b + c;
  const f = F(/^Escore total/); if (f && vals[f.label] !== String(tot)) s.push({ label:f.label, value:String(tot), why:"soma do RAI", text:true });
  sug(s, /^Grau global/, tot <= 2 ? "Indeterminado" : tot <= 4 ? "Leve" : tot <= 6 ? "Moderado" : "Grave", `RAI ${tot}`);
};


/* ================= busca de máscaras por relevância ================= */
const SINONIMOS = { rim:"renal nefrectomia", renal:"rim", mama:"mamaria breast", figado:"hepatico hepatocelular transplantado", intestino:"colon reto colorretal delgado", colon:"colorretal intestino", reto:"colorretal", utero:"endometrio miometrio leiomioma colo histerectomia", colo:"cervix hsil", pele:"cutaneo nevo melanoma basocelular espinocelular", linfonodo:"linfonodos linfoma", tireoide:"tiroide", prostata:"rtu gleason", bexiga:"urotelial vesical", estomago:"gastrico gastrite", esofago:"barrett", vesicula:"colecistite biliar", apendice:"apendicite", ovario:"anexo anexial", imuno:"imuno-histoquimica ihq painel", citologia:"paaf puncao colpocitologia papanicolaou", papanicolaou:"colpocitologia citologia" };
function maskScore(p, q){
  const toks = fold(q).split(/[^a-z0-9]+/).filter(Boolean); if (!toks.length) return 1;
  const title = fold(p.titulo), topo = fold((p.topo || "") + " " + p.grupo + " " + p.id.replace(/-/g, " ")), body = fold(p.texto.slice(0, 5000));
  const words = s => s.split(/[^a-z0-9]+/).filter(Boolean);
  const tw = words(title), ow = words(topo);
  let total = 0;
  for (const t of toks){
    let sc = 0;
    if (tw[0] === t) sc = 120;
    else if (tw.includes(t)) sc = 100;
    else if (tw.some(w => w.startsWith(t))) sc = 70;
    else if (ow.includes(t)) sc = 60;
    else if (ow.some(w => w.startsWith(t))) sc = 45;
    else if ((SINONIMOS[t] || "").split(" ").some(sy => sy && (tw.some(w => w.startsWith(sy)) || ow.includes(sy)))) sc = 40;
    else if (title.includes(t)) sc = 20;
    else if (new RegExp("\\b" + t).test(body)) sc = 6;
    else if (body.includes(t)) sc = 1;
    if (!sc) return 0;                      // todas as palavras precisam aparecer em algum lugar
    total += sc;
  }
  return total;
}

/* ================= início ================= */
try{ custom = JSON.parse(store.get("sin.custom") || "{}") || {}; }catch(e){ custom = {}; }
try{ rules = JSON.parse(store.get("sin.rules") || "[]") || []; }catch(e){ rules = []; }
try{ examples = JSON.parse(store.get("sin.exemplos") || "{}") || {}; }catch(e){ examples = {}; }
rebuildProtos(); applyFormat(); initToolbar(); initMBar(); renderRules(); resetReview();
$("autoFill").checked = !!cfg.autoFill;
const startId = cfg.startMask && PROTOS.find(p => p.id === cfg.startMask) ? cfg.startMask : null;
if (startId && !store.get("sin.draft")) selectProto(startId);
else if (!loadDraft()){
  const firstId = store.get("sin.pid") && PROTOS.find(p => p.id === store.get("sin.pid")) ? store.get("sin.pid") : "mama-inv-res";
  selectProto(firstId, !!store.get("sin.draft"));
  if (!store.get("sin.draft")){
    vals = { "Procedimento":"Setorectomia / quadrantectomia", "Lateralidade":"Esquerda", "Tipo histológico":"Carcinoma invasivo de tipo não especial (ductal)", "Formação tubular (Nottingham)":"Escore 3 (<10%)", "Pleomorfismo nuclear (Nottingham)":"Escore 2", "Contagem mitótica (Nottingham)":"Escore 1", "Grau histológico (Nottingham)":"Grau 2 (escore 6–7)", "Tamanho do maior foco invasivo":"23", "Focalidade":"Foco único de carcinoma invasivo", "Carcinoma ductal in situ (CDIS)":"Presente, sem componente intraductal extenso", "Grau nuclear do CDIS":"Alto (grau 3)", "Invasão angiolinfática":"Não identificada", "Resposta ao tratamento neoadjuvante":"Sem tratamento prévio", "Margens para carcinoma invasivo":"Livres", "Distância do carcinoma invasivo à margem mais próxima":"4", "Margem mais próxima (invasivo)":"Posterior (profunda)", "Linfonodos sentinela examinados":"3", "Total de linfonodos examinados":"3", "Linfonodos com macrometástase (>2 mm)":"0", "pT":"pT2", "pN":"pN0", "Sufixo linfonodal":"(sn) somente linfonodo sentinela" };
    for (const k in vals) src[k] = "manual";
    setMicro(microTemplate(cur));
    const ex = ["células dispostas em túbulos, cordões e ninhos sólidos","moderada","carcinoma invasivo de tipo não especial","3","2","1","2","23 mm","unifocal","associado, de grau nuclear alto",", sem componente intraductal extenso","não identificada","não identificadas","livres de neoplasia","posterior","4 mm","3","todos livres de metástase"];
    [...$("micro").querySelectorAll(".gap")].forEach((g, i) => { if (ex[i] != null){ g.dataset.v = ex[i]; g.dataset.f = "1"; g.className = "gap filled"; g.textContent = ex[i]; } });
    gapCount();
    renderForm(); montar(); lastGenerated = htmlToMarkup($("laudo")); setStatus("Caso de exemplo carregado. Clique em + Novo caso para começar um real.");
  }
}
function disableClaude(){ sample = null; busy(false); $("claudeState").textContent = "Claude: ponte local desligada"; }
busy(false);
(async () => {
  try{ sample = window.claude ? await window.claude.use("sample") : null; }catch(e){ sample = null; }
  if (sample){ $("claudeState").innerHTML = "Claude: <b>conectado</b> (ponte local)"; busy(false); }
  else disableClaude();
})();
(async () => {
  try{ db = window.claude ? await window.claude.use("db") : null; }catch(e){ db = null; }
  if (!db){ $("dbState").textContent = "Dados: só neste navegador"; return; }
  $("dbState").innerHTML = "Dados: <b>salvos na página</b>";
  db.collection("protocolos").onSnapshot(snap => {
    const m = {}; for (const d of snap.docs){ const v = d.data(); m[d.id] = { texto: v.texto || "", excluido: !!v.excluido, anterior: v.anterior || "" }; }
    custom = m; store.set("sin.custom", JSON.stringify(custom));
    const keep = cur && cur.id; rebuildProtos();
    if (keep && PROTOS.find(p => p.id === keep)){ const p = PROTOS.find(x => x.id === keep); if (p.texto !== cur.texto) selectProto(keep, true); else { cur = p; renderList("plist", selectProto, $("busca").value); } }
    else renderList("plist", selectProto, $("busca").value);
  }, () => {});
  db.collection("exemplos").onSnapshot(snap => { const m = {}; for (const d of snap.docs){ const v = d.data(); if (Array.isArray(v.laudos)) m[d.id] = v.laudos.map(String); } examples = m; store.set("sin.exemplos", JSON.stringify(m)); }, () => {});
  db.collection("regras").orderBy("criadoEm").onSnapshot(snap => { rules = snap.docs.map(d => ({ id:d.id, ...d.data() })); renderRules(); }, () => {});
  db.collection("casos").orderBy("atualizadoEm", "desc").limit(200).onSnapshot(snap => { hist = snap.docs.map(d => ({ id:d.id, ...d.data() })); if (!$("histModal").hidden) renderHist(); }, () => {});
  db.doc("config/modelo").get().then(d => { if (d.exists){ Object.assign(cfg, d.data()); migrateTpl(); store.set("sin.cfg", JSON.stringify(cfg)); applyFormat(); initToolbar(); } }).catch(() => {});
})();
syncVerLaudo();

/* ================= abas por caso (fase 2a) ================= */
// Cada aba guarda o "rascunho" do caso (o mesmo JSON do saveDraft: máscara, lacunas, checklist, notas, dados do caso, folha).
// O estado das abas fica no localStorage (leitura imediata no recarregar) e espelhado no db (IndexedDB) em abas/estado.
// Fechar a aba grava o caso no histórico (coleção "casos") e a tira da barra.
const ABAS_KEY = "sin.abas";
let abas = [], abaAtiva = null, abasBusy = false, abasT = null;
const abaNovaId = () => "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const abaAtual = () => abas.find(a => a.id === abaAtiva);
const tituloAba = () => cur ? cur.titulo : "Novo caso";

function abasGravar(){
  const t = abaAtual(); if (!t) return;
  t.snap = store.get("sin.draft") || t.snap || ""; t.cid = caseId || null; t.cc = caseCreated || null; t.titulo = tituloAba();
  const estado = JSON.stringify({ abas, ativa: abaAtiva });
  store.set(ABAS_KEY, estado);
  if (db) { try{ const r = db.doc("abas/estado").set({ estado, atualizadoEm: nowIso() }); if (r && r.catch) r.catch(() => {}); }catch(e){} }
  abasRender();
}
function abasAgendar(){ if (abasBusy) return; clearTimeout(abasT); abasT = setTimeout(abasGravar, 300); }
// qualquer gravação do rascunho atualiza a aba ativa
const _saveDraftBase = saveDraft;
saveDraft = function(){ _saveDraftBase(); abasAgendar(); };
addEventListener("pagehide", () => { clearTimeout(abasT); _saveDraftBase(); abasGravar(); });

function abasRender(){
  const host = $("abas"); if (!host) return;
  host.innerHTML = "";
  abas.forEach((a, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "aba"; b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", String(a.id === abaAtiva)); b.dataset.id = a.id;
    b.title = `${a.titulo || "Novo caso"} (Alt+${i + 1})`;
    const t = document.createElement("span"); t.className = "t"; t.textContent = a.titulo || "Novo caso";
    const x = document.createElement("span"); x.className = "x"; x.setAttribute("role", "button"); x.setAttribute("aria-label", "Fechar aba"); x.title = "Fechar aba (Alt+W). O caso fica no histórico."; x.textContent = "×";
    x.onclick = e => { e.stopPropagation(); abasFechar(a.id); };
    b.onclick = () => abasAtivar(a.id);
    b.onauxclick = e => { if (e.button === 1) abasFechar(a.id); };
    b.append(t, x); host.append(b);
  });
  const at = host.querySelector('[aria-selected="true"]'); if (at && at.scrollIntoView) at.scrollIntoView({ block:"nearest", inline:"nearest" });
}

// estado em branco (mesma limpeza do "+ Novo caso" antigo, sem gravar no histórico e mantendo a máscara)
function abasEmBranco(){
  vals = {}; spec = {}; caseId = null; caseCreated = null; store.set("sin.caseId", "");
  src = {}; nocalc = new Set(); lastFilled = ""; notaSel = {}; notaEdit = {}; caseInfo = { clin:"", mat:"", consenso:false }; syncCaseInfo(); lastGenerated = "";
  showLaudo(false); genStatus(""); fillStatus(""); if (cur) setMicro(microTemplate(cur)); else $("micro").innerHTML = "";
  renderNotas(); $("nota").value = ""; $("laudo").innerHTML = ""; resetReview(); renderForm(); gapCount(); _saveDraftBase();
}
function abasRestaurar(t){
  abasBusy = true;
  try{
    nocalc = new Set(); lastFilled = ""; resetReview(); fillStatus(""); genStatus(""); showLaudo(false);
    let ok = false;
    if (t.snap){ store.set("sin.draft", t.snap); ok = loadDraft(); }
    if (!ok){ if (t.snap) renderForm(); else abasEmBranco(); }
    caseId = t.cid || null; caseCreated = t.cc || null; store.set("sin.caseId", caseId || "");
    gapCount(); syncVerLaudo();
  } finally { abasBusy = false; }
  abasGravar();
}
function abasAtivar(id){
  if (id === abaAtiva) return;
  const t = abas.find(a => a.id === id); if (!t) return;
  clearTimeout(abasT); _saveDraftBase(); abasGravar();
  abaAtiva = id; abasRestaurar(t);
}
function abasNova(){
  clearTimeout(abasT); _saveDraftBase(); abasGravar();
  const t = { id: abaNovaId(), snap: "", cid: null, cc: null, titulo: tituloAba() };
  abas.push(t); abaAtiva = t.id;
  abasBusy = true; try{ abasEmBranco(); } finally { abasBusy = false; }
  abasGravar();
  const g = nextGap(null); if (g) openGap(g); else $("micro").focus();
}
// grava o caso da aba no histórico (coleção casos), se tiver conteúdo
async function abasParaHistorico(t, resumo){
  if (!db || !t.snap) return;
  let d; try{ d = JSON.parse(t.snap); }catch(e){ return; }
  const texto = (d.laudo || "").replace(/<[^>]*>/g, "").trim();
  if (!Object.keys(d.vals || {}).length && !texto) return;
  const p = PROTOS.find(x => x.id === d.pid);
  const id = t.cid || (new Date().toISOString().slice(0, 10) + "-" + Date.now().toString(36));
  try{
    await db.doc("casos/" + id).set({ protocolo: d.pid || "", titulo: p ? p.grupo + " · " + p.titulo : "Livre", resumo: resumo || "", vals: d.vals || {}, spec: d.spec || {}, src: d.src || {}, notaSel: d.notaSel || {}, notaEdit: d.notaEdit || {}, caseInfo: d.caseInfo || {}, micro: d.micro || "", nota: d.nota || "", laudoHtml: d.laudo || "", atualizadoEm: nowIso(), criadoEm: t.cc || nowIso() }); if (typeof sincSoltar === "function") sincSoltar("casos/" + id);   // aba fechada: o caso já pode ir para a sincronia (se ligada)
  }catch(e){}
}
function abasFechar(id){
  const i = abas.findIndex(a => a.id === id); if (i < 0) return;
  clearTimeout(abasT); _saveDraftBase(); abasGravar();
  const t = abas[i], eraAtiva = id === abaAtiva;
  abasParaHistorico(t, eraAtiva ? autoDiagnosis().slice(0, 200) : "");
  abas.splice(i, 1);
  if (!abas.length){ abas.push({ id: abaNovaId(), snap: "", cid: null, cc: null, titulo: tituloAba() }); abaAtiva = abas[0].id; abasRestaurar(abas[0]); return; }
  if (eraAtiva){ const n = abas[Math.min(i, abas.length - 1)]; abaAtiva = n.id; abasRestaurar(n); } else abasGravar();
}
function abasCiclo(d){ if (abas.length < 2) return; const i = abas.findIndex(a => a.id === abaAtiva); abasAtivar(abas[(i + d + abas.length) % abas.length].id); }

// o "+ Novo caso" da microscopia agora abre uma aba (o caso anterior continua na aba anterior)
$("novoCaso").onclick = abasNova;
$("abaNova").onclick = abasNova;

(function abasIniciar(){
  let st = null; try{ st = JSON.parse(store.get(ABAS_KEY) || "null"); }catch(e){ st = null; }
  if (st && Array.isArray(st.abas) && st.abas.length && st.abas.every(a => a && a.id)){
    abas = st.abas; abaAtiva = abas.some(a => a.id === st.ativa) ? st.ativa : abas[0].id;
    const t = abaAtual();
    if (t.id === st.ativa) caseId = t.cid || caseId;   // o rascunho já carregado (sin.draft) é o da aba ativa
    else abasRestaurar(t);
    abasGravar();
  } else {
    abas = [{ id: abaNovaId(), snap: "", cid: caseId, cc: null, titulo: tituloAba() }]; abaAtiva = abas[0].id;
    abasGravar();
    // sem estado local (ex.: dados do navegador limpos): tenta o espelho no db, só se o caso atual ainda estiver virgem
    (async () => {
      try{
        const d = window.claude ? await window.claude.use("db") : null; if (!d) return;
        const doc = await d.doc("abas/estado").get(); if (!doc.exists) return;
        const e = JSON.parse(doc.data().estado || "null");
        if (e && Array.isArray(e.abas) && e.abas.length > 1 && abas.length === 1 && !Object.keys(vals).length){ abas = e.abas; abaAtiva = e.ativa; abasRestaurar(abaAtual()); }
      }catch(err){}
    })();
  }
  abasRender();
})();

/* ================= painel único de ferramentas/calculadoras (fase 2a) ================= */
// Fichas no padrão do Laudos: { id, grupo, titulo, ajuda, chaves, campos|função(v), calcular(v) -> { itens, texto }, aplicar? }.
// campo: { id, rotulo, tipo:"opcao"|"multi"|"num"|"texto", opcoes:[texto | {v,t}], unidade, ajuda, reativo }.
// A lógica de cálculo NÃO é reescrita: as fichas por órgão chamam CALC[...] (03-calculos.js), o pTNM chama tnmString() e a Hans, hansResult()
// (10-imuno-...), trocando por um instante cur/vals/notaEdit por um caso temporário do painel.
function ferrTrocar(tmp, fn){
  const oc = cur, ov = vals, on = notaEdit;
  cur = tmp.cur; vals = tmp.vals || {}; notaEdit = tmp.notaEdit || {};
  try{ return fn(); } finally { cur = oc; vals = ov; notaEdit = on; }
}
const ferrVazio = x => x == null || x === "" || (Array.isArray(x) && !x.length);
const ferrLimpa = v => Object.fromEntries(Object.entries(v).filter(([, x]) => !ferrVazio(x)));
const ferrProto = (calc, tit) => PROTOS.find(p => p.calc === calc && (tit ? tit.test(p.titulo) : !/bi[óo]psia/i.test(p.titulo)));
function ferrCampo(f){ return { id: f.label, rotulo: f.label.replace(/\*$/, ""), tipo: f.type === "num" ? "num" : f.type === "text" ? "texto" : f.multi ? "multi" : "opcao", opcoes: f.opts, unidade: f.unit }; }

const ORGAOS = [
  { calc:"mama", grupo:"Mama", titulo:"Mama: pT, pN e grau de Nottingham", chaves:"breast nottingham invasivo",
    ajuda:"pT pelo maior foco invasivo: ≤1 mm pT1mi; ≤5 pT1a; ≤10 pT1b; ≤20 pT1c; ≤50 pT2; >50 pT3. Grau = túbulos + pleomorfismo + mitoses (3–5 G1, 6–7 G2, 8–9 G3).",
    re:[/maior foco invasivo|extensão do carcinoma invasivo/i, /^Pele$/, /parede torácica/, /Formação tubular/, /Pleomorfismo/, /Contagem mitótica/, /macrometástase/, /micrometástase/, /células tumorais isoladas/, /^Total de linfonodos/] },
  { calc:"prostata", tit:/Prostatectomia/, grupo:"Próstata", titulo:"Próstata: grupo de grau, pT e pN", chaves:"gleason isup prostatectomia",
    ajuda:"Grupo de grau ISUP pelo Gleason: 3+3=1; 3+4=2; 4+3=3; 8=4; 9–10=5. pT3a = extensão extraprostática; pT3b = vesícula seminal.",
    re:[/Gleason primário/, /Gleason secundário/, /Invasão de vesícula seminal/, /Extensão extraprostática/, /Invasão do colo vesical/, /^Total de linfonodos/, /^Linfonodos comprometidos/] },
  { calc:"colon", grupo:"Gastrointestinal", titulo:"Cólon e reto: pT e pN", chaves:"colorretal intestino",
    ajuda:"pT pela camada mais profunda invadida (submucosa T1, muscular própria T2, além dela T3, peritônio visceral T4a). pN: 1 linfonodo N1a, 2–3 N1b, 4–6 N2a, ≥7 N2b; depósitos sem linfonodo N1c.",
    re:[/^Extensão tumoral/, /^Depósitos tumorais$/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/] },
  { calc:"apendice", grupo:"Gastrointestinal", titulo:"Apêndice: pT e pN", chaves:"lamn mucinosa",
    ajuda:"pT pela camada mais profunda invadida, com mucina acelular contando como a camada que alcança. LAMN confinada à muscular própria entra como pTis (LAMN).",
    re:[/^Extensão tumoral/, /^Tipo histológico/, /^Depósitos tumorais$/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/] },
  { calc:"estomago", grupo:"Gastrointestinal", titulo:"Estômago: pT e pN", chaves:"gastrico",
    ajuda:"pN gástrico: 1–2 linfonodos N1; 3–6 N2; 7–15 N3a; ≥16 N3b. pT1a = lâmina própria/muscular da mucosa; pT1b = submucosa.",
    re:[/^Extensão tumoral/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/] },
  { calc:"esofago", grupo:"Gastrointestinal", titulo:"Esôfago: pT e pN", chaves:"barrett",
    ajuda:"pN esofágico: 1–2 linfonodos N1; 3–6 N2; ≥7 N3. pT1a mucosa; pT1b submucosa; pT2 muscular própria; pT3 adventícia.",
    re:[/^Extensão tumoral/, /^Linfonodos comprometidos/] },
  { calc:"pancreas", grupo:"Gastrointestinal", titulo:"Pâncreas exócrino: pT e pN", chaves:"pancreatico",
    ajuda:"pT pelo tamanho: ≤5 mm T1a; ≤10 T1b; ≤20 T1c; ≤40 T2; >40 T3 (T4 se envolver AMS, tronco celíaco ou hepática comum). pN: 1–3 N1; ≥4 N2.",
    re:[/^Tamanho do tumor/, /^Linfonodos comprometidos/] },
  { calc:"vesicula", grupo:"Gastrointestinal", titulo:"Vesícula biliar: pT e pN", chaves:"biliar colecisto",
    ajuda:"pT2a = tecido perimuscular do lado peritoneal; pT2b = lado hepático; pT3 = perfura a serosa ou invade fígado/órgão adjacente. pN: 1–3 N1; ≥4 N2.",
    re:[/^Extensão tumoral/, /^Linfonodos comprometidos/] },
  { calc:"chc", grupo:"Gastrointestinal", titulo:"Carcinoma hepatocelular: pT", chaves:"figado hepatico chc hcc",
    ajuda:"Solitário ≤20 mm pT1a; solitário >20 mm sem invasão vascular pT1b; com invasão pT2; múltiplos pT2 (maior ≤50 mm) ou pT3 (>50); invasão de grandes ramos pT4.",
    re:[/Número de tumores/, /Tamanho do maior tumor/, /^Invasão vascular/] },
  { calc:"gist", grupo:"Gastrointestinal", titulo:"GIST: pT e grau (mitoses)", chaves:"estromal",
    ajuda:"pT pelo tamanho: ≤20 mm T1; ≤50 T2; ≤100 T3; >100 T4. Grau: ≤5 mitoses/5 mm² baixo (G1); >5 alto (G2).",
    re:[/^Tamanho do tumor/, /Índice mitótico/] },
  { calc:"melanoma", grupo:"Pele", titulo:"Melanoma: pT (Breslow e ulceração)", chaves:"breslow pele cutaneo",
    ajuda:"Breslow: <0,8 mm sem ulceração pT1a; 0,8–1,0 ou ulcerado pT1b; >1–2 pT2; >2–4 pT3; >4 pT4. 'b' = ulceração presente.",
    re:[/Breslow/, /^Ulceração$/] },
  { calc:"cec", grupo:"Pele", titulo:"Carcinoma espinocelular de pele: pT", chaves:"escamoso cutaneo cec",
    ajuda:"pT pela maior dimensão: ≤20 mm T1; ≤40 T2; >40 T3. Vai para T3 com profundidade >6 mm, invasão perineural de nervo ≥0,1 mm, além da gordura ou erosão óssea.",
    re:[/Maior dimensão/, /Profundidade de invasão/, /Invasão perineural/, /além da gordura/, /Invasão óssea/] },
  { calc:"tireoide", grupo:"Endócrino", titulo:"Tireoide: pT", chaves:"carcinoma papilifero",
    ajuda:"pT pelo maior tumor: ≤10 mm T1a; ≤20 T1b; ≤40 T2; >40 ou extensão mínima extratireoidiana T3a; músculos pré-tireoidianos T3b; tecidos moles T4a; fáscia pré-vertebral T4b.",
    re:[/Tamanho do maior tumor/, /Extensão extratireoidiana/] },
  { calc:"rim", grupo:"Urológico", titulo:"Rim: pT e pN", chaves:"renal nefrectomia",
    ajuda:"pT pelo tamanho no rim: ≤40 mm T1a; ≤70 T1b; ≤100 T2a; >100 T2b. Gordura perirrenal/veia renal T3a; veia cava abaixo do diafragma T3b, acima T3c; além da fáscia T4.",
    re:[/^Tamanho do tumor/, /^Extensão tumoral/, /^Linfonodos comprometidos/] },
  { calc:"banff", grupo:"Gastrointestinal", titulo:"Fígado transplantado: RAI de Banff", chaves:"rejeicao banff rai",
    ajuda:"RAI = inflamação portal + dano aos ductos + inflamação do endotélio (0–3 cada, total 0–9). ≤2 indeterminado, 3–4 leve, 5–6 moderado, 7–9 grave.",
    re:[/^Inflamação portal/, /^Dano e inflamação dos ductos/, /^Inflamação do endotélio/] }
];
function ferrFichaOrgao(o){
  const proto = ferrProto(o.calc, o.tit); if (!proto) return null;
  const fs = allFields(proto);
  const campos = o.re.map(r => fs.find(f => r.test(f.label))).filter(Boolean).map(ferrCampo);
  return { id:"calc-" + o.calc, grupo:o.grupo, titulo:o.titulo, ajuda:o.ajuda, chaves:o.chaves, calcKey:o.calc, campos,
    calcular(v){
      const lista = ferrTrocar({ cur:proto, vals:ferrLimpa(v) }, () => { const l = []; try{ CALC[o.calc](l); }catch(e){} return l; });
      const itens = lista.map(s => ({ label:s.label, value:s.value, why:s.why || "" }));
      return { itens, texto: itens.map(s => `${s.label}: ${s.value}${s.why ? " (" + s.why + ")" : ""}`).join("; ") + (itens.length ? "." : "") };
    } };
}
function ferrFichaTnm(){
  const proto = ferrProto("mama", null); if (!proto) return null;
  const fs = allFields(proto), pega = re => fs.find(f => re.test(f.label));
  const desc = pega(/^Descritor TNM$/), suf = pega(/^Sufixo linfonodal/);
  const campos = [
    { id:"pT", rotulo:"pT", tipo:"texto", ajuda:"Categoria T patológica, ex.: pT2." },
    { id:"pN", rotulo:"pN", tipo:"texto", ajuda:"Categoria N patológica, ex.: pN1a. Em branco ou 'não aplicável' omite o N." },
    { id:"pM", rotulo:"pM", tipo:"texto", ajuda:"Só entra na sigla se for M1." }
  ];
  if (desc) campos.push({ id:"Descritor TNM", rotulo:"Descritor", tipo:"multi", opcoes:desc.opts, ajuda:"y = após terapia neoadjuvante; r = recorrência; m = tumores primários múltiplos." });
  if (suf) campos.push({ id:"Sufixo linfonodal", rotulo:"Sufixo linfonodal", tipo:"opcao", opcoes:suf.opts, ajuda:"(sn) quando só o linfonodo sentinela foi avaliado." });
  return { id:"pTNM", grupo:"pTNM", titulo:"Montagem do pTNM (y, r, m, sn)", chaves:"ptnm tnm estadiamento sigla prefixo sufixo", campos,
    ajuda:"Monta a sigla do estadiamento patológico: prefixos y (pós-terapia), r (recorrência), sufixo (m) de múltiplos e (sn) de sentinela.",
    calcular(v){ const t = ferrTrocar({ cur:proto, vals:Object.assign({ "Sufixo T":"" }, ferrLimpa(v), v.pT ? { pT:String(v.pT).trim() } : {}) }, () => tnmString());
      return { itens: t ? [{ label:"pTNM", value:t, why:"" }] : [], texto: t ? "Estadiamento patológico (pTNM): " + t + "." : "" }; },
    aplicar(v, res, prev, editado){
      if (editado || !cur) return ferrNota(prev);
      let n = 0; for (const k of ["pT", "pN", "pM", "Descritor TNM", "Sufixo linfonodal"]){ const f = allFields(cur).find(x => x.label === k); if (f && !ferrVazio(v[k]) && ferrAchaOpt(f, v[k]) !== undefined){ vals[k] = ferrAchaOpt(f, v[k]); src[k] = "calc"; n++; } }
      if (!n) return ferrNota(prev);
      renderForm(); changed(); return "Montagem aplicada ao checklist.";
    } };
}
function ferrFichaHans(){
  const marc = ["CD10", "BCL6", "MUM1"], op = ["Positivo", "Negativo"];
  return { id:"hans", grupo:"Linfoma", titulo:"Algoritmo de Hans (DLBCL: GCB × não GCB)", chaves:"linfoma difuso grandes celulas b cd10 bcl6 mum1 gcb",
    ajuda:"CD10 positivo = GCB. CD10 negativo: BCL6 negativo = não GCB; BCL6 positivo com MUM1 positivo = não GCB, MUM1 negativo = GCB.",
    campos: marc.map(m => ({ id:m, rotulo:m, tipo:"opcao", opcoes:op })),
    calcular(v){
      const res = {}; for (const m of marc) if (v[m]) res[m] = { r:v[m] };
      const h = ferrTrocar({ cur:{ tabela:"ihq" }, notaEdit:{ _imuno:{ sel:marc, res } } }, () => hansResult());
      return { itens: h ? [{ label:"Algoritmo de Hans", value:h, why:"" }] : [], texto: h ? `Algoritmo de Hans (CD10, BCL6, MUM1): ${h}.` : "" };
    },
    aplicar(v, res, prev, editado){
      const f = cur && allFields(cur).find(x => /Hans/.test(x.label)), h = res.itens[0] && res.itens[0].value;
      const o = f && h ? f.opts.find(x => fold(x).startsWith(fold(h).slice(0, 12))) : null;
      if (editado || !o) return ferrNota(prev);
      vals[f.label] = o; src[f.label] = "calc"; renderForm(); changed(); return "Hans aplicado ao checklist.";
    } };
}
function ferrFichaIhq(){
  return { id:"ihq", grupo:"Imuno-histoquímica", titulo:"Painéis de IHQ sugeridos", chaves:"imuno ihq painel anticorpos marcadores",
    ajuda:"Escolha a suspeita: os marcadores de 1ª linha já vêm marcados. O texto sugere o estudo imuno-histoquímico complementar.",
    campos(v){
      const p = PAINEL_BY[v.painel];
      return [{ id:"painel", rotulo:"Suspeita / painel", tipo:"opcao", reativo:true, opcoes: PAINEIS.map(x => ({ v:x.id, t:x.nome })) }]
        .concat(p ? [{ id:"sel", rotulo:"Marcadores", tipo:"multi", opcoes: p.m.map(m => ({ v:m[0], t:m[0] + (m[1] ? " · " + m[1] : "") + (m[2] ? " (1ª linha)" : "") })) }] : []);
    },
    aoMudar(v, id){ if (id === "painel"){ const p = PAINEL_BY[v.painel]; v.sel = p ? p.m.filter(m => m[2]).map(m => m[0]) : []; } },
    calcular(v){
      const sel = v.sel || [], t = v.painel && sel.length ? imunoDefaultText({ painel:v.painel, sel, extra:[] }) : "";
      return { itens: t ? [{ label:"IHQ", value:sel.join(", "), why:"" }] : [], texto:t };
    },
    aplicar(v, res, prev, editado){
      if (!cur || !v.painel) return ferrNota(prev);
      const st = imunoState(); st.painel = v.painel; st.manual = true; st.sel = (v.sel || []).slice(); st.on = true; st.touchedOn = true;
      st.textoEd = !!editado; if (editado) st.texto = prev;
      renderImuno(); saveDraft(); return "Painel de IHQ aplicado ao caso.";
    } };
}
function ferrFichas(){ return [...ORGAOS.map(ferrFichaOrgao), ferrFichaTnm(), ferrFichaHans(), ferrFichaIhq()].filter(Boolean); }
function ferrBusca(q, max){
  const toks = fold(q).split(/[^a-z0-9]+/).filter(Boolean), todas = ferrFichas();
  if (!toks.length) return todas.slice(0, max || 99);
  return todas.map(f => { const t = fold(f.titulo + " " + f.grupo + " " + (f.chaves || "")); let s = 0; for (const k of toks){ if (!t.includes(k)) return null; s += fold(f.titulo).includes(k) ? 3 : 1; } return { f, s }; })
    .filter(Boolean).sort((a, b) => b.s - a.s).map(x => x.f).slice(0, max || 99);
}

/* aplicação no caso */
function ferrAchaOpt(f, valor){
  if (f.type === "text" || f.type === "num") return String(valor);
  const un = x => f.opts.find(o => fold(o) === fold(x)) || f.opts.find(o => fold(o).startsWith(fold(x)));
  return Array.isArray(valor) ? valor.map(un).filter(Boolean) : un(valor);
}
function ferrNota(texto){
  const n = $("nota"); n.value = (n.value.trim() ? n.value.replace(/\s+$/, "") + "\n" : "") + texto;
  n.dispatchEvent(new Event("input", { bubbles:true })); return "Texto inserido na nota do laudo.";
}
function ferrAplicaPadrao(ficha, res, prev, editado){
  if (editado || !cur || cur.calc !== ficha.calcKey) return ferrNota(prev);
  let n = 0;
  for (const s of res.itens){
    const f = allFields(cur).find(x => x.label === s.label); if (!f) continue;
    const o = ferrAchaOpt(f, s.value); if (o === undefined) continue;
    vals[f.label] = o; src[f.label] = "calc"; nocalc.delete(f.label); n++;
  }
  if (!n) return ferrNota(prev);
  renderForm(); changed(); return "Resultado aplicado ao checklist.";
}

/* interface */
document.body.insertAdjacentHTML("beforeend", `
<div class="modal" id="ferrModal" hidden role="dialog" aria-modal="true" aria-label="Ferramentas">
  <div class="modal-card xwide ferr-card">
    <div class="col-head"><span class="label">Ferramentas</span>
      <input class="field" id="ferrBusca" type="search" autocomplete="off" placeholder="Buscar ferramenta (ex.: mama, gleason, hans, breslow)" aria-label="Buscar ferramenta" style="flex:1;max-width:420px">
      <span class="spacer"></span><span class="meta">↑↓ escolhem · Ctrl+Enter insere · Esc fecha</span>
      <button class="btn ghost small" data-close="ferrModal" type="button">Fechar</button></div>
    <div class="ferr-grid"><nav class="ferr-lista" id="ferrLista" aria-label="Ferramentas"></nav><section class="ferr-ficha" id="ferrFicha"></section></div>
  </div>
</div>
<div class="toast" id="toast" role="status" hidden></div>`);
let ferr = { ficha:null, v:{}, editado:false, res:null, sel:0, lista:[] };
let toastT = null;
function toast(t){ const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 3200); }
function ferrRenderLista(){
  const nav = $("ferrLista"); nav.innerHTML = ""; ferr.lista = ferrBusca($("ferrBusca").value);
  if (ferr.sel >= ferr.lista.length) ferr.sel = 0;
  let grupo = "";
  ferr.lista.forEach((f, i) => {
    if (f.grupo !== grupo){ grupo = f.grupo; const h = document.createElement("div"); h.className = "ferr-grupo"; h.textContent = grupo; nav.append(h); }
    const b = document.createElement("button"); b.type = "button"; b.className = "ferr-item"; b.dataset.id = f.id; b.textContent = f.titulo;
    b.setAttribute("aria-pressed", String(!!ferr.ficha && ferr.ficha.id === f.id)); b.setAttribute("aria-current", String(i === ferr.sel));
    b.onclick = () => { ferr.sel = i; ferrAbrirFicha(f); };
    nav.append(b);
  });
  if (!ferr.lista.length) nav.innerHTML = '<p class="hint" style="padding:10px">Nenhuma ferramenta encontrada.</p>';
}
function ferrAbrirFicha(f, foco){
  ferr.ficha = f; ferr.v = {}; ferr.editado = false; ferr.res = null;
  ferrRenderFicha(foco !== false); ferrRenderLista();
}
function ferrCampos(){ const c = ferr.ficha.campos; return typeof c === "function" ? c(ferr.v) : c; }
function ferrOp(o){ return typeof o === "string" ? { v:o, t:o } : o; }
function ferrRenderFicha(foco){
  const f = ferr.ficha, host = $("ferrFicha"); host.innerHTML = "";
  const cab = document.createElement("div"); cab.className = "ferr-cab";
  cab.innerHTML = `<h2>${esc(f.titulo)}</h2><button type="button" class="ferr-q" id="ferrQ" title="${esc(f.ajuda || "")}" aria-label="O que é isto? ${esc(f.ajuda || "")}" aria-expanded="false">?</button>`;
  const aj = document.createElement("p"); aj.className = "ferr-ajuda"; aj.id = "ferrAjuda"; aj.hidden = true; aj.textContent = f.ajuda || "";
  host.append(cab, aj);
  cab.querySelector("#ferrQ").onclick = e => { aj.hidden = !aj.hidden; e.currentTarget.setAttribute("aria-expanded", String(!aj.hidden)); };
  const form = document.createElement("div"); form.className = "ferr-form"; form.id = "ferrForm"; host.append(form);
  for (const c of ferrCampos()){
    const row = document.createElement("label"); row.className = "ferr-row"; row.title = c.ajuda || "";
    const lab = document.createElement("span"); lab.className = "ferr-lab"; lab.textContent = c.rotulo + (c.unidade ? " (" + c.unidade + ")" : "");
    if (c.ajuda){ const q = document.createElement("span"); q.className = "ferr-q mini"; q.textContent = "?"; q.title = c.ajuda; lab.append(q); }
    let ctl;
    if (c.tipo === "opcao"){
      ctl = document.createElement("select"); ctl.className = "field"; ctl.innerHTML = `<option value="">—</option>` + c.opcoes.map(ferrOp).map(o => `<option value="${esc(o.v)}">${esc(o.t)}</option>`).join("");
      ctl.value = ferr.v[c.id] || ""; ctl.onchange = () => ferrMudou(c, ctl.value);
    } else if (c.tipo === "multi"){
      row.removeAttribute("for"); ctl = document.createElement("div"); ctl.className = "ferr-multi";
      for (const o0 of c.opcoes){ const o = ferrOp(o0), l = document.createElement("label"), k = document.createElement("input"); k.type = "checkbox"; k.checked = (ferr.v[c.id] || []).includes(o.v);
        k.onchange = () => ferrMudou(c, [...ctl.querySelectorAll("input:checked")].map(x => x.dataset.v)); k.dataset.v = o.v; l.append(k, " " + o.t); ctl.append(l); }
    } else {
      ctl = document.createElement("input"); ctl.className = "field"; ctl.type = "text"; ctl.autocomplete = "off"; if (c.tipo === "num") ctl.inputMode = "decimal";
      ctl.value = ferr.v[c.id] || ""; ctl.oninput = () => ferrMudou(c, ctl.value, true);
    }
    ctl.dataset.campo = c.id; row.append(lab, ctl); form.append(row);
  }
  const pv = document.createElement("div"); pv.className = "ferr-previa";
  pv.innerHTML = `<div class="bar"><span class="label">Prévia (editável)</span><span class="spacer"></span><button class="btn ghost small" id="ferrRefaz" type="button" title="Descarta a edição e refaz a prévia pelos dados">Refazer prévia</button></div><textarea class="field" id="ferrPrevia" rows="4" placeholder="Preencha os dados: a prévia aparece aqui e pode ser editada." aria-label="Prévia"></textarea><p class="hint" id="ferrDica"></p><div class="bar"><button class="btn primary" id="ferrInserir" type="button">Inserir no laudo <span class="k">Ctrl+Enter</span></button><button class="btn" id="ferrCopia" type="button">Copiar texto</button></div>`;
  host.append(pv);
  $("ferrPrevia").oninput = () => { ferr.editado = true; };
  $("ferrRefaz").onclick = () => { ferr.editado = false; ferrCalcula(); };
  $("ferrInserir").onclick = ferrInserir;
  $("ferrCopia").onclick = async () => { const t = $("ferrPrevia").value; if (t){ const ok = await copyToClipboard(t, ""); toast(ok ? "Texto copiado." : "Não foi possível copiar."); } };
  host.querySelectorAll("select.field,input.field").forEach(el => el.addEventListener("keydown", ev => {
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
    if (el.tagName === "SELECT" && !ev.altKey) return;      // na lista de opções as setas escolhem a opção; Alt+setas muda de campo
    ev.preventDefault(); const ctls = [...host.querySelectorAll("#ferrForm select.field,#ferrForm input.field,#ferrForm input[type=checkbox]")];
    const i = ctls.indexOf(el) + (ev.key === "ArrowDown" ? 1 : -1); if (ctls[i]) ctls[i].focus(); else if (i < 0) $("ferrBusca").focus();
  }));
  ferrCalcula();
  if (foco){ const p = form.querySelector("select,input"); if (p) p.focus(); }
}
function ferrMudou(c, valor, digitando){
  ferr.v[c.id] = valor;
  if (ferr.ficha.aoMudar) ferr.ficha.aoMudar(ferr.v, c.id);
  if (c.reativo){ ferr.editado = false; ferrRenderFicha(false); const el = $("ferrForm").querySelector(`[data-campo="${c.id}"]`); if (el) el.focus(); return; }
  ferrCalcula();
}
function ferrCalcula(){
  const f = ferr.ficha; if (!f) return;
  ferr.res = f.calcular(ferr.v);
  if (!ferr.editado) $("ferrPrevia").value = ferr.res.texto;
  $("ferrDica").textContent = ferr.res.itens.length ? "" : "Sem resultado ainda: faltam dados para calcular.";
}
function ferrInserir(){
  const f = ferr.ficha; if (!f) return;
  ferrCalcula();
  const prev = $("ferrPrevia").value.trim();
  if (!prev){ toast("Preencha os dados para ter um resultado."); return; }
  const msg = (f.aplicar || ((v, r, p, e) => ferrAplicaPadrao(f, r, p, e)))(ferr.v, ferr.res, prev, ferr.editado);
  fecharFerramentas(); toast(msg || "Inserido.");
}
let ferrFoco = null;
function abrirFerramentas(id, q){
  ferrFoco = document.activeElement;
  $("ferrModal").hidden = false; $("ferrBusca").value = q || ""; ferr.sel = 0;
  const alvo = id ? ferrFichas().find(f => f.id === id) : null;
  ferrRenderLista();
  if (alvo) ferrAbrirFicha(alvo); else if (!ferr.ficha) { ferr.ficha = null; $("ferrFicha").innerHTML = '<p class="hint" style="padding:16px">Escolha uma ferramenta na lista, ou digite na busca e aperte Enter.</p>'; }
  if (!alvo) $("ferrBusca").focus();
}
function fecharFerramentas(){ $("ferrModal").hidden = true; if (ferrFoco && ferrFoco.focus && document.contains(ferrFoco)) ferrFoco.focus(); }
$("ferrModal").querySelector("[data-close]").onclick = fecharFerramentas;
$("ferrBusca").addEventListener("input", () => { ferr.sel = 0; ferrRenderLista(); });
$("ferrBusca").addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); const n = ferr.lista.length; if (n){ ferr.sel = (ferr.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n; ferrRenderLista(); const cur1 = $("ferrLista").querySelector('[aria-current="true"]'); if (cur1) cur1.scrollIntoView({ block:"nearest" }); } }
  else if (e.key === "Enter"){ e.preventDefault(); const f = ferr.lista[ferr.sel]; if (f) ferrAbrirFicha(f); }
});

/* ================= Ctrl+K (paleta), coluna de ícones, atalhos e "#" / "*" (fase 2a) ================= */
function copiarLaudo(){
  if (!laudoText()){ try{ montar(); }catch(e){} }
  if (!laudoText()){ toast("Escolha uma máscara e preencha o caso: ainda não há laudo para copiar."); return; }
  $("copiar").click();
  setTimeout(() => { const s = $("status").textContent; if (s) toast(s); }, 500);
}
function conversar(){ showLaudo(true); setTimeout(() => $("pergunta").focus(), 80); }
$("trCopiar").onclick = copiarLaudo;
$("trFerr").onclick = () => abrirFerramentas();
$("trChat").onclick = conversar;
$("trHist").onclick = () => $("histBtn").click();
$("trConfig").onclick = () => $("setBtn").click();

/* paleta */
document.body.insertAdjacentHTML("beforeend", `
<div class="modal paleta" id="paleta" hidden role="dialog" aria-modal="true" aria-label="Paleta de comandos">
  <div class="pal-card">
    <input class="field" id="palIn" type="text" autocomplete="off" spellcheck="false" aria-label="Comando" placeholder="Digite um comando, máscara ou ferramenta · # só máscaras · * só ferramentas">
    <div class="pal-lista" id="palLista" role="listbox"></div>
    <div class="pal-pe"><span>↑↓ escolhem</span><span>Enter executa</span><span>Esc fecha</span></div>
  </div>
</div>`);
let pal = { itens:[], sel:0, foco:null };
function paletaComandos(){
  const c = [
    { t:"Novo caso (nova aba)", k:"Alt+N", w:"nova aba novo caso", f:abasNova },
    { t:"Fechar aba", k:"Alt+W", w:"fechar aba", f:() => abasFechar(abaAtiva) },
    { t:"Abrir ferramentas e calculadoras", k:"Alt+C", w:"calculadora ferramentas", f:() => abrirFerramentas() },
    { t:"Copiar laudo", k:"Ctrl+C", w:"copiar laudo", f:copiarLaudo },
    { t:"Preencher checklist pela microscopia", k:"Ctrl+Enter", w:"preencher checklist", f:() => preencher(false) },
    { t:"Montar o laudo", k:"Ctrl+Shift+Enter", w:"gerar montar laudo", f:() => gerarLaudo() },
    { t:"Conversar com a IA", k:"Alt+I", w:"conversar ia claude chat", f:conversar },
    { t:"Histórico de casos", k:"Alt+H", w:"historico casos", f:() => $("histBtn").click() },
    { t:"Corretor: comparar com a versão do preceptor", k:"Alt+R", w:"corretor corrigir preceptor diff comparar", f:() => corAbrir() },
    { t:"Configurações", k:"Ctrl+,", w:"configuracoes ajustes", f:() => $("setBtn").click() },
    { t:"Alternar tema (sistema, escuro, claro)", w:"tema escuro claro", f:() => $("themeBtn").click() },
    { t:"Modelo do laudo", w:"modelo laudo fonte formato", f:() => $("tplBtn").click() },
    { t:"Atualizar máscara pelo PDF do CAP", w:"cap pdf atualizar mascara", f:() => $("capUpBtn").click() },
    { t:"Editar máscaras", w:"editar mascaras", f:() => $("editProtos").click() }
  ];
  abas.forEach((a, i) => c.push({ t:`Ir para a aba ${i + 1}: ${a.titulo || "Novo caso"}`, k:i < 9 ? "Alt+" + (i + 1) : "", w:"alternar aba trocar", f:() => abasAtivar(a.id) }));
  return c;
}
const palBate = (txt, toks) => { const t = fold(txt); return toks.every(k => t.includes(k)); };
function paletaItens(q){
  const modo = q[0] === "#" ? "m" : q[0] === "*" ? "f" : "", txt = modo ? q.slice(1) : q, toks = fold(txt).split(/[^a-z0-9]+/).filter(Boolean), out = [];
  if (!modo) for (const c of paletaComandos()) if (!toks.length || palBate(c.t + " " + (c.w || ""), toks)) out.push({ tipo:"Comando", t:c.t, k:c.k, f:c.f });
  if ((modo === "m" || (!modo && txt.trim().length >= 2)) && PROTOS.length){
    PROTOS.map(p => ({ p, s: maskScore(p, txt) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, modo ? 15 : 6)
      .forEach(x => out.push({ tipo:"Máscara", t:x.p.grupo + " · " + x.p.titulo, f:() => { selectProto(x.p.id); const g = nextGap(null); if (g){ g.scrollIntoView({ block:"nearest" }); openGap(g); } else $("micro").focus(); } }));
  }
  if (modo === "f" || (!modo && txt.trim().length >= 2)) ferrBusca(txt, modo ? 15 : 4).forEach(f => out.push({ tipo:"Ferramenta", t:f.titulo, f:() => abrirFerramentas(f.id) }));
  return out;
}
function paletaRender(){
  const q = $("palIn").value; pal.itens = paletaItens(q); if (pal.sel >= pal.itens.length) pal.sel = 0;
  const box = $("palLista"); box.innerHTML = "";
  if (!pal.itens.length){ box.innerHTML = '<p class="hint" style="padding:12px">Nada encontrado.</p>'; return; }
  pal.itens.forEach((it, i) => {
    const b = document.createElement("div"); b.className = "pal-item"; b.setAttribute("role", "option"); b.setAttribute("aria-selected", String(i === pal.sel));
    b.innerHTML = `<span class="pal-tipo">${it.tipo}</span><span class="pal-t">${esc(it.t)}</span>${it.k ? `<kbd>${esc(it.k)}</kbd>` : ""}`;
    b.onmousedown = e => e.preventDefault(); b.onclick = () => paletaExec(i);
    box.append(b);
  });
  const s = box.querySelector('[aria-selected="true"]'); if (s) s.scrollIntoView({ block:"nearest" });
}
function paletaAbrir(prefixo){
  pal.foco = document.activeElement; pal.sel = 0;
  $("paleta").hidden = false; $("palIn").value = prefixo || ""; paletaRender(); $("palIn").focus();
}
function paletaFechar(volta){ $("paleta").hidden = true; if (volta !== false && pal.foco && pal.foco.focus && document.contains(pal.foco)) pal.foco.focus(); }
function paletaExec(i){ const it = pal.itens[i]; if (!it) return; paletaFechar(false); setTimeout(() => it.f(), 0); }
$("palIn").addEventListener("input", () => { pal.sel = 0; paletaRender(); });
$("palIn").addEventListener("keydown", e => {
  const n = pal.itens.length;
  if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); if (n){ pal.sel = (pal.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n; paletaRender(); } }
  else if (e.key === "Enter"){ e.preventDefault(); paletaExec(pal.sel); }
  else if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); paletaFechar(); }
});
$("paleta").addEventListener("mousedown", e => { if (e.target === $("paleta")) paletaFechar(); });

/* atalhos (fase de captura: valem antes dos atalhos antigos) */
addEventListener("keydown", e => {
  const c = e.ctrlKey || e.metaKey, k = (e.key || "").toLowerCase(), tomar = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (c && !e.altKey && !e.shiftKey && k === "k"){ tomar(); if ($("paleta").hidden) paletaAbrir(); else paletaFechar(); return; }
  if (!$("paleta").hidden) return;                       // com a paleta aberta, só ela responde
  if (!$("ferrModal").hidden && c && !e.altKey && e.key === "Enter"){ tomar(); ferrInserir(); return; }
  if (c && !e.altKey && !e.shiftKey && e.key === ","){ tomar(); $("setBtn").click(); return; }
  if (c && !e.altKey && e.key === "Tab" && abas.length > 1){ tomar(); abasCiclo(e.shiftKey ? -1 : 1); return; }
  if (e.altKey && !c && !e.shiftKey){
    if (e.code === "KeyC"){ tomar(); if ($("ferrModal").hidden) abrirFerramentas(); else fecharFerramentas(); return; }
    if (e.code === "KeyN"){ tomar(); abasNova(); return; }
    if (e.code === "KeyW"){ tomar(); abasFechar(abaAtiva); return; }
    if (e.code === "KeyI"){ tomar(); conversar(); return; }
    if (e.code === "KeyH"){ tomar(); $("histBtn").click(); return; }
    const m = /^Digit([1-9])$/.exec(e.code || ""); if (m && abas[+m[1] - 1]){ tomar(); abasAtivar(abas[+m[1] - 1].id); return; }
  }
}, true);

/* "#" busca máscaras e "*" busca ferramentas (na microscopia e na folha, no início de uma palavra) */
function antesDoCursor(){ const s = getSelection(); if (!s.rangeCount || !s.isCollapsed) return ""; const n = s.anchorNode; return n && n.nodeType === 3 ? n.textContent.slice(Math.max(0, s.anchorOffset - 1), s.anchorOffset) : ""; }
for (const id of ["micro", "laudo"]) $(id).addEventListener("keydown", e => {
  if ((e.key !== "#" && e.key !== "*") || e.ctrlKey || e.altKey || e.metaKey) return;
  const a = antesDoCursor(); if (a && !/\s/.test(a)) return;
  e.preventDefault(); e.stopPropagation(); paletaAbrir(e.key);
});

/* ================= Corretor: lógica pura (diff por palavra e seções), sem DOM; testada no smoke (fase 2b) ================= */
// corretorDiff(a, b) -> [{ t:"eq"|"del"|"ins", s:"palavra" }]; LCS por palavra, com corte de prefixo/sufixo comuns.
// Acima do teto da tabela (n*m células de 4 bytes) compara por frase e, se ainda passar do teto, o miolo vira um bloco só; nesses casos o resultado traz .aproximado = true.
const COR_TETO = 4000000;
function corretorLcs(A, B){
  const n = A.length, m = B.length, out = [], L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0;
  while (i < n || j < m){
    if (i < n && j < m && A[i] === B[j]){ out.push({ t:"eq", s:A[i] }); i++; j++; }
    else if (i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) out.push({ t:"del", s:A[i++] });
    else out.push({ t:"ins", s:B[j++] });
  }
  return out;
}
// Tira prefixo/sufixo iguais e diferencia o miolo; devolve { pre, meio:[A,B], suf }.
function corretorCortar(x, y){
  let i0 = 0; while (i0 < x.length && i0 < y.length && x[i0] === y[i0]) i0++;
  let fx = x.length, fy = y.length; while (fx > i0 && fy > i0 && x[fx - 1] === y[fy - 1]){ fx--; fy--; }
  return { pre: x.slice(0, i0), A: x.slice(i0, fx), B: y.slice(i0, fy), suf: x.slice(fx) };
}
function corretorDiff(a, b){
  const c = corretorCortar(String(a || "").split(/\s+/).filter(Boolean), String(b || "").split(/\s+/).filter(Boolean));
  const eq = s => ({ t:"eq", s }); let meio, aprox = false;
  if (c.A.length * c.B.length <= COR_TETO) meio = corretorLcs(c.A, c.B);
  else {
    aprox = true;
    const frases = ws => ws.join(" ").split(/(?<=[.!?;])\s+/).filter(Boolean), f = corretorCortar(frases(c.A), frases(c.B));
    const miolo = f.A.length * f.B.length <= COR_TETO ? corretorLcs(f.A, f.B) : [...(f.A.length ? [{ t:"del", s:f.A.join(" ") }] : []), ...(f.B.length ? [{ t:"ins", s:f.B.join(" ") }] : [])];
    meio = [...f.pre.map(eq), ...miolo, ...f.suf.map(eq)];
  }
  const out = [...c.pre.map(eq), ...meio, ...c.suf.map(eq)]; out.aproximado = aprox;
  return out;
}// Agrupa tokens vizinhos alterados em mudanças { de, para } (o que saiu e o que entrou no mesmo ponto).
function corretorMudancas(tokens){
  const res = []; let cur = null;
  for (const k of tokens){
    if (k.t === "eq"){ cur = null; continue; }
    if (!cur){ cur = { de:"", para:"" }; res.push(cur); }
    if (k.t === "del") cur.de += (cur.de ? " " : "") + k.s; else cur.para += (cur.para ? " " : "") + k.s;
  }
  return res;
}
const COR_SECOES = [["Macroscopia", /^(descri[cç][aã]o )?macrosc[oó]pi(a|ca)$/], ["Microscopia", /^(descri[cç][aã]o )?microsc[oó]pi(a|ca)$/], ["Diagnóstico", /^(diagn[oó]stico|conclus[aã]o)$/], ["Nota", /^(notas?|coment[aá]rios?)$/]];
// Divide o laudo em seções pelo cabeçalho (com ou sem ":" e com texto na mesma linha); o que vem antes é "Texto".
function corretorSecoes(texto){
  const out = {}; let nome = "Texto";
  for (const linha of String(texto || "").replace(/\r/g, "").split("\n")){
    const limpa = linha.replace(/<\/?[bui]>/gi, "").replace(/[*_#]/g, "").trim();
    const m = /^([^:]{3,40}?)\s*(?::\s*(.*))?$/.exec(limpa);
    const alvo = m ? COR_SECOES.find(([, re]) => re.test(fold(m[1]))) : null;
    if (alvo){ nome = alvo[0]; (out[nome] ||= []); if (m[2]) out[nome].push(m[2]); }
    else (out[nome] ||= []).push(linha);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join("\n").trim()]).filter(([, v]) => v));
}
// Análise completa: por seção, tokens do diff e mudanças; totais de palavras tiradas e postas.
function corretorAnalisar(antes, depois){
  const a = corretorSecoes(antes), b = corretorSecoes(depois), secoes = [];
  let rem = 0, add = 0, aprox = false;
  for (const nome of new Set([...Object.keys(a), ...Object.keys(b)])){
    const tokens = corretorDiff(a[nome] || "", b[nome] || ""), mud = corretorMudancas(tokens);
    if (tokens.aproximado) aprox = true;
    rem += tokens.filter(k => k.t === "del").length; add += tokens.filter(k => k.t === "ins").length;
    secoes.push({ nome, tokens, mudancas: mud });
  }
  const ordem = ["Texto", "Macroscopia", "Microscopia", "Diagnóstico", "Nota"];
  secoes.sort((p, q) => ordem.indexOf(p.nome) - ordem.indexOf(q.nome));
  return { secoes, aproximado: aprox, removidas: rem, adicionadas: add, mudancas: secoes.reduce((s, x) => s + x.mudancas.length, 0) };
}

/* ================= Corretor (fase 2b): cola o laudo dela e a versão do preceptor -> diff local, par salvo no db ================= */
// Sem IA obrigatória: o diff é local (16-corretor-nucleo.js). "Ensinar estilo" usa learnFromEdit (regras de estilo do app) se a ponte estiver ligada.
let corPares = [], corSub = false, corAtual = null;   // corAtual = { antes, depois, analise }
const corMsg = (t, k) => { const s = $("corMsg"); s.textContent = t || ""; s.className = "status" + (k ? " " + k : ""); };
function corRenderSaida(an){
  const diff = $("corDiff"), mud = $("corMud"); diff.innerHTML = ""; mud.innerHTML = "";
  if (!an.mudancas){ diff.textContent = "Os dois textos são iguais, palavra por palavra."; $("corSaida").hidden = false; return; }
  const multi = an.secoes.length > 1;
  for (const s of an.secoes){
    if (multi){ const h = document.createElement("h4"); h.textContent = s.nome; diff.append(h); }
    s.tokens.forEach((k, i) => {
      const n = document.createElement(k.t === "del" ? "del" : k.t === "ins" ? "ins" : "span"); n.textContent = k.s; diff.append(n, i < s.tokens.length - 1 ? " " : "");
    });
  }
  const resumo = document.createElement("p"); resumo.className = "hint";
  resumo.textContent = `${an.mudancas} mudança(s): ${an.removidas} palavra(s) tirada(s), ${an.adicionadas} acrescentada(s).` + (an.aproximado ? " Texto muito longo: a comparação foi feita por frase, não por palavra." : ""); mud.append(resumo);
  for (const s of an.secoes) if (s.mudancas.length){
    const h = document.createElement("h4"); h.textContent = `${s.nome} (${s.mudancas.length})`; const ul = document.createElement("ul");
    for (const m of s.mudancas){
      const li = document.createElement("li");
      if (m.de){ const d = document.createElement("del"); d.textContent = m.de; li.append(d); }
      if (m.de && m.para) li.append(" → ");
      if (m.para){ const n = document.createElement("ins"); n.textContent = m.para; li.append(n); }
      ul.append(li);
    }
    mud.append(h, ul);
  }
  $("corSaida").hidden = false;
}
function corComparar(){
  const antes = $("corA").value.trim(), depois = $("corB").value.trim();
  if (!antes || !depois){ corMsg("Cole os dois textos para comparar.", "err"); return; }
  const analise = corretorAnalisar(antes, depois); corAtual = { antes, depois, analise };
  corRenderSaida(analise); $("corSalvar").disabled = !analise.mudancas; $("corEnsinar").disabled = !analise.mudancas;
  corMsg(analise.mudancas ? "" : "Sem diferenças.", analise.mudancas ? "" : "ok");
}
async function corSalvar(){
  if (!corAtual || !corAtual.analise.mudancas) return;
  if (!db){ corMsg("Banco local indisponível: o par não foi salvo.", "err"); return; }
  const { antes, depois, analise } = corAtual, ja = corPares.find(p => p.antes === antes && p.depois === depois);
  const id = ja ? ja.id : crypto.randomUUID(), agora = nowIso();
  try{
    await db.doc("corretor/" + id).set({ antes, depois, secoes: analise.secoes.filter(s => s.mudancas.length).map(s => s.nome), nMudancas: analise.mudancas,
      criadoEm: ja ? ja.criadoEm : agora, atualizadoEm: agora });
    if (typeof sincSoltar === "function") sincSoltar("corretor/" + id);   // salvar o par é pedido explícito: pode seguir para a sincronia (se ligada)
    corMsg("Par salvo.", "ok");
  }catch(e){ corMsg("Não foi possível salvar o par.", "err"); }
}
async function corEnsinar(){
  if (!corAtual) return;
  if (!sample){ corMsg("A ponte local está desligada: ligue-a para a IA aprender o estilo. O diff funciona sem ela.", "err"); return; }
  corMsg("Aprendendo com as correções…"); const antes = rules.length;
  await learnFromEdit(corAtual.antes, corAtual.depois);
  corMsg(rules.length > antes ? `Aprendi ${rules.length - antes} regra(s) de estilo (veja em Configurações).` : "Nenhuma regra geral nova nessas correções.", "ok");
}
function corLista(){
  const ul = $("corLista"); ul.innerHTML = ""; $("corN").textContent = corPares.length ? `(${corPares.length})` : "";
  if (!corPares.length){ const li = document.createElement("li"); li.className = "hint"; li.textContent = "Nenhum par salvo ainda."; ul.append(li); return; }
  for (const p of corPares){
    const li = document.createElement("li"), t = document.createElement("span"), x = document.createElement("button");
    t.textContent = `${(p.atualizadoEm || "").slice(0, 10)} · ${p.nMudancas ?? "?"} mudança(s)${(p.secoes || []).length ? " · " + p.secoes.join(", ") : ""}`;
    x.className = "btn ghost small"; x.type = "button"; x.textContent = "Excluir";
    x.onclick = async e => { e.stopPropagation(); try{ await db.doc("corretor/" + p.id).delete(); }catch(err){} };
    li.onclick = () => { $("corA").value = p.antes; $("corB").value = p.depois; corComparar(); };
    li.append(t, x); ul.append(li);
  }
}
function corAbrir(){
  openModal("corModal");
  if (db && !corSub){
    corSub = true;
    db.collection("corretor").orderBy("atualizadoEm", "desc").limit(100).onSnapshot(snap => { corPares = snap.docs.map(d => ({ id:d.id, ...d.data() })); corLista(); }, () => {});
  } else corLista();
}
$("corComparar").onclick = corComparar;
$("corSalvar").onclick = corSalvar;
$("corEnsinar").onclick = corEnsinar;
$("corLimpar").onclick = () => { $("corA").value = ""; $("corB").value = ""; $("corSaida").hidden = true; $("corSalvar").disabled = true; $("corEnsinar").disabled = true; corAtual = null; corMsg(""); $("corA").focus(); };
for (const id of ["corA", "corB"]) $(id).addEventListener("input", () => { $("corSalvar").disabled = true; $("corEnsinar").disabled = true; });
$("trCorr").onclick = corAbrir;
addEventListener("keydown", e => {
  if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.code === "KeyR" && $("paleta").hidden){ e.preventDefault(); e.stopImmediatePropagation(); corAbrir(); }
}, true);

/* ================= Sincronia: partes puras (caminho, base64, decisão de mesclagem); testadas no smoke (fase 2b) ================= */
// Cada documento vira um arquivo laudos-juju/<coleção>/<id>.json no repo privado de dados (pelo Worker pato-auth).
const sincNomeArquivo = id => [...String(id)].map(c => /[A-Za-z0-9_-]/.test(c) ? c : "~" + c.codePointAt(0).toString(16) + "~").join("");   // ~hex~ por caractere fora de [A-Za-z0-9_-]: seguro e sem colisão
const sincCaminho = (col, id) => "laudos-juju/" + col + "/" + sincNomeArquivo(id) + ".json";
function sincB64(txt){ const b = new TextEncoder().encode(txt); let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
function sincDeB64(b64){ const s = atob(String(b64).replace(/\s+/g, "")), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return new TextDecoder().decode(b); }
// Mescla por documento: vale a versão de maior marca de tempo (empate fica com a local). metaLocal = { t, del } ou undefined.
// Documento local sem marca (nunca sincronizado) ou com t = 0 (sem data real) nunca vence a nuvem.
const sincDecidir = (metaLocal, tRemoto) => (!metaLocal || !Number(metaLocal.t) || Number(tRemoto) > Number(metaLocal.t)) ? "aplicar" : "manter";
// Classes de coleção: "sempre" (máscaras editadas, config, regras digitadas), "texto" (podem trazer trecho de laudo: só com o interruptor ligado) e "nunca" (abas).
const SINC_TEXTO = ["casos", "corretor", "exemplos"];
function sincClasse(col, valor){
  if (col === "abas") return "nunca";
  if (SINC_TEXTO.includes(col) || (col === "regras" && valor && valor.origem === "aprendida")) return "texto";
  return "sempre";
}
const sincPermitido = (col, valor, textoLigado) => { const c = sincClasse(col, valor); return c === "sempre" || (c === "texto" && !!textoLigado); };
// Filtro local (não pega tudo): CPF, datas, números após prontuário/registro/exame/atendimento/convênio e linhas Nome:/Paciente:/Mãe:.
function sincFiltrarTexto(s){
  return String(s)
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "{cpf}")
    .replace(/\b(?:\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/g, "{data}")
    .replace(/\b(prontu[aá]rio|registro|exame|atendimento|conv[eê]nio)(\s*(?:n[ºo°]\.?|n\.|n[uú]mero)?\s*[:\-]?\s*)\d[\d.\-\/]*/gi, "$1$2{num}")
    .replace(/((?:^|\n|<br\s*\/?>|<\/(?:div|p|li|h\d)>)\s*(?:<[^>]+>)*\s*)(nome(?: da m[aã]e| do paciente)?|paciente|m[aã]e)(\s*(?:<\/[^>]+>)*\s*:)(\s*(?:<\/[^>]+>)*)[^\n<]*/gi, "$1$2$3$4 {removido}");
}
const SINC_CHAVES_LIVRES = new Set(["atualizadoEm", "criadoEm", "id", "protocolo", "origem"]);
function sincFiltrarValor(v, chave){
  if (typeof v === "string") return SINC_CHAVES_LIVRES.has(chave) ? v : sincFiltrarTexto(v);
  if (Array.isArray(v)) return v.map(x => sincFiltrarValor(x, chave));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sincFiltrarValor(x, k)]));
  return v;
}
// Conta: o e-mail dono dos dados locais já sincronizados é guardado; outro e-mail não envia nada.
const sincMesmaConta = (dono, email) => !dono || !email || String(dono).trim().toLowerCase() === String(email).trim().toLowerCase();
// Valida a URL do Worker (https com ponto no domínio; http só em localhost/127.0.0.1 quando a página também for local).
function sincUrlWorker(raw, hostPagina){
  try{
    const u = new URL(String(raw || "").trim());
    if (u.username || u.password || u.search || u.hash || u.pathname !== "/") return "";
    if (u.protocol === "https:" && u.hostname.includes(".")) return u.origin;
    if (u.protocol === "http:" && (hostPagina === "127.0.0.1" || hostPagina === "localhost") && (u.hostname === "127.0.0.1" || u.hostname === "localhost")) return u.origin;
  }catch(e){}
  return "";
}

/* ================= Sincronia + login Google (fase 2b) ================= */
// Reaproveita o Worker "pato-auth" do Pato e o repo privado de dados: pasta laudos-juju/ (um .json por documento).
// Sem login o site funciona 100% local. As escritas locais já entram numa fila durável (IndexedDB, chaves "_fila/...") em plataforma.js;
// aqui só se envia a fila, puxa o que mudou na nuvem e mescla por documento (maior marca de tempo vence). Nunca registra conteúdo em log.
const SINC_SESSAO = "laudos_juju_sessao", SINC_SESSAO_PATO = "pato_google_sessao";
const sincPlat = window.laudosPlat;
const SINC_TEXTO_CHAVE = "laudos_juju_sinc_texto", SINC_PARADO = "laudos_juju_parado_ms";
let sincEst = { estado: "local", rodando: false, denovo: false, timer: 0, semeado: false, recusado: "", hora: "", soltos: new Set(), conta: "" };
// Interruptor (desligado por padrão): casos, correções, exemplos e regras aprendidas só vão para a nuvem se ele estiver ligado.
const sincTextoLigado = () => { try{ return localStorage.getItem(SINC_TEXTO_CHAVE) === "1"; }catch(e){ return false; } };
const sincParado = () => Number(localStorage.getItem(SINC_PARADO)) || 300000;   // 5 min parado
// Fechou a aba do caso (ou salvou o par do Corretor): o documento já pode seguir sem esperar os 5 min.
function sincSoltar(path){ sincEst.soltos.add(path); if (sincTextoLigado() && sincSessao()) sincAgendar(500); }
function sincSessao(){
  for (const k of [SINC_SESSAO, SINC_SESSAO_PATO]){   // se ela já entrou no Pato (mesmo endereço), o login vale aqui também
    try{
      const j = JSON.parse(localStorage.getItem(k) || "null"), u = j && sincUrlWorker(j.url, location.hostname);
      if (j && typeof j.sessionToken === "string" && j.sessionToken && u && j.sessionToken !== sincEst.recusado && j.sessionToken !== localStorage.getItem("laudos_juju_ignorar") && !(j.exp && Number(j.exp) <= Date.now() / 1000 + 30)) return { ...j, url: u };
    }catch(e){}
  }
  return null;
}
const SINC_ROTULO = { local: "Local", ok: "Sincronizado", enviando: "Sincronizando", offline: "Offline", erro: "Falhou", expirou: "Entrar de novo", conta: "Outra conta" };
function sincMarcar(estado){
  sincEst.estado = estado;
  const b = $("syncState"); if (!b) return;
  b.dataset.estado = estado; b.querySelector(".sync-txt").textContent = SINC_ROTULO[estado] || estado;
  b.title = estado === "local" ? "Sem login: tudo fica só neste navegador. Clique para entrar com Google e sincronizar." : "Sincronia com a nuvem (clique para detalhes)";
  const info = $("syncInfo"), sess = sincSessao();
  if (info) info.textContent = !sess ? "Você não entrou: o site funciona normalmente, só neste navegador." :
    `Conectada como ${sess.email || "sua conta Google"}. ${estado === "ok" && sincEst.hora ? "Última sincronia às " + sincEst.hora + "." : SINC_ROTULO[estado] + "."}`;
  const bloq = estado === "conta";
  $("syncEntrar").hidden = !!sess; $("syncAgora").hidden = !sess || bloq; $("syncSair").hidden = !sess || bloq; $("syncConta").hidden = !bloq;
  $("syncTexto").checked = sincTextoLigado();
  if (bloq) $("syncContaMsg").textContent = `Esta conta (${sincEst.conta}) é diferente da que sincronizou os dados deste aparelho. Nada foi enviado.`;
}
async function sincApi(sess, caminho, opt = {}){
  const r = await fetch(sess.url + "/gh/pato/contents/" + caminho, {
    ...opt, cache: "no-store", signal: AbortSignal.timeout(60000),
    headers: { Authorization: "Bearer " + sess.sessionToken, Accept: "application/vnd.github+json", ...(opt.body ? { "Content-Type": "application/json" } : {}) }
  });
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { status: r.status });
  return r.json();
}
async function sincLer(sess, arq){
  let txt = "";
  if (arq.content) txt = sincDeB64(arq.content);
  else { const r = await fetch(sess.url + "/gh-raw/pato/" + arq.path, { headers: { Authorization: "Bearer " + sess.sessionToken }, cache: "no-store" }); if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { status: r.status }); txt = await r.text(); }
  try{ const d = JSON.parse(txt); return d && typeof d.id === "string" && Number.isFinite(Number(d.t)) ? d : null; }catch(e){ return null; }
}
async function sincPuxar(sess){
  for (const col of sincPlat.colecoes){
    if (col === "abas" || (sincClasse(col) === "texto" && !sincTextoLigado())) continue;   // abas nunca; texto clínico só com o interruptor
    const lista = await sincApi(sess, "laudos-juju/" + col);
    if (!Array.isArray(lista)) continue;
    for (const f of lista){
      if (!f.name.endsWith(".json")) continue;
      const caminho = "laudos-juju/" + col + "/" + f.name;
      if (await sincPlat.kv.get("_sha/" + caminho) === f.sha) continue;
      const arq = await sincApi(sess, caminho); if (!arq) continue;
      const doc = await sincLer(sess, arq); if (!doc) continue;
      if (sincDecidir(await sincPlat.kv.get("_meta/" + col + "/" + doc.id), doc.t) === "aplicar") await sincPlat.aplicar(col, doc.id, doc.valor, Number(doc.t), doc.del);
      await sincPlat.kv.set("_sha/" + caminho, arq.sha || f.sha);
    }
  }
}
// Ponto único de saída: toda gravação na nuvem passa por aqui. Barra o que a política não permite e filtra o texto clínico (só na cópia enviada).
async function sincPut(sess, col, id, meta, valor, sha){
  if (!sincPermitido(col, valor, sincTextoLigado())) return null;
  const seguro = sincClasse(col, valor) === "texto" ? sincFiltrarValor(valor) : valor;
  const corpo = JSON.stringify({ id, t: meta.t, del: !!meta.del, valor: seguro });
  return sincApi(sess, sincCaminho(col, id), { method: "PUT", body: JSON.stringify({ message: "laudos-juju: " + col, content: sincB64(corpo), branch: "main", ...(sha ? { sha } : {}) }) });
}
async function sincEmpurrar(sess){
  const base = await window.claude.use("db");
  for (const [k] of await sincPlat.kv.lista("_fila/")){
    const path = k.slice(6), col = path.slice(0, path.indexOf("/")), id = path.slice(col.length + 1);
    if (col === "abas"){ await sincPlat.kv.del(k); continue; }   // rascunhos das abas nunca saem deste aparelho
    const meta = await sincPlat.kv.get("_meta/" + path); if (!meta){ await sincPlat.kv.del(k); continue; }
    const snap = meta.del ? null : await base.doc(path).get(), valor = snap && snap.exists ? snap.data() : null, caminho = sincCaminho(col, id);
    if (sincClasse(col, valor) === "texto" && !(sincEst.soltos.has(path) || Date.now() - meta.t >= sincParado())) continue;   // agrupa: um envio por caso (aba fechada ou 5 min parado)
    for (let tent = 0; tent < 4; tent++){
      const sha = await sincPlat.kv.get("_sha/" + caminho);
      try{
        const r = await sincPut(sess, col, id, meta, valor, sha);
        if (r === null) break;   // barrado pela política: continua na fila, sem sair
        await sincPlat.kv.set("_sha/" + caminho, r.content.sha); sincEst.soltos.delete(path);
        const atual = await sincPlat.kv.get("_meta/" + path); if (atual && atual.t === meta.t) await sincPlat.kv.del(k);   // mudou durante o envio? fica na fila
        break;
      }catch(e){
        if (e.status !== 409 && e.status !== 422) throw e;   // conflito de sha: pega a versão da nuvem e decide pela marca de tempo
        const arq = await sincApi(sess, caminho);
        if (!arq){ await sincPlat.kv.del("_sha/" + caminho); continue; }
        await sincPlat.kv.set("_sha/" + caminho, arq.sha);
        const doc = await sincLer(sess, arq);
        if (doc && sincDecidir(meta, doc.t) === "aplicar"){ await sincPlat.aplicar(col, id, doc.valor, Number(doc.t), doc.del); break; }
      }
    }
  }
}
async function sincronizar(){
  if (sincEst.rodando){ sincEst.denovo = true; return; }
  const sess = sincSessao(); if (!sess){ sincMarcar("local"); return; }
  if (navigator.onLine === false){ sincMarcar("offline"); return; }
  sincEst.rodando = true; sincMarcar("enviando");
  try{
    const dono = await sincPlat.kv.get("_dono");   // e-mail dono dos dados locais sincronizados
    if (!dono && sess.email) await sincPlat.kv.set("_dono", String(sess.email).trim().toLowerCase());
    else if (!sincMesmaConta(dono, sess.email)){
      const novo = sincEst.estado !== "conta" || sincEst.conta !== sess.email; sincEst.conta = sess.email; sincMarcar("conta");
      if (novo) openModal("syncModal");
      return;   // nada é puxado nem enviado até ela decidir
    }
    if (!sincEst.semeado){ await sincPlat.semear(); sincEst.semeado = true; }
    await sincPuxar(sess); await sincEmpurrar(sess);
    const d = new Date(); sincEst.hora = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); sincMarcar("ok");
  }catch(e){
    if (e && e.status === 401){ sincEst.recusado = sess.sessionToken; try{ localStorage.removeItem(SINC_SESSAO); }catch(_){} sincMarcar("expirou"); }
    else sincMarcar(navigator.onLine === false || e instanceof TypeError ? "offline" : "erro");
  }finally{
    sincEst.rodando = false;
    if (sincEst.denovo){ sincEst.denovo = false; sincAgendar(1500); }
  }
}
function sincAgendar(ms){ clearTimeout(sincEst.timer); sincEst.timer = setTimeout(sincronizar, ms); }
const sincMsg = (t, k) => { const s = $("syncMsg"); s.textContent = t || ""; s.className = "status" + (k ? " " + k : ""); };
const sincLimparSin = () => { try{ for (const k of Object.keys(localStorage)) if (k.startsWith("sin.")) localStorage.removeItem(k); }catch(e){} };   // rascunhos e preferências locais do app
function sincEncerrar(){
  try{
    localStorage.removeItem(SINC_SESSAO); localStorage.removeItem("laudos_juju_acesso");
    const resto = sincSessao(); if (resto) localStorage.setItem("laudos_juju_ignorar", resto.sessionToken);   // sessão do Pato: não é apagada, só ignorada aqui
  }catch(e){}
  sincEst.conta = ""; sincMsg(""); sincMarcar("local");
  location.reload();   // volta à tela de entrada
}
async function sincApagarTudo(){
  await sincPlat.apagarLocal(); sincLimparSin();
  try{ localStorage.removeItem(SINC_SESSAO); localStorage.removeItem("laudos_juju_acesso"); const resto = sincSessao(); if (resto) localStorage.setItem("laudos_juju_ignorar", resto.sessionToken); }catch(e){}
  location.reload();
}
const sincCaixas = (conta, sair) => { $("syncContaBox").hidden = !conta; $("syncContaBtns").hidden = !!conta; $("syncSairBox").hidden = !sair; };
async function sincBackup(){
  const d = await window.claude.use("downloads");
  await d.save({ filename: "laudos-juju-backup-" + new Date().toISOString().slice(0, 10) + ".json", data: await sincPlat.exportar() });
}
async function sincSubstituir(comBackup){
  const email = sincEst.conta;
  try{
    if (comBackup) await sincBackup();
    await sincPlat.apagarLocal(); sincLimparSin();
    if (email) await sincPlat.kv.set("_dono", String(email).trim().toLowerCase());
    location.reload();   // recomeça já com a conta nova; a sincronia puxa os dados da nuvem
  }catch(e){ sincMsg("Não foi possível substituir os dados. Nada foi apagado se o backup falhou.", "err"); }
}
$("syncSair").onclick = () => { $("syncSairBox").hidden = false; };
$("syncSairManter").onclick = () => { $("syncSairBox").hidden = true; sincEncerrar(); };
$("syncSairApagar").onclick = async () => {
  if (!confirm("Apagar deste aparelho todos os casos, regras, máscaras editadas e configurações (inclusive o que ainda não foi enviado)? Não dá para desfazer.")) return;
  await sincApagarTudo();   // apaga antes de sair; o recarregamento leva à tela de entrada
};
$("syncSairVoltar").onclick = () => { $("syncSairBox").hidden = true; };
$("syncUsarNuvem").onclick = () => sincCaixas(true, false);
$("syncContaVoltar").onclick = () => sincCaixas(false, false);
$("syncSubBackup").onclick = () => sincSubstituir(true);
$("syncSubSem").onclick = () => sincSubstituir(false);
$("syncContaCancelar").onclick = () => { sincCaixas(false, false); sincEncerrar(); closeModal("syncModal"); };
$("syncTexto").onchange = e => { try{ localStorage.setItem(SINC_TEXTO_CHAVE, e.target.checked ? "1" : "0"); }catch(_){} if (sincSessao()) sincAgendar(300); };$("syncState").onclick = () => { sincCaixas(false, false); sincMarcar(sincEst.estado); openModal("syncModal"); };
$("syncEntrar").onclick = () => location.reload();   // o login é feito na tela de entrada (entrada.js)
$("syncAgora").onclick = () => { sincMsg(""); sincronizar(); };
sincPlat.aoMudar(() => { if (sincSessao()) sincAgendar(2000); });
setInterval(() => { if (document.visibilityState === "visible" && sincSessao()) sincronizar(); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && sincSessao()) sincronizar(); });
addEventListener("online", () => sincAgendar(500));
addEventListener("offline", () => { if (sincSessao()) sincMarcar("offline"); });
sincMarcar("local");
sincAgendar(1500);
