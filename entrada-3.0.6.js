/* Tela de entrada do Laudos Juju. Só o Worker decide quem tem acesso (rota /laudos-juju/acesso, resposta sim/não);
   nenhum e-mail fica no código. O app, o banco local e os scripts só são montados/lidos depois de a sessão ser aceita. */
(() => {
  "use strict";
  document.getElementById("entradaDemora").remove();   // este arquivo chegou: o aviso de demora não é mais preciso
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
  const K = { sessao: "laudos_juju_sessao", pato: "pato_google_sessao", worker: "laudos_juju_worker", acesso: "laudos_juju_acesso", ignorar: "laudos_juju_ignorar" };
  const PADRAO = "https://pato-auth.artur123452010.workers.dev";   // URL pública do Worker (a mesma do Pato)
  const $ = id => document.getElementById(id);
  const ls = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const lsSet = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
  const lsDel = k => { try{ localStorage.removeItem(k); }catch(e){} };
  function urlOk(raw){
    try{
      const u = new URL(String(raw || "").trim());
      if (u.username || u.password || u.search || u.hash || u.pathname !== "/") return "";
      if (u.protocol === "https:" && u.hostname.includes(".")) return u.origin;
      if (u.protocol === "http:" && (location.hostname === "127.0.0.1" || location.hostname === "localhost") && (u.hostname === "127.0.0.1" || u.hostname === "localhost")) return u.origin;
    }catch(e){}
    return "";
  }
  const worker = () => urlOk(ls(K.worker)) || PADRAO;
  // Sessão guardada: a do próprio site ou a do Pato (mesma origem e mesmo Worker); só vale depois de o Worker confirmar o acesso.
  function guardada(){
    for (const k of [K.sessao, K.pato]){
      try{
        const j = JSON.parse(ls(k) || "null"), u = j && urlOk(j.url);
        if (!j || typeof j.sessionToken !== "string" || !j.sessionToken || !u || j.sessionToken === ls(K.ignorar)) continue;
        return { ...j, url: u, chave: k, venceu: !(Number(j.exp) > Date.now() / 1000 + 30) };
      }catch(e){}
    }
    return null;
  }
  function mostrar(estado, texto){
    const t = {
      verificando: "Verificando acesso…", login: "Entre com a sua conta Google para continuar.",
      recusada: "Esta conta não tem acesso.", offline: "Sem internet. Entre quando estiver conectada."
    };
    $("entradaTxt").textContent = texto || t[estado] || "";
    $("entradaEntrar").hidden = !(estado === "login");
    $("entradaTrocar").hidden = !(estado === "recusada");
    $("entradaRepetir").hidden = !(estado === "offline");
    if (estado !== "login" && estado !== "recusada") $("entradaGoogle").innerHTML = "";
  }
  const msg = (t, erro) => { const s = $("entradaMsg"); s.textContent = t || ""; s.className = "status" + (erro ? " err" : ""); };
  const carregar = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = () => no(new Error("Não foi possível carregar " + src)); document.body.append(s); });
  async function montar(){
    // os arquivos levam a versão no nome: ou vêm todos da mesma, ou o app não abre
    const tpl = $("appTpl"), entrada = $("entrada"), montado = [...tpl.content.cloneNode(true).childNodes];
    try{
      await carregar("plataforma-3.0.6.js");
      $("protosDefault").before(...montado); entrada.remove();
      await carregar("app-3.0.6.js"); tpl.remove();
    }catch(e){ montado.forEach(n => n.remove()); if (!entrada.isConnected) document.body.prepend(entrada); mostrar("offline", "Uma parte do site não chegou. Confira a internet e tente de novo."); }
  }
  async function verificar(s){
    const r = await fetch(s.url + "/laudos-juju/acesso", { headers: { Authorization: "Bearer " + s.sessionToken }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (r.status === 401) return "login";
    if (!r.ok) throw new Error("indisponível");
    return (await r.json().catch(() => ({}))).acesso === true ? "ok" : "negado";
  }
  function recusar(s){
    if (s && s.chave === K.sessao) lsDel(K.sessao); else if (s) lsSet(K.ignorar, s.sessionToken);   // a sessão do Pato não é apagada: só ignorada aqui
    lsDel(K.acesso); mostrar("recusada"); msg("");
  }
  async function aceitar(s){ lsSet(K.acesso, JSON.stringify({ token: s.sessionToken, em: Date.now() })); await montar(); }
  async function iniciar(){
    mostrar("verificando");
    const s = guardada();
    if (!s){ navigator.onLine === false ? mostrar("offline") : mostrar("login"); return; }
    if (s.venceu){
      if (navigator.onLine === false){ mostrar("offline", "Sessão vencida e sem internet. Conecte-se para entrar de novo."); return; }
      if (s.chave === K.sessao) lsDel(K.sessao); else lsSet(K.ignorar, s.sessionToken);
      mostrar("login"); return;
    }
    let r;
    try{ r = await verificar(s); }
    catch(e){   // sem rede (ou Worker fora do ar): abre só se este aparelho já teve acesso confirmado com ESTA sessão ainda válida
      let c = null; try{ c = JSON.parse(ls(K.acesso) || "null"); }catch(_){}
      if (c && c.token === s.sessionToken) await montar(); else mostrar("offline");
      return;
    }
    if (r === "ok") await aceitar(s);
    else if (r === "negado") recusar(s);
    else { if (s.chave === K.sessao) lsDel(K.sessao); else lsSet(K.ignorar, s.sessionToken); mostrar("login"); }
  }
  /* login Google (Google Identity Services, carregado só ao clicar) */
  let gsi = null;
  function carregarGsi(){
    if (window.google?.accounts?.id) return Promise.resolve(window.google);
    return gsi || (gsi = new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
      s.onload = () => window.google?.accounts?.id ? ok(window.google) : no(new Error("Login do Google indisponível."));
      s.onerror = () => { gsi = null; no(new Error("Sem rede para carregar o login do Google.")); };
      document.head.append(s);
    }));
  }
  async function preparar(){
    const w = worker(); msg("Preparando o login com Google…");
    try{
      const cfg = await (await fetch(w + "/auth/config", { cache: "no-store" })).json().catch(() => ({}));
      if (!cfg.googleEnabled || !cfg.googleClientId){ msg("O servidor ainda não está configurado para o login Google.", true); return; }
      const g = await carregarGsi();
      g.accounts.id.initialize({ client_id: cfg.googleClientId, use_fedcm_for_button: true, use_fedcm_for_prompt: true, itp_support: true, callback: async resp => {
        if (!resp?.credential){ msg("Login cancelado.", true); return; }
        msg("Validando a conta…");
        try{
          const r = await fetch(w + "/auth/google", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ credential: resp.credential, compartilhado: false }), cache: "no-store" });
          const j = await r.json().catch(() => ({}));
          if (r.status === 401 || r.status === 403){ mostrar("recusada"); msg(""); return; }
          if (!r.ok || !j.sessionToken){ msg(j.erro || "Não foi possível entrar (" + r.status + ").", true); return; }
          const s = { sessionToken: String(j.sessionToken), email: String(j.email || ""), exp: Number(j.exp) || 0, url: w };
          const veredito = await verificar({ ...s, chave: K.sessao });
          if (veredito !== "ok"){ mostrar("recusada"); msg(""); return; }   // não guarda a sessão de quem não tem acesso
          lsSet(K.sessao, JSON.stringify(s)); lsDel(K.ignorar);
          await aceitar(s);
        }catch(e){ msg("Não foi possível validar a conta. Verifique a conexão.", true); }
      } });
      $("entradaGoogle").innerHTML = ""; g.accounts.id.renderButton($("entradaGoogle"), { theme: "outline", size: "large", text: "signin_with", locale: "pt-BR" });
      $("entradaEntrar").hidden = true; msg("");
    }catch(e){ msg(e?.message || "Não foi possível conectar ao servidor.", true); }
  }
  $("entradaEntrar").onclick = preparar;
  $("entradaTrocar").onclick = () => { try{ window.google?.accounts?.id?.disableAutoSelect?.(); }catch(e){} mostrar("login"); preparar(); };
  $("entradaRepetir").onclick = () => location.reload();
  iniciar();
})();
