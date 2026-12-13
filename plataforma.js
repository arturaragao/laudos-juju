/* Capacidades locais do Laudos Juju: substitui o runtime do claude.ai (window.claude.use) por
   db (IndexedDB), sample (ponte local 127.0.0.1:47831) e downloads. Adaptado do 00-plataforma do site Laudos.
   Fase 1: sem voz, Notion, TASY, PACS, Worker nem login Google. */
(() => {
  "use strict";
  const COLS = ["protocolos", "exemplos", "regras", "casos", "config", "corretor", "abas"];
  const PONTE = "http://127.0.0.1:47831";
  const listeners = new Set();
  const clone = value => value === undefined ? undefined : structuredClone(value);
  const ready = new Promise((resolve, reject) => {
    const req = indexedDB.open("laudos-juju", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("documentos");
    req.onsuccess = () => {
      req.result.onversionchange = () => req.result.close();
      resolve(req.result);
    };
    req.onerror = () => reject(new Error("Não foi possível abrir o banco local. Permita o armazenamento neste navegador."));
    req.onblocked = () => reject(new Error("Feche outras abas do Laudos Juju para abrir o banco local."));
  });
  async function transaction(mode, action){
    const connection = await ready;
    return new Promise((resolve, reject) => {
      const tx = connection.transaction("documentos", mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onerror = tx.onabort = () => reject(tx.error || new Error("Não foi possível salvar no banco local."));
      try{ result = action(tx.objectStore("documentos")); }
      catch(e){ tx.abort(); reject(e); }
    });
  }
  async function readAll(){
    let keys, values;
    await transaction("readonly", store => {
      store.getAllKeys().onsuccess = e => keys = e.target.result;
      store.getAll().onsuccess = e => values = e.target.result;
    });
    return keys.map((key, i) => [key, values[i]]);
  }
  const docSnapshot = (id, value) => ({ id, exists: value !== undefined, data: () => clone(value) });
  function checkCol(col){
    if (!COLS.includes(col)) throw new Error("Coleção local desconhecida.");
  }
  async function notify(col){
    await Promise.all([...listeners].filter(s => !col || s.col === col).map(s => s.emit()));
  }
  function query(col, filters = [], order = null, maximum = null){
    checkCol(col);
    const get = async () => {
      let rows = (await readAll()).filter(([key]) => key.startsWith(col + "/"))
        .map(([key, value]) => docSnapshot(key.slice(col.length + 1), value));
      for (const [field, op, value] of filters) rows = rows.filter(d => {
        const x = d.data()[field];
        return op === "<" ? x < value : op === ">" ? x > value : x === value;
      });
      if (order) rows.sort((a, b) => {
        const x = a.data()[order[0]] ?? "", y = b.data()[order[0]] ?? "";
        return (x < y ? -1 : x > y ? 1 : a.id.localeCompare(b.id)) * (order[1] === "desc" ? -1 : 1);
      });
      if (maximum !== null) rows = rows.slice(0, maximum);
      return { docs: rows, size: rows.length, empty: !rows.length };
    };
    return {
      get,
      where(field, op, value){
        if (!["<", ">", "=="].includes(op)) throw new Error("Filtro local não suportado.");
        return query(col, [...filters, [field, op, value]], order, maximum);
      },
      orderBy: (field, dir) => query(col, filters, [field, dir], maximum),
      limit: n => query(col, filters, order, n),
      async add(value){ const id = crypto.randomUUID(); await db.doc(col + "/" + id).set(value); return { id }; },
      onSnapshot(callback, onError = () => {}){
        let active = true;
        const sub = { col, async emit(){
          try{ const snapshot = await get(); if (active) callback(snapshot); }
          catch(e){ if (active) onError(e); }
        } };
        listeners.add(sub); sub.emit();
        return () => { active = false; listeners.delete(sub); };
      }
    };
  }
  // Sincronia (fase 2b): toda escrita local grava, na mesma transação, a marca de tempo (_meta) e o pedido de envio (_fila).
  // Chaves que começam com "_" não são documentos de coleção; só o módulo de sincronia as usa (laudosPlat.kv).
  const ouvintesMudanca = new Set();
  const marcar = (store, path, apagado) => { const t = Date.now(); store.put({ t, del: apagado }, "_meta/" + path); store.put({ t }, "_fila/" + path); };
  const mudou = (col, id) => { for (const fn of ouvintesMudanca) try{ fn(col, id); }catch(_){} };
  const db = {
    collection: col => query(col),
    doc(path){
      const [col, id, extra] = path.split("/"); checkCol(col);
      if (!id || extra !== undefined) throw new Error("Identificador local inválido.");
      const write = async (value, merge, update = false) => {
        await transaction("readwrite", store => {
          if (!merge){ store.put(clone(value), path); marcar(store, path, false); return; }
          store.get(path).onsuccess = e => {
            if (update && e.target.result === undefined){ e.target.transaction.abort(); return; }
            store.put({ ...e.target.result, ...clone(value) }, path); marcar(store, path, false);
          };
        });
        await notify(col); mudou(col, id);
      };
      return {
        async get(){
          let value;
          await transaction("readonly", store => { store.get(path).onsuccess = e => value = e.target.result; });
          return docSnapshot(id, value);
        },
        set: (value, options) => write(value, options?.merge),
        update: value => write(value, true, true),
        async delete(){
          await transaction("readwrite", store => { store.delete(path); marcar(store, path, true); });
          await notify(col); mudou(col, id);
        }
      };
    }
  };
  // IA pela ponte local (sem API paga). Se a ponte estiver desligada, o app mostra um aviso amigável.
  const erroPonte = () => {
    const err = new Error("Ponte local indisponível. Abra a ponte em 127.0.0.1:47831 para usar a IA; o resto do site funciona normalmente.");
    err.code = "ponte_indisponivel"; return err;
  };
  async function chamarPonte(texto, options, controller){
    const pedir = rota => fetch(PONTE + "/" + rota, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texto, modelTier: options.modelTier || "balanced",
        ...(options.modelo ? { modelo: options.modelo } : {}),
        ...(rota === "ia2" && options.modo === "delta" ? { modo: "delta", laudo: options.laudo } : {}) }), signal: controller.signal
    });
    let response = await pedir("ia2");
    if (response.status === 404) response = await pedir("ia");
    if (!response.ok){
      let detalhe = "";
      try{ const j = await response.json(); if (j && typeof j.erro === "string") detalhe = j.erro.trim(); }catch(_){}
      const err = new Error(detalhe || `A ponte local respondeu com erro (HTTP ${response.status}).`);
      err.code = response.status === 504 ? "ia_timeout" : "ia_erro";
      err.tempo = response.status === 504; err.status = response.status;
      throw err;
    }
    const result = await response.json();
    const text = typeof result === "string" ? result : (result.text ?? result.texto);
    if (typeof text !== "string" || !text.trim()){
      const err = new Error("Resposta vazia da ponte local.");
      err.code = "empty_completion"; throw err;
    }
    options.onText?.({ text });
    return { text, modo: result.modo, truncated: Boolean(result.truncated), motor: result.motor || "claude", modelo: result.modelo || "", aviso: result.aviso || "" };
  }
  async function sample(input, options = {}){
    const texto = typeof input === "string" ? input : input.map(m => `${m.role}: ${m.content}`).join("\n\n");
    const controller = new AbortController();
    let timedOut = false;
    const abort = () => controller.abort();
    options.signal?.addEventListener("abort", abort, { once: true });
    if (options.signal?.aborted) abort();
    const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : 95000;
    const timeout = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    try{
      return await chamarPonte(texto, options, controller);
    }catch(e){
      if (options.signal?.aborted){
        const err = new Error("Pedido cancelado."); err.name = "AbortError"; err.code = "cancelled"; throw err;
      }
      if (timedOut){
        const err = new Error(`A IA demorou mais de ${Math.round(timeoutMs / 1000)} s e foi cancelada. Tente novamente.`);
        err.code = "ia_timeout"; err.tempo = true; throw err;
      }
      if (e && (e.code === "ia_timeout" || e.code === "ia_erro" || e.code === "empty_completion")) throw e;
      throw erroPonte();
    }finally{ clearTimeout(timeout); options.signal?.removeEventListener("abort", abort); }
  }
  sample.json = async (input, options) => {
    const { text } = await sample(input, options);
    try{ return JSON.parse(text.replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "")); }
    catch(e){ throw new Error("A ponte local devolveu JSON inválido. Tente novamente."); }
  };
  async function ponteLigada(){
    const c = new AbortController(), t = setTimeout(() => c.abort(), 1500);
    try{ await fetch(PONTE + "/", { mode: "no-cors", signal: c.signal }); return true; }
    catch(_){ return false; }
    finally{ clearTimeout(t); }
  }
  const chaveKv = k => { if (typeof k !== "string" || !k.startsWith("_")) throw new Error("Chave interna inválida."); return k; };
  window.laudosPlat = {
    colecoes: [...COLS],
    aoMudar(fn){ ouvintesMudanca.add(fn); return () => ouvintesMudanca.delete(fn); },
    kv: {
      async get(k){ chaveKv(k); let v; await transaction("readonly", s => { s.get(k).onsuccess = e => v = e.target.result; }); return clone(v); },
      set: (k, v) => transaction("readwrite", s => { s.put(clone(v), chaveKv(k)); }),
      del: k => transaction("readwrite", s => { s.delete(chaveKv(k)); }),
      async lista(prefixo){ chaveKv(prefixo); return (await readAll()).filter(([k]) => k.startsWith(prefixo)); }
    },
    // Cópia de segurança de todos os documentos locais (JSON), para baixar antes de trocar de conta.
    async exportar(){
      const docs = {}; for (const [k, v] of await readAll()) if (COLS.some(c => k.startsWith(c + "/"))) docs[k] = v;
      return JSON.stringify({ app: "laudos-juju", exportadoEm: new Date().toISOString(), docs }, null, 1);
    },
    // Apaga tudo deste aparelho (documentos, marcas, fila e controles de sincronia).
    async apagarLocal(){ await transaction("readwrite", s => { s.clear(); }); await notify(); },
    // Grava um documento vindo da nuvem, sem pedir reenvio e sem acionar o aoMudar.
    async aplicar(col, id, valor, t, apagado){
      checkCol(col); const path = col + "/" + id;
      await transaction("readwrite", s => {
        if (apagado) s.delete(path); else s.put(clone(valor), path);
        s.put({ t, del: !!apagado }, "_meta/" + path); s.delete("_fila/" + path);
      });
      await notify(col);
    },
    // Documentos criados antes da sincronia (sem marca de tempo) entram na fila de envio. Sem data real no documento, t = 0: nunca vencem a nuvem.
    async semear(){
      const todos = await readAll(), metas = new Set(todos.filter(([k]) => k.startsWith("_meta/")).map(([k]) => k.slice(6)));
      const novos = todos.filter(([k]) => COLS.some(c => k.startsWith(c + "/")) && !metas.has(k));
      if (!novos.length) return 0;
      await transaction("readwrite", s => { for (const [k, v] of novos){ const t = Date.parse(v?.atualizadoEm || v?.criadoEm || "") || 0; s.put({ t, del: false }, "_meta/" + k); s.put({ t }, "_fila/" + k); } });
      return novos.length;
    }
  };
  const downloads = { async save({ filename, data, mimeType = "application/json" }){
    const url = URL.createObjectURL(new Blob([data], { type: mimeType }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename;
    document.body.append(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } };
  window.claude = { async use(name){
    if (name === "db"){ await ready; return db; }
    if (name === "sample") return (await ponteLigada()) ? sample : null; // null: o app mostra "ponte local desligada"
    if (name === "downloads") return downloads;
    return null;
  } };
})();
