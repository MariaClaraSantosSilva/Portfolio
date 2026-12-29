/* Lógica do portfólio. Conteúdo e links ficam em config.js. */
(() => {
  const C = window.CONFIG, U = C.ui, icone = window.icone;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const FASES = Object.keys(U.abas);
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

  /* localStorage pode estar bloqueado (modo privado, file://) */
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const ler = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

  let lang = ler("mc-lang") === "en" ? "en" : "pt";
  let som = ler("mc-som") === "1";
  let fase = "start", filtro = "todos", opcao = 0;

  const t = (x) => (x && typeof x === "object" ? x[lang] : x) ?? "";
  const e = (x) => String(t(x)).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const sprite = (n) => `assets/sprites/${n}.png`;
  const externo = `target="_blank" rel="noopener"`;
  const novaAba = () => `<span class="sr"> ${e(U.novaAba)}</span>`;

  /* ---------- Som (desligado por padrão) ---------- */
  let audio;
  function bip(freq, dur = 0.05, vol = 0.03) {
    if (!som) return;
    audio ??= new AudioContext();
    audio.resume();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "square"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + dur);
  }

  /* ---------- Caixa de diálogo com efeito de digitação ---------- */
  const fala = $("#fala"), falaTexto = $("#fala-texto"), falaBotao = $("#fala-botao");
  let falaAtual = C.falas.start, timer = 0;

  function mostrarAte(n) {
    const txt = t(falaAtual.texto), resto = document.createElement("span");
    resto.className = "resto"; resto.textContent = txt.slice(n); // reserva o espaço: o texto não pula de linha
    falaTexto.replaceChildren(txt.slice(0, n), resto);
  }
  function terminar() {
    clearInterval(timer); timer = 0;
    mostrarAte(t(falaAtual.texto).length);
    falaBotao.textContent = t(U.repetir);
  }
  function dizer(f) {
    clearInterval(timer);
    falaAtual = f;
    const img = $("#fala-sprite");
    img.src = sprite(f.sprite);
    img.classList.remove("pulo"); void img.offsetWidth; img.classList.add("pulo");
    $("#fala-sr").textContent = t(f.texto);
    if (semMovimento.matches) return terminar();
    falaBotao.textContent = t(U.pular);
    let n = 0;
    const total = t(f.texto).length;
    mostrarAte(0);
    timer = setInterval(() => {
      if (++n >= total) return terminar();
      mostrarAte(n);
      if (n % 3 === 0) bip(520 + (n % 5) * 30, 0.03, 0.015);
    }, 24);
  }
  const pularOuRepetir = () => (timer ? terminar() : dizer(falaAtual));
  falaBotao.onclick = pularOuRepetir;

  /* ---------- Topo: HUD + fases ---------- */
  function renderTopo() {
    const p = C.perfil, pct = Math.round((p.periodoAtual / p.totalPeriodos) * 100);
    const xp = t(U.xp).replace("{a}", p.periodoAtual).replace("{b}", p.totalPeriodos);
    $("#top").innerHTML = `
      <div class="hud">
        <img class="hud-avatar" src="${sprite("avatar")}" alt="" width="48" height="48">
        <div class="hud-xp">
          <p class="hud-nome"><b>${e(p.nome)}</b> <span>LV ${p.periodoAtual}</span></p>
          <div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${p.totalPeriodos}" aria-valuenow="${p.periodoAtual}" aria-label="${e(xp)}" aria-valuetext="${e(xp)}"><i style="width:${pct}%"></i></div>
          <p class="hud-legenda" aria-hidden="true">${e(xp)}</p>
        </div>
        <p class="hud-status"><i aria-hidden="true"></i>${e(p.status)}</p>
        <div class="hud-botoes">
          <button class="btn mini" type="button" id="btn-som" aria-pressed="${som}">${e(U.som)}: ${e(som ? U.ligado : U.desligado)}</button>
          <button class="btn mini idioma" type="button" id="btn-lang" aria-label="${e(U.trocarIdioma)}"><b class="${lang === "pt" ? "on" : ""}">PT</b><b class="${lang === "en" ? "on" : ""}">EN</b></button>
        </div>
      </div>
      <nav class="fases" aria-label="${e(U.fases)}">
        ${FASES.map((f) => `<a href="#${f}" ${f === fase ? 'aria-current="page"' : ""}><b>${e(U.abas[f].nome)}</b><small>${e(U.abas[f].fase)}</small></a>`).join("")}
      </nav>`;
    $("#btn-som").onclick = () => { som = !som; guardar("mc-som", som ? "1" : "0"); renderTopo(); $("#btn-som").focus(); bip(880, 0.12); };
    $("#btn-lang").onclick = () => { lang = lang === "pt" ? "en" : "pt"; guardar("mc-lang", lang); bip(660, 0.08); renderTudo(); $("#btn-lang").focus(); };
  }

  const janela = (titulo, corpo, cor = "") =>
    `<section class="janela ${cor}"><header><h2>${e(titulo)}</h2><i aria-hidden="true"></i></header><div class="janela-corpo">${corpo}</div></section>`;
  const chips = (lista) => (lista.length ? `<ul class="chips">${lista.map((s) => `<li>${e(s)}</li>`).join("")}</ul>` : "");

  /* ---------- Fase 1: Start ---------- */
  function renderStart() {
    const p = C.perfil, cv = t(C.links.curriculo);
    const missoes = C.missoes.map((m) => `
      <li class="${m.principal ? "principal" : ""}">
        <span class="selo">${e(m.principal ? U.principal : U.secundaria)}</span>
        <h3>${e(m.nome)}</h3><p>${e(m.desc)}</p>
      </li>`).join("");
    const stack = C.stack.map((s, i) => `
      <li><button type="button" class="hp" aria-describedby="dica-${i}">
          <span class="hp-nome">${e(s.nome)}</span>
          <span class="hp-barra" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= s.nivel ? "on" : ""}"></i>`).join("")}</span>
          <span class="sr">${e(U.nivel)} ${s.nivel}/5</span>
        </button>
        <span class="dica" role="tooltip" id="dica-${i}"><b>${e(U.nivel)} ${s.nivel}/5: ${e(C.niveis[s.nivel])}</b>${e(s.uso)}</span></li>`).join("");

    $("#fase-start").innerHTML = `
      <div class="hero">
        <div class="hero-texto">
          <h1><span>${e(p.nome)}</span> <small>${e(p.sobrenome)}</small></h1>
          <p class="chamada">${e(p.chamada)}</p>
          <p class="resumo">${e(p.resumo)}</p>
          <div class="acoes">
            <a class="btn rosa" href="#quests">${e(U.verProjetos)}</a>
            ${cv ? `<a class="btn" href="${e(cv)}" download>${e(U.baixarCv)}</a>` : ""}
            <a class="btn" href="#save">${e(U.falarComigo)}</a>
          </div>
        </div>
        <div class="console" role="group" aria-label="${e(U.console)}">
          <div class="tela-cima"><div class="cena" data-fala>${icone("nuvem", "n1")}${icone("nuvem", "n2")}${icone("nuvem", "n3")}</div></div>
          <div class="dobra" aria-hidden="true"></div>
          <div class="console-base">
            <div class="dpad">
              <button type="button" data-tecla="cima" aria-label="${e(U.cima)}"></button>
              <button type="button" data-tecla="baixo" aria-label="${e(U.baixo)}"></button>
            </div>
            <div class="tela-baixo">${C.perguntas.map((q, i) => `<button type="button" data-opcao="${i}">${e(q.pergunta)}</button>`).join("")}</div>
            <div class="ab">
              <button type="button" data-tecla="b" aria-label="${e(U.botaoB)}">B</button>
              <button type="button" data-tecla="a" aria-label="${e(U.botaoA)}">A</button>
            </div>
          </div>
        </div>
      </div>
      <div class="duas">
        ${janela(U.focoTitulo, `<ul class="missoes">${missoes}</ul>`, "pessego")}
        ${janela(U.stackTitulo, `<p class="nota">${e(U.stackDica)}</p><ul class="stack">${stack}</ul>`, "lavanda")}
      </div>`;

    const marcar = (i) => {
      opcao = (i + C.perguntas.length) % C.perguntas.length;
      $$("[data-opcao]").forEach((b, n) => b.classList.toggle("sel", n === opcao));
    };
    const confirmar = () => {
      const q = C.perguntas[opcao];
      bip(740, 0.07);
      if (q.ir) location.hash = q.ir; else dizer(q);
    };
    const teclas = { cima: () => marcar(opcao - 1), baixo: () => marcar(opcao + 1), a: confirmar, b: pularOuRepetir };
    $$("[data-opcao]").forEach((b, i) => (b.onclick = () => { marcar(i); confirmar(); }));
    $$("[data-tecla]").forEach((b) => (b.onclick = () => { bip(440); teclas[b.dataset.tecla](); }));
    marcar(opcao);
  }

  /* ---------- Fase 2: Quests ---------- */
  const abre = (p) => p.demo || p.simulador;
  const botaoAbrir = (p) => (abre(p) ? `<button class="btn rosa" type="button" data-abrir="${p.id}">${e(p.jogo ? U.jogar : U.abrirProjeto)}<span class="sr">: ${e(p.nome)}</span></button>` : "");
  const linkCodigo = (p) => (p.repo
    ? `<a class="discreto" href="${e(p.repo)}" ${externo}>${e(U.repo)}${novaAba()}</a>`
    : p.codigos.length ? `<span class="discreto">${e(U.repoBreve)}</span>` : "");
  const doFiltro = (id) => C.projetos.filter((p) => id === "todos" || p.tags.includes(id));

  function renderQuests() {
    $("#fase-quests").innerHTML = `
      <h1 class="titulo">${e(U.questsTitulo)}</h1>
      <div data-fala></div>
      <div class="filtros" role="group" aria-label="${e(U.filtrar)}">
        ${C.filtros.map((f) => `<button class="btn mini" type="button" data-filtro="${f.id}" aria-pressed="${f.id === filtro}">${e(f.nome)} <span>${doFiltro(f.id).length}</span></button>`).join("")}
      </div>
      <ul class="quests">${doFiltro(filtro).map((p) => `
        <li class="quest">
          <div class="quest-capa">${icone(p.icone)}</div>
          <div class="quest-corpo">
            <span class="selo">${e(p.status)}</span>
            <h2>${e(p.nome)}</h2>
            <p>${e(p.resumo)}</p>
            ${chips(p.skills.slice(0, 5))}
            <div class="acoes">
              ${botaoAbrir(p)}
              <button class="btn ${abre(p) ? "" : "rosa"}" type="button" data-projeto="${p.id}">${e(U.verDetalhes)}<span class="sr">: ${e(p.nome)}</span></button>
            </div>
          </div>
        </li>`).join("")}</ul>`;
    $$("[data-filtro]").forEach((b) => (b.onclick = () => {
      filtro = b.dataset.filtro; bip(600);
      guardarFala(); renderQuests(); colocarFala();
      $(`[data-filtro="${filtro}"]`).focus();
    }));
    ligarProjetos($("#fase-quests"));
  }
  function ligarProjetos(el) {
    $$("[data-projeto]", el).forEach((b) => (b.onclick = () => abrirProjeto(b.dataset.projeto)));
    $$("[data-abrir]", el).forEach((b) => (b.onclick = () => rodarProjeto(b.dataset.abrir)));
  }

  /* ---------- Modal do projeto ---------- */
  const modal = $("#modal");
  let rodando = false; // projeto aberto: clique fora não descarta o progresso

  function montarModal(p, corpo, classe = "") {
    guardarFala();
    modal.className = `modal ${classe}`;
    modal.innerHTML = `
      <header class="modal-topo"><h2 id="modal-titulo">${e(p.nome)}</h2><button class="btn mini" type="button" id="modal-fechar">${e(U.fechar)}</button></header>
      <div class="modal-corpo"><div data-fala></div>${corpo}</div>`;
    $("#modal-fechar").onclick = () => modal.close();
    $("[data-fala]", modal).append(fala);
    ligarProjetos(modal);
    if (modal.open) $("#modal-fechar").focus();
    else { modal.showModal(); dizer(p.fala); }
    modal.scrollTop = 0;
    bip(784, 0.1);
  }

  /* O projeto em si: página em iframe ou simulador de js/simuladores.js */
  function rodarProjeto(id) {
    const p = C.projetos.find((x) => x.id === id), url = e(p.demo);
    rodando = true;
    montarModal(p, `
      ${p.sistema ? `<p class="acoes" style="margin-bottom:12px"><a class="btn mini rosa" href="${e(p.sistema)}" ${externo}>${e(U.abrirSistema)}${novaAba()}</a></p>` : ""}
      ${p.demo ? `<iframe class="projeto-site" src="${url}" title="${e(p.nome)}"></iframe>` : `<div id="simulador"></div><p class="nota">${e(U.simulacao)}</p>`}
      <div class="acoes rodape-projeto">
        <button class="btn mini" type="button" data-projeto="${p.id}">${e(U.verDetalhes)}</button>
        ${p.demo ? `<a class="btn mini" href="${url}" ${externo}>${e(U.telaCheia)}${novaAba()}</a>` : ""}
        ${linkCodigo(p)}
      </div>`, p.demo ? "aberto site" : "aberto");
    if (p.simulador) window.SIMULADORES[p.simulador]($("#simulador"), lang);
  }

  function abrirProjeto(id) {
    const p = C.projetos.find((x) => x.id === id);
    const bloco = (titulo, corpo) => (corpo ? `<section><h3>${e(titulo)}</h3>${corpo}</section>` : "");
    const lista = p.destaques.map((d) => `<li>${e(d)}</li>`).join("");
    const camadas = p.arquitetura.map((a) => `<li><b>${e(a.nome)}</b><span>${e(a.desc)}</span></li>`).join("");
    const codigo = p.codigos.length ? `
      <div class="codigo">
        <div class="codigo-topo">
          ${p.codigos.map((c, i) => `<button type="button" data-codigo="${i}" aria-pressed="${i === 0}">${e(c.titulo)}</button>`).join("")}
          <button type="button" class="copiar">${e(U.copiarCodigo)}</button>
        </div>
        <pre tabindex="0"><code></code></pre>
      </div>` : "";
    const previews = p.previews.map((v) => `<img class="preview" src="${e(v.imagem)}" alt="${e(v.alt)}" loading="lazy">`).join("");

    rodando = false;
    montarModal(p, `
        <p class="modal-resumo">${e(p.resumo)}</p>
        <div class="acoes">${botaoAbrir(p)}${linkCodigo(p)}</div>
        <div class="modal-grade">
          <div>${bloco(p.problema ? U.problema : U.sobre, `<p>${e(p.problema || p.sobre)}</p>`)}${bloco(U.destaques, lista && `<ul class="lista">${lista}</ul>`)}</div>
          <div>${bloco(U.arquitetura, camadas && `<ul class="camadas">${camadas}</ul>`)}${bloco(U.skills, chips(p.skills))}</div>
        </div>
        ${bloco(U.codigo, codigo)}
        ${bloco(U.preview, previews)}`);

    if (p.codigos.length) {
      let atual = 0;
      const mostrar = (i) => {
        atual = i;
        $(".codigo code").textContent = p.codigos[i].codigo;
        $$("[data-codigo]").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
      };
      $$("[data-codigo]").forEach((b, i) => (b.onclick = () => mostrar(i)));
      $(".copiar").onclick = (ev) => copiar(p.codigos[atual].codigo, ev.currentTarget, U.copiarCodigo);
      mostrar(0);
    }
  }
  modal.onclick = (ev) => { if (ev.target === modal && !rodando) modal.close(); }; // clique no fundo
  modal.onclose = () => { if (modal.open) return; guardarFala(); modal.innerHTML = ""; colocarFala(); dizer(C.falas[fase]); };

  /* ---------- Fase 3: Character Sheet ---------- */
  function renderCharacter() {
    const p = C.perfil;
    const attr = [[U.curso, p.curso], [U.universidade, p.universidade], [U.periodo, `${p.periodoAtual}/${p.totalPeriodos}`], [U.formatura, p.formatura], [U.local, p.local]];
    const grupos = Object.keys(U.tipos).map((tipo) => {
      const itens = C.ficha.filter((f) => f.tipo === tipo);
      if (!itens.length) return "";
      return `<section class="grupo ${tipo}"><h2>${e(U.tipos[tipo])}</h2><ol>${itens.map((f) => `
        <li><h3>${e(f.titulo)}</h3><p class="onde">${e(f.local)}</p>${t(f.periodo) ? `<p class="quando">${e(f.periodo)}</p>` : ""}
        ${f.itens.length ? `<ul class="lista">${f.itens.map((i) => `<li>${e(i)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol></section>`;
    }).join("");
    $("#fase-character").innerHTML = `
      <h1 class="titulo">${e(U.fichaTitulo)}</h1>
      <div data-fala></div>
      <div class="ficha">
        ${janela(U.atributos, `<img class="ficha-foto" src="${sprite("calma")}" alt="" width="206" height="462"><dl>${attr.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join("")}</dl>`, "lavanda")}
        <div class="linha">${grupos}</div>
      </div>`;
  }

  /* ---------- Fase 4: Save Point ---------- */
  function renderSave() {
    const L = C.links, cv = t(L.curriculo);
    const breve = `<span class="btn off">${e(U.emBreve)}</span>`;
    const link = (url, txt, extra = externo) => `<a class="btn rosa" href="${e(url)}" ${extra}>${e(txt)}${extra === externo ? novaAba() : ""}</a>`;
    const itens = [
      ["codigo", "GitHub", U.githubDesc, L.github && link(L.github, U.abrir)],
      ["cracha", "LinkedIn", U.linkedinDesc, L.linkedin && link(L.linkedin, U.abrir)],
      ["documento", U.curriculo, U.curriculoDesc, cv && link(cv, U.visualizar) + `<a class="btn" href="${e(cv)}" download>${e(U.baixar)}</a>`],
      ["carta", U.email, L.email, L.email && `<button class="btn rosa" type="button" id="copiar-email">${e(U.copiarEmail)}</button>` + `<a class="btn" href="mailto:${e(L.email)}">${e(U.escrever)}</a>`],
    ];
    $("#fase-save").innerHTML = `
      <h1 class="titulo">${icone("disquete")}${e(U.saveTitulo)}</h1>
      <div data-fala></div>
      <ul class="saves">${itens.map(([ic, nome, desc, acoes]) => `
        <li class="${acoes ? "" : "vazio"}">${icone(ic)}<div><h2>${e(nome)}</h2><p>${e(desc)}</p><div class="acoes">${acoes || breve}</div></div></li>`).join("")}</ul>`;
    const b = $("#copiar-email");
    if (b) b.onclick = async () => { if (await copiar(L.email, b, U.copiarEmail)) dizer(C.falas.copiado); };
  }

  async function copiar(texto, botao, rotulo) {
    let ok = true;
    try { await navigator.clipboard.writeText(texto); }
    catch { // sem permissão ou contexto inseguro (http)
      const a = document.createElement("textarea");
      a.value = texto; botao.after(a); a.select();
      ok = document.execCommand("copy"); a.remove(); botao.focus();
    }
    botao.textContent = t(ok ? U.copiado : U.falhaCopia);
    if (ok) bip(988, 0.12);
    setTimeout(() => (botao.textContent = t(rotulo)), 1800);
    return ok;
  }

  /* ---------- Troca de fase ---------- */
  const guardarFala = () => document.body.append(fala); // evita apagar a caixa ao redesenhar
  const colocarFala = () => $(`#fase-${fase} [data-fala]`).append(fala);

  function irPara() {
    const nova = location.hash.slice(1);
    const mudou = FASES.includes(nova) && nova !== fase;
    if (nova && !FASES.includes(nova)) return; // âncora comum, como #conteudo
    if (!nova && fase !== "start") fase = "start"; else if (!mudou) return;
    else fase = nova;
    if (modal.open) modal.close();
    aplicarFase();
    scrollTo(0, 0);
    bip(560, 0.06);
  }
  function aplicarFase() {
    FASES.forEach((f) => ($(`#fase-${f}`).hidden = f !== fase));
    $$(".fases a").forEach((a) => (a.hash === `#${fase}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    colocarFala();
    dizer(C.falas[fase]);
  }

  function renderTudo() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t(U.titulo);
    $("#skip").textContent = t(U.pularConteudo);
    guardarFala();
    renderTopo(); renderStart(); renderQuests(); renderCharacter(); renderSave();
    $("#rodape").innerHTML = `<p>${e(C.perfil.nome)} ${e(C.perfil.sobrenome)}<span>${e(C.perfil.local)}</span></p>`;
    aplicarFase();
  }

  addEventListener("keydown", (ev) => { if (ev.key === "Escape" && document.activeElement?.classList.contains("hp")) document.activeElement.blur(); });
  addEventListener("hashchange", irPara);
  if (FASES.includes(location.hash.slice(1))) fase = location.hash.slice(1);
  renderTudo();
})();
