/* Simuladores dos projetos em Java. As regras vêm do código de cada repositório:
   Portaria-Digital- (Main, Encomenda, strategy, observer) e LicitaFacil (model, service, ui). */
(() => {
  const e = (x) => String(x).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const escolher = (lang) => (pt, en) => (lang === "en" ? en : pt);

  /* =============== PORTARIA DIGITAL: programa de console =============== */
  function portaria(el, lang) {
    const L = escolher(lang);
    const TIPOS = {
      1: { nome: L("Comum", "Regular"), prazo: 7, local: L("Prateleira comum", "Regular shelf"), prioridade: L("Normal", "Normal") },
      2: { nome: L("Fragil", "Fragile"), prazo: 5, local: L("Prateleira acolchoada", "Padded shelf"), prioridade: L("Alta", "High") },
      3: { nome: L("Perecivel", "Perishable"), prazo: 2, local: L("Geladeira da portaria", "Front desk fridge"), prioridade: L("Urgente", "Urgent") },
      4: { nome: L("Volumosa", "Bulky"), prazo: 7, local: L("Sala de volumes grandes", "Large parcels room"), prioridade: L("Baixa", "Low") },
    };
    const passos = [
      { id: "nome", msg: L("Nome do morador: ", "Resident name: "), ex: ["Ana Souza", "João Lima"] },
      { id: "tel", msg: L("Telefone: ", "Phone: "), ex: ["(81) 90000-0000"] },
      { id: "ap", msg: L("Apartamento: ", "Apartment: "), ex: ["302", "101"] },
      { id: "desc", msg: L("Descricao da encomenda: ", "Parcel description: "), ex: L(["Bolo de aniversário", "Notebook", "Geladeira"], ["Birthday cake", "Laptop", "Refrigerator"]) },
      { id: "tipo", num: true, antes: "\n" + L("Tipo: 1-Comum 2-Fragil 3-Perecivel 4-Volumosa", "Type: 1-Regular 2-Fragile 3-Perishable 4-Bulky") + "\n", msg: "> ", ex: [1, 2, 3, 4], nomes: TIPOS },
      { id: "acao", num: true, antes: "\n" + L("1-Morador retirou  2-Prazo venceu (devolver)", "1-Resident picked it up  2-Deadline passed (return)") + "\n", msg: "> ", ex: [1, 2], nomes: { 1: { nome: L("Retirou", "Picked up") }, 2: { nome: L("Devolver", "Return") } } },
    ];
    el.innerHTML = `
      <div class="term-janela">
        <pre class="term" role="log" aria-label="${L("Saída do programa", "Program output")}" tabindex="0"></pre>
        <div class="term-ex"></div>
        <form class="term-linha"><label class="sr" for="term-in">${L("Sua resposta", "Your answer")}</label><span aria-hidden="true">&gt;</span>
          <input id="term-in" autocomplete="off" maxlength="60" required><button class="btn mini rosa">Enter</button></form>
      </div>
      <dl class="term-status"></dl>`;
    const tela = el.querySelector(".term"), exemplos = el.querySelector(".term-ex"), form = el.querySelector("form"), campo = el.querySelector("input");
    let i, d, status;

    const escrever = (txt, classe = "") => {
      const s = document.createElement("span");
      s.className = classe; s.textContent = txt;
      tela.append(s); tela.scrollTop = tela.scrollHeight;
    };
    /* Observer: painel, log e morador (via Adapter do WhatsApp) recebem o mesmo evento */
    const notificar = (evento) => {
      escrever(`[${L("PAINEL PORTARIA", "FRONT DESK PANEL")}] ${evento}\n`, "t-painel");
      escrever(`[LOG] ${L("Encomenda", "Parcel")} #1 → ${evento}\n`, "t-log");
      escrever(`[WHATSAPP] → ${d.tel} | template=notificacao_encomenda | ${evento}\n`, "t-zap");
    };
    const mostrarStatus = () => {
      const t = TIPOS[d.tipo];
      const linhas = [["Status", status || "-"]];
      if (t) linhas.push([L("Guardar em", "Store in"), t.local], [L("Prazo", "Deadline"), `${t.prazo} ${L("dias", "days")}`], [L("Prioridade", "Priority"), t.prioridade]);
      el.querySelector(".term-status").innerHTML = linhas.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join("");
    };
    const perguntar = () => {
      const p = passos[i];
      escrever((p.antes || "") + p.msg);
      campo.inputMode = p.num ? "numeric" : "text";
      exemplos.innerHTML = p.ex.map((x) => `<button type="button" class="btn mini" data-v="${e(x)}">${e(p.nomes ? `${x}-${p.nomes[x].nome}` : x)}</button>`).join("");
    };
    const responder = (bruto) => {
      const p = passos[i], v = bruto.trim();
      if (!v) return;
      escrever(v + "\n", "t-voce");
      if (p.num && !/^\d+$/.test(v)) { escrever(L("Digite um número da lista.\n", "Type a number from the list.\n"), "t-erro"); return perguntar(); }
      d[p.id] = v;
      if (p.id === "tipo") {
        if (!TIPOS[v]) d.tipo = 1; // igual ao Main.java: opção desconhecida vira Comum
        const t = TIPOS[d.tipo];
        escrever("\n" + L("--- Porteiro registra a chegada ---", "--- Doorman records the arrival ---") + "\n");
        status = L("AGUARDANDO_RETIRADA", "AWAITING_PICKUP");
        notificar(L(`Encomenda '${d.desc}' (${t.nome}) chegou para ${d.nome} - apto ${d.ap} | Guardar em: ${t.local} | Retirar em até ${t.prazo} dias`,
          `Parcel '${d.desc}' (${t.nome}) arrived for ${d.nome} - apt ${d.ap} | Store in: ${t.local} | Pick up within ${t.prazo} days`));
      }
      if (p.id === "acao") {
        const t = TIPOS[d.tipo];
        escrever("\n");
        if (Number(v) === 1) { status = L("RETIRADA", "PICKED_UP"); notificar(L(`Encomenda '${d.desc}' retirada por ${d.nome}`, `Parcel '${d.desc}' picked up by ${d.nome}`)); }
        else { status = L("DEVOLVIDA", "RETURNED"); notificar(L(`Encomenda '${d.desc}' devolvida (prazo de ${t.prazo} dias expirado)`, `Parcel '${d.desc}' returned (${t.prazo}-day deadline expired)`)); }
      }
      mostrarStatus();
      if (++i < passos.length) return perguntar();
      escrever("\n" + L("Programa encerrado.", "Program finished.") + "\n", "t-log");
      form.hidden = true;
      exemplos.innerHTML = `<button type="button" class="btn mini rosa" data-de-novo>${L("Registrar outra encomenda", "Record another parcel")}</button>`;
      exemplos.firstChild.focus();
    };
    const iniciar = () => {
      i = 0; d = {}; status = "";
      tela.textContent = ""; form.hidden = false;
      escrever(L("=== Residencial Jardim das Flores ===\nSindico: Sr. Carlos\n(mesma instancia? true)\n\n", "=== Residencial Jardim das Flores ===\nManager: Sr. Carlos\n(same instance? true)\n\n"));
      mostrarStatus(); perguntar();
    };
    form.onsubmit = (ev) => { ev.preventDefault(); const v = campo.value; campo.value = ""; responder(v); if (!form.hidden) campo.focus(); };
    exemplos.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if ("deNovo" in b.dataset) { iniciar(); campo.focus(); return; }
      responder(b.dataset.v);
      exemplos.querySelector("button")?.focus();
    };
    iniciar();
  }

  /* =============== LICITA FÁCIL: regras de negócio =============== */
  function LicitaCore(lang) {
    const L = escolher(lang);
    const N = {
      status: { RASCUNHO: L("Rascunho", "Draft"), PUBLICADO: L("Publicado", "Published"), EM_ANDAMENTO: L("Em Andamento", "In Progress"), ENCERRADO: L("Encerrado", "Closed"), CANCELADO: L("Cancelado", "Cancelled"), ADJUDICADO: L("Adjudicado", "Awarded") },
      modalidade: { PREGAO: L("Pregão Eletrônico", "Electronic Auction"), CONCORRENCIA: L("Concorrência", "Open Competition"), TOMADA_PRECO: L("Tomada de Preço", "Price Survey"), DISPENSA: L("Dispensa de Licitação", "Bidding Waiver"), INEXIGIBILIDADE: L("Inexigibilidade", "Non-Competitive Procurement") },
      criterio: { MENOR_PRECO: L("Menor Preço", "Lowest Price"), MELHOR_TECNICA: L("Melhor Técnica", "Best Technique"), TECNICA_E_PRECO: L("Técnica e Preço", "Technique and Price") },
      contrato: { VIGENTE: L("Vigente", "Active"), ENCERRADO: L("Encerrado", "Closed"), RESCINDIDO: L("Rescindido", "Terminated"), SUSPENSO: L("Suspenso", "Suspended") },
    };
    const editais = [], fornecedores = [], propostas = [], contratos = [], auditoria = [];
    const local = L("pt-BR", "en-US"), num = (n) => String(n).padStart(4, "0");
    const dinheiro = (v) => v.toLocaleString(local, { style: "currency", currency: "BRL" });
    const erro = (pt, en) => { throw new Error(L(pt, en)); };
    const registrar = (pt, en) => auditoria.push({ hora: new Date(), acao: L(pt, en) });
    const positivo = (v) => { if (!(v > 0)) erro("Valor deve ser positivo.", "The amount must be positive."); return v; };

    function criarEdital(objeto, descricao, modalidade, criterio, valor, responsavel) {
      if (!objeto.trim() || !responsavel.trim()) erro("Objeto e responsável são obrigatórios.", "Subject and person in charge are required.");
      const ed = { numero: `EDI-${num(editais.length + 1)}/2024`, objeto, descricao, modalidade, criterio, valor: positivo(valor), responsavel, status: "RASCUNHO", itens: [], motivo: "" };
      editais.push(ed);
      registrar(`Edital ${ed.numero} criado: ${objeto}`, `Call ${ed.numero} created: ${objeto}`);
      return ed;
    }
    function adicionarItem(ed, descricao, unidade, qtd, unit) {
      if (ed.status !== "RASCUNHO") erro("Só é possível adicionar itens a editais em RASCUNHO.", "Items can only be added to calls in DRAFT.");
      if (!descricao.trim()) erro("Descrição obrigatória.", "Description is required.");
      ed.itens.push({ id: `IT${String(ed.itens.length + 1).padStart(2, "0")}`, descricao, unidade, qtd: positivo(qtd), unit: positivo(unit) });
      registrar(`Item '${descricao}' adicionado ao edital ${ed.numero}`, `Item '${descricao}' added to call ${ed.numero}`);
    }
    function validarTransicao(ed, novo) {
      const s = ed.status;
      if (novo === "PUBLICADO") {
        if (s !== "RASCUNHO") erro("Apenas rascunhos podem ser publicados.", "Only drafts can be published.");
        if (!ed.itens.length) erro("O edital precisa ter pelo menos um item para ser publicado.", "The call needs at least one item to be published.");
      }
      if (novo === "EM_ANDAMENTO" && s !== "PUBLICADO") erro("Apenas editais publicados podem ser iniciados.", "Only published calls can be started.");
      if (novo === "ENCERRADO" && s !== "EM_ANDAMENTO") erro("Apenas editais em andamento podem ser encerrados.", "Only calls in progress can be closed.");
      if (novo === "ADJUDICADO" && s !== "ENCERRADO") erro("Apenas editais encerrados podem ser adjudicados.", "Only closed calls can be awarded.");
      if (novo === "CANCELADO" && (s === "ADJUDICADO" || s === "ENCERRADO")) erro("Editais adjudicados ou encerrados não podem ser cancelados.", "Awarded or closed calls cannot be cancelled.");
    }
    function mudarStatus(ed, novo) {
      validarTransicao(ed, novo);
      ed.status = novo;
      registrar(`Status do edital ${ed.numero} alterado para ${N.status[novo]}`, `Status of call ${ed.numero} changed to ${N.status[novo]}`);
    }
    function cancelar(ed, motivo) {
      if (!motivo.trim()) erro("É obrigatório informar a justificativa do cancelamento.", "A reason for the cancellation is required.");
      validarTransicao(ed, "CANCELADO");
      ed.status = "CANCELADO"; ed.motivo = motivo.trim();
      registrar(`Edital ${ed.numero} cancelado. Justificativa: ${ed.motivo}`, `Call ${ed.numero} cancelled. Reason: ${ed.motivo}`);
    }
    function cadastrar(razao, cnpj, area) {
      if (cnpj.replace(/\D/g, "").length !== 14) erro("CNPJ deve conter 14 dígitos.", "The CNPJ (company ID) must have 14 digits.");
      const f = { razao, cnpj, area, habilitado: false };
      fornecedores.push(f);
      registrar(`Fornecedor cadastrado: ${razao} (CNPJ: ${cnpj})`, `Supplier registered: ${razao} (CNPJ: ${cnpj})`);
      return f;
    }
    function habilitar(f, sim) {
      f.habilitado = sim;
      registrar(`Fornecedor ${f.razao} ${sim ? "habilitado" : "desabilitado"}`, `Supplier ${f.razao} ${sim ? "qualified" : "disqualified"}`);
    }
    const aceitaPropostas = (ed) => ed.status === "PUBLICADO" || ed.status === "EM_ANDAMENTO";
    function enviarProposta(f, ed, valor, nota = null, desc = "") {
      if (!f.habilitado) erro(`Fornecedor ${f.razao} não está habilitado para enviar propostas.`, `Supplier ${f.razao} is not qualified to submit proposals.`);
      if (!aceitaPropostas(ed)) erro(`O edital ${ed.numero} (${N.status[ed.status]}) não está aceitando propostas.`, `Call ${ed.numero} (${N.status[ed.status]}) is not accepting proposals.`);
      positivo(valor);
      if (nota !== null && !(nota >= 0 && nota <= 10)) erro("Nota técnica deve estar entre 0 e 10.", "The technical score must be between 0 and 10.");
      const p = { id: `${nota === null ? "PP" : "PT"}-${num(propostas.length + 1)}`, f, ed, valor, nota, desc };
      propostas.push(p);
      registrar(`Proposta ${nota === null ? "de preço" : "técnica"} ${p.id} enviada por ${f.razao} para edital ${ed.numero}`, `${nota === null ? "Price" : "Technical"} proposal ${p.id} sent by ${f.razao} for call ${ed.numero}`);
      return p;
    }
    /* Mesmos três critérios de GestorPropostas.java; no empate vence a primeira proposta, como nos Streams */
    function determinarVencedor(ed) {
      const todas = propostas.filter((p) => p.ed === ed);
      const tecnicas = todas.filter((p) => p.nota !== null);
      const maior = (lista, valor) => lista.reduce((m, p) => (m && valor(m) >= valor(p) ? m : p), null);
      let v = null;
      if (ed.criterio === "MENOR_PRECO") v = todas.reduce((m, p) => (m && m.valor <= p.valor ? m : p), null);
      else if (ed.criterio === "MELHOR_TECNICA") v = maior(tecnicas, (p) => p.nota);
      else {
        const maxValor = Math.max(...todas.map((p) => p.valor));
        v = maior(tecnicas, (p) => 0.7 * (p.nota / 10) + 0.3 * (1 - p.valor / (maxValor + 1)));
      }
      if (v) registrar(`Vencedor do edital ${ed.numero}: ${v.f.razao} (${dinheiro(v.valor)})`, `Winner of call ${ed.numero}: ${v.f.razao} (${dinheiro(v.valor)})`);
      return v;
    }
    function gerarContrato(ed, p, meses) {
      if (!(meses > 0)) erro("Prazo inválido.", "Invalid term.");
      const fim = new Date(); fim.setMonth(fim.getMonth() + meses);
      const c = { numero: `CONT-${num(contratos.length + 1)}/2024`, ed, f: p.f, valor: p.valor, inicio: new Date(), fim, status: "VIGENTE" };
      contratos.push(c);
      registrar(`Contrato ${c.numero} gerado para edital ${ed.numero} com ${p.f.razao}`, `Contract ${c.numero} generated for call ${ed.numero} with ${p.f.razao}`);
      if (ed.status === "EM_ANDAMENTO") mudarStatus(ed, "ENCERRADO");
      if (ed.status === "ENCERRADO") mudarStatus(ed, "ADJUDICADO");
      return c;
    }
    function statusContrato(c, novo) {
      c.status = novo;
      registrar(`Status do contrato ${c.numero} alterado para ${N.contrato[novo]}`, `Status of contract ${c.numero} changed to ${N.contrato[novo]}`);
    }
    /* Relatorio.java */
    const linha = "-".repeat(56) + "\n", E = (s, n) => String(s).padEnd(n), D = (s, n) => String(s).padStart(n);
    const nada = L("Nenhum contrato firmado até o momento.\n", "No contracts signed so far.\n");
    const relatorios = {
      status() {
        let s = `${E("STATUS", 16)}${D(L("QTD", "QTY"), 8)}${D(L("VALOR ESTIMADO", "ESTIMATED VALUE"), 22)}\n${linha}`, total = 0;
        for (const k of Object.keys(N.status)) {
          const l = editais.filter((x) => x.status === k), v = l.reduce((a, x) => a + x.valor, 0);
          total += v; s += `${E(N.status[k], 16)}${D(l.length, 8)}${D(dinheiro(v), 22)}\n`;
        }
        return `${s}${linha}${E("TOTAL", 16)}${D(editais.length, 8)}${D(dinheiro(total), 22)}\n`;
      },
      fornecedores() {
        if (!contratos.length) return nada;
        const m = new Map();
        for (const c of contratos) { const x = m.get(c.f) || [0, 0]; m.set(c.f, [x[0] + 1, x[1] + c.valor]); }
        return `${E(L("FORNECEDOR", "SUPPLIER"), 30)}${D(L("CONTR.", "CONTR."), 7)}${D(L("VALOR TOTAL", "TOTAL VALUE"), 18)}\n${linha}` +
          [...m].sort((a, b) => b[1][0] - a[1][0]).map(([f, [q, v]]) => `${E(f.razao.slice(0, 29), 30)}${D(q, 7)}${D(dinheiro(v), 18)}\n`).join("");
      },
      economia() {
        if (!contratos.length) return nada;
        const est = contratos.reduce((a, c) => a + c.ed.valor, 0), con = contratos.reduce((a, c) => a + c.valor, 0);
        const l = (n, a, b) => `${E(n, 14)}${D(dinheiro(a), 16)}${D(dinheiro(b), 16)}${D(dinheiro(a - b), 15)}\n`;
        return `${E(L("EDITAL", "CALL"), 14)}${D(L("ESTIMADO", "ESTIMATED"), 16)}${D(L("CONTRATADO", "CONTRACTED"), 16)}${D(L("ECONOMIA", "SAVINGS"), 15)}\n${linha}` +
          contratos.map((c) => l(c.ed.numero, c.ed.valor, c.valor)).join("") + linha + l("TOTAL", est, con) +
          `\n${L("Economia percentual obtida", "Savings achieved")}: ${(((est - con) / est) * 100).toLocaleString(local, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}%\n`;
      },
    };
    /* Mesmos dados do botão "Gerar dados de exemplo" (DashboardPanel.java) */
    function exemplo() {
      const f = [["Alfa Suprimentos Ltda", "11222333000144", L("Material de escritório", "Office supplies")], ["Beta Tecnologia S.A.", "55666777000188", L("Equipamentos de informática", "IT equipment")],
        ["Gama Construções Eireli", "99888777000122", L("Obras e reformas", "Construction and renovation")], ["Delta Serviços ME", "12121212000133", L("Serviços de limpeza", "Cleaning services")]].map((x) => cadastrar(...x));
      f.slice(0, 3).forEach((x) => habilitar(x, true));
      const e1 = criarEdital(L("Aquisição de computadores para a Secretaria de Educação", "Purchase of computers for the Education Department"), L("Compra de 50 desktops com garantia de 36 meses para escolas municipais.", "Purchase of 50 desktops with a 36-month warranty for municipal schools."), "PREGAO", "MENOR_PRECO", 250000, "Ana Diretora");
      adicionarItem(e1, "Desktop Core i5, 16GB RAM, SSD 512GB", "un", 50, 4500);
      adicionarItem(e1, L("Monitor LED 24 polegadas", "24-inch LED monitor"), "un", 50, 800);
      mudarStatus(e1, "PUBLICADO"); mudarStatus(e1, "EM_ANDAMENTO");
      enviarProposta(f[0], e1, 248000); enviarProposta(f[1], e1, 239500);
      gerarContrato(e1, determinarVencedor(e1), 36);
      const e2 = criarEdital(L("Reforma da Escola Municipal Central", "Renovation of the Central Municipal School"), L("Reforma completa do telhado e instalações elétricas.", "Full renovation of the roof and electrical installations."), "CONCORRENCIA", "TECNICA_E_PRECO", 180000, "José Engenheiro");
      adicionarItem(e2, L("Reforma de telhado (m²)", "Roof renovation (m²)"), "m²", 400, 250);
      adicionarItem(e2, L("Instalação elétrica completa", "Full electrical installation"), L("vb", "lot"), 1, 80000);
      mudarStatus(e2, "PUBLICADO"); mudarStatus(e2, "EM_ANDAMENTO");
      enviarProposta(f[2], e2, 178000, 8.5, L("Equipe própria, prazo 90 dias.", "In-house team, 90-day schedule."));
      enviarProposta(f[0], e2, 175000, 7, L("Subcontratação parcial, prazo 120 dias.", "Partial subcontracting, 120-day schedule."));
      const e3 = criarEdital(L("Contratação de serviço de limpeza predial", "Building cleaning service"), L("Limpeza dos prédios administrativos por 12 meses.", "Cleaning of the administrative buildings for 12 months."), "PREGAO", "MENOR_PRECO", 96000, "Ana Diretora");
      adicionarItem(e3, L("Posto de limpeza (mensal)", "Cleaning post (monthly)"), L("mês", "month"), 12, 8000);
      mudarStatus(e3, "PUBLICADO");
      const e4 = criarEdital(L("Aquisição de material de escritório", "Purchase of office supplies"), L("Resmas de papel, canetas e suprimentos diversos.", "Reams of paper, pens and assorted supplies."), "DISPENSA", "MENOR_PRECO", 12000, "Marcos Almoxarife");
      adicionarItem(e4, L("Resma de papel A4", "Ream of A4 paper"), L("cx", "box"), 100, 25);
    }
    return { N, editais, fornecedores, propostas, contratos, auditoria, dinheiro, criarEdital, adicionarItem, mudarStatus, cancelar, cadastrar, habilitar, aceitaPropostas, enviarProposta, determinarVencedor, gerarContrato, statusContrato, relatorios, exemplo };
  }

  /* =============== LICITA FÁCIL: telas =============== */
  function licita(el, lang) {
    const L = escolher(lang);
    const ABAS = { dashboard: "Dashboard", editais: L("Editais", "Calls for bids"), fornecedores: L("Fornecedores", "Suppliers"), propostas: L("Propostas", "Proposals"), contratos: L("Contratos", "Contracts"), relatorios: L("Relatórios", "Reports"), auditoria: L("Auditoria", "Audit") };
    let M, aba, form, msg, detalhe, rel;
    const data = (d) => d.toLocaleDateString(L("pt-BR", "en-US")), hora = (d) => d.toLocaleTimeString(L("pt-BR", "en-US"), { hour: "2-digit", minute: "2-digit" });
    const bt = (acao, txt, classe = "") => `<button type="button" class="btn mini ${classe}" data-a="${acao}">${e(txt)}</button>`;
    const tag = (s, mapa) => `<span class="selo st-${s}">${e(mapa[s])}</span>`;
    const ops = (mapa) => Object.entries(mapa);
    const julgaveis = () => M.editais.filter((x) => x.status === "EM_ANDAMENTO" || x.status === "ENCERRADO");
    const nEd = (x) => [M.editais.indexOf(x), `${x.numero} - ${x.objeto}`];

    /* Missão guiada: leva o edital em rascunho até o contrato */
    function guia() {
      const ed = M.editais[3], n = ed.numero;
      if (ed.status === "CANCELADO") return ["-", L(`O ${n} foi cancelado, com a justificativa registrada na Auditoria. Crie outro edital ou reinicie.`, `${n} was cancelled, and the reason is on record in Audit. Create another call or restart.`)];
      if (ed.status === "RASCUNHO") return [1, L(`Em Editais, mude o status do ${n} para Publicado.`, `In Calls for bids, change the status of ${n} to Published.`)];
      if (ed.status === "PUBLICADO") return [2, L(`Agora coloque o ${n} Em Andamento.`, `Now set ${n} to In Progress.`)];
      if (M.contratos.some((c) => c.ed === ed)) return [5, L("Contrato gerado! Veja a Economia Gerada em Relatórios.", "Contract generated! See the Savings report in Reports.")];
      const recebeu = M.propostas.some((p) => p.ed === ed);
      if (ed.status === "ADJUDICADO" || (ed.status === "ENCERRADO" && !recebeu)) return ["-", L(`O ${n} terminou sem contrato. Reinicie para tentar o ciclo completo.`, `${n} ended without a contract. Restart to try the full cycle.`)];
      if (!recebeu) return [3, L(`Em Propostas, envie uma proposta de um fornecedor habilitado para o ${n}.`, `In Proposals, submit a proposal from a qualified supplier for ${n}.`)];
      return [4, L(`Em Propostas, determine o vencedor do ${n} e gere o contrato.`, `In Proposals, determine the winner of ${n} and generate the contract.`)];
    }

    /* Cada formulário: título, campos e o que fazer ao enviar */
    const T = (id, rot, extra = {}) => ({ id, rot, ...extra });
    const valorMin = { tipo: "number", min: 0.01, step: 0.01 };
    const FORMS = {
      edital: () => ({ titulo: L("Novo Edital", "New call for bids"), ok: L("Criar Edital", "Create call"),
        campos: [T("objeto", L("Objeto da licitação", "Subject of the procurement")), T("descricao", L("Descrição", "Description"), { livre: true }), T("modalidade", L("Modalidade", "Procurement type"), { ops: ops(M.N.modalidade) }), T("criterio", L("Critério de julgamento", "Evaluation criterion"), { ops: ops(M.N.criterio) }), T("valor", L("Valor estimado (R$)", "Estimated value (R$)"), valorMin), T("resp", L("Responsável", "Person in charge"))],
        enviar(v) { M.criarEdital(v.objeto, v.descricao, v.modalidade, v.criterio, +v.valor, v.resp); return L("Edital criado! Adicione itens e publique-o quando estiver pronto.", "Call created! Add items and publish it when it is ready."); } }),
      item: (i) => ({ titulo: `${L("Adicionar Item", "Add item")} - ${M.editais[i].numero}`, ok: L("Adicionar", "Add"),
        campos: [T("desc", L("Descrição do item", "Item description")), T("un", L("Unidade (un, kg, m²...)", "Unit (un, kg, m²...)")), T("qtd", L("Quantidade", "Quantity"), { tipo: "number", min: 1, step: 1 }), T("unit", L("Valor unitário estimado (R$)", "Estimated unit value (R$)"), valorMin)],
        enviar(v) { M.adicionarItem(M.editais[i], v.desc, v.un, +v.qtd, +v.unit); return L("Item adicionado ao edital ", "Item added to call ") + M.editais[i].numero; } }),
      status: (i) => ({ titulo: `${L("Mudar Status", "Change status")} - ${M.editais[i].numero}`, ok: L("Aplicar", "Apply"),
        campos: [T("novo", L("Novo status", "New status"), { ops: ops(M.N.status).filter(([k]) => k !== "CANCELADO" && k !== "RASCUNHO") })],
        enviar(v) { M.mudarStatus(M.editais[i], v.novo); return L("Status alterado para ", "Status changed to ") + M.N.status[v.novo]; } }),
      cancelar: (i) => ({ titulo: `${L("Cancelar Edital", "Cancel call")} - ${M.editais[i].numero}`, ok: L("Cancelar Edital", "Cancel call"),
        campos: [T("motivo", L("Justificativa do cancelamento", "Reason for the cancellation"), { livre: true })],
        enviar(v) { M.cancelar(M.editais[i], v.motivo); return L(`Edital ${M.editais[i].numero} cancelado.`, `Call ${M.editais[i].numero} cancelled.`); } }),
      fornecedor: () => ({ titulo: L("Novo Fornecedor", "New supplier"), ok: L("Cadastrar", "Register"),
        campos: [T("razao", L("Razão Social", "Company name")), T("cnpj", L("CNPJ fictício (14 dígitos)", "Fictional CNPJ, the company ID (14 digits)"), { valor: "00111222000100" }), T("area", L("Área de atuação", "Business area"))],
        enviar(v) { M.cadastrar(v.razao, v.cnpj, v.area); return L("Fornecedor cadastrado com sucesso! Habilite-o para enviar propostas.", "Supplier registered! Qualify it so it can submit proposals."); } }),
      proposta: () => ({ titulo: L("Nova Proposta", "New proposal"), ok: L("Enviar", "Submit"),
        campos: [T("ed", L("Edital", "Call"), { ops: M.editais.filter(M.aceitaPropostas).map(nEd).reverse() }), T("f", L("Fornecedor", "Supplier"), { ops: M.fornecedores.map((f, i) => [i, `${f.razao} (${f.habilitado ? L("Habilitado", "Qualified") : L("Pendente", "Pending")})`]) }),
          T("tipo", L("Tipo de proposta", "Proposal type"), { ops: [["P", L("Proposta de Preço", "Price proposal")], ["T", L("Proposta Técnica", "Technical proposal")]] }), T("valor", L("Valor total (R$)", "Total value (R$)"), valorMin),
          T("nota", L("Nota técnica (0 a 10)", "Technical score (0 to 10)"), { tipo: "number", min: 0, max: 10, step: 0.1, so: "T" }), T("desc", L("Descrição técnica", "Technical description"), { livre: true, so: "T" })],
        enviar(v) { const t = v.tipo === "T"; M.enviarProposta(M.fornecedores[v.f], M.editais[v.ed], +v.valor, t ? +v.nota : null, t ? v.desc : ""); return L("Proposta enviada com sucesso!", "Proposal submitted!"); } }),
      julgar: () => ({ titulo: L("Determinar Vencedor", "Determine winner"), ok: L("Julgar", "Evaluate"),
        campos: [T("ed", L("Selecione o edital", "Select the call"), { ops: julgaveis().map(nEd).reverse() })],
        enviar(v) {
          const ed = M.editais[v.ed], p = M.determinarVencedor(ed);
          if (!p) throw new Error(L(`Não há propostas válidas para o edital ${ed.numero}.`, `There are no valid proposals for call ${ed.numero}.`));
          form = ["contrato", ed, p];
          return L(`Vencedor: ${p.f.razao}, com ${M.dinheiro(p.valor)} (critério: ${M.N.criterio[ed.criterio]}).`, `Winner: ${p.f.razao}, with ${M.dinheiro(p.valor)} (criterion: ${M.N.criterio[ed.criterio]}).`);
        } }),
      contrato: (ed, p) => ({ titulo: `${L("Gerar Contrato", "Generate contract")} - ${ed.numero}`, ok: L("Gerar", "Generate"),
        campos: [T("meses", L("Prazo do contrato (meses)", "Contract term (months)"), { tipo: "number", min: 1, max: 120, step: 1, valor: 12 })],
        enviar(v) { const c = M.gerarContrato(ed, p, +v.meses); aba = "contratos"; return L(`Contrato ${c.numero} gerado e edital adjudicado!`, `Contract ${c.numero} generated and call awarded!`); } }),
      contratoStatus: (i) => ({ titulo: `${L("Atualizar Contrato", "Update contract")} - ${M.contratos[i].numero}`, ok: L("Aplicar", "Apply"),
        campos: [T("novo", L("Novo status", "New status"), { ops: ops(M.N.contrato), valor: M.contratos[i].status })],
        enviar(v) { M.statusContrato(M.contratos[i], v.novo); return L("Status atualizado para ", "Status updated to ") + M.N.contrato[v.novo]; } }),
    };
    const atual = () => { const [nome, ...args] = form; return FORMS[nome](...args); };
    function htmlForm() {
      const f = atual();
      return `<form class="lic-form"><h4>${e(f.titulo)}</h4>${f.campos.map((c) => {
        const id = `lic-${c.id}`, v = c.valor ?? "";
        const campo = c.ops ? `<select id="${id}" name="${c.id}">${c.ops.map(([k, n]) => `<option value="${e(k)}" ${k === v ? "selected" : ""}>${e(n)}</option>`).join("")}</select>`
          : `<input id="${id}" name="${c.id}" type="${c.tipo || "text"}" value="${e(v)}" ${["min", "max", "step"].filter((a) => a in c).map((a) => `${a}="${c[a]}"`).join(" ")} ${c.livre ? "" : "required"} maxlength="120" autocomplete="off">`;
        return `<div class="lic-campo" ${c.so ? `data-so="${c.so}"` : ""}><label for="${id}">${e(c.rot)}</label>${campo}</div>`;
      }).join("")}<div class="acoes"><button class="btn mini rosa">${e(f.ok)}</button>${bt("fechar", L("Voltar", "Back"))}</div></form>`;
    }

    const cartao = (topo, titulo, linhas, acoes = "") => `<li class="lic-item"><p class="lic-topo">${topo}</p><h4>${e(titulo)}</h4>${linhas.map((l) => `<p>${e(l)}</p>`).join("")}${acoes ? `<div class="acoes">${acoes}</div>` : ""}</li>`;
    const lista = (itens, vazio) => (itens.length ? `<ul class="lic-lista">${itens.join("")}</ul>` : `<p>${e(vazio)}</p>`);
    const textoEdital = (ed) => [
      [L("Número", "Number"), ed.numero], [L("Objeto", "Subject"), ed.objeto], [L("Descrição", "Description"), ed.descricao], [L("Modalidade", "Type"), M.N.modalidade[ed.modalidade]], [L("Critério", "Criterion"), M.N.criterio[ed.criterio]],
      ["Status", M.N.status[ed.status]], [L("Valor Est.", "Est. value"), M.dinheiro(ed.valor)], [L("Responsável", "In charge"), ed.responsavel], ...(ed.motivo ? [[L("Cancelamento", "Cancellation"), ed.motivo]] : []),
    ].map(([k, v]) => `${k.padEnd(13)}: ${v}`).join("\n") + `\n\n${L("ITENS DO EDITAL", "ITEMS")}:\n` + (ed.itens.map((i) => `  [${i.id}] ${i.descricao} | ${i.qtd} ${i.unidade} x ${M.dinheiro(i.unit)} = ${M.dinheiro(i.qtd * i.unit)}`).join("\n") || L("  (nenhum item cadastrado)", "  (no items yet)"));

    const TELAS = {
      dashboard: () => `
        <dl class="lic-stats">${[[ABAS.editais, M.editais.length], [L("Fornecedores habilitados", "Qualified suppliers"), M.fornecedores.filter((f) => f.habilitado).length], [ABAS.propostas, M.propostas.length], [L("Contratos vigentes", "Active contracts"), M.dinheiro(M.contratos.filter((c) => c.status === "VIGENTE").reduce((a, c) => a + c.valor, 0))]]
          .map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join("")}</dl>
        <h4>${L("Ações recentes", "Recent actions")}</h4>${log(6)}`,
      editais: () => `<div class="acoes">${bt("form:edital", L("+ Novo Edital", "+ New call"), "rosa")}</div>` + lista(M.editais.map((ed, i) => cartao(`<b>${e(ed.numero)}</b> ${tag(ed.status, M.N.status)}`, ed.objeto,
        [`${M.N.modalidade[ed.modalidade]} | ${M.N.criterio[ed.criterio]}`, `${M.dinheiro(ed.valor)} | ${L("Itens", "Items")}: ${ed.itens.length}`],
        bt(`form:status:${i}`, L("Mudar Status", "Change status")) + bt(`form:item:${i}`, L("Adicionar Item", "Add item")) + bt(`form:cancelar:${i}`, L("Cancelar", "Cancel")) + bt(`detalhe:${i}`, L("Detalhes", "Details"))) ).reverse()),
      fornecedores: () => `<div class="acoes">${bt("form:fornecedor", L("+ Novo Fornecedor", "+ New supplier"), "rosa")}</div>` + lista(M.fornecedores.map((f, i) => cartao(`<span class="selo ${f.habilitado ? "st-ADJUDICADO" : "st-RASCUNHO"}">${f.habilitado ? L("Habilitado", "Qualified") : L("Pendente", "Pending")}</span>`, f.razao, [`CNPJ: ${f.cnpj}`, f.area],
        bt(`habilitar:${i}`, f.habilitado ? L("Desabilitar", "Disqualify") : L("Habilitar", "Qualify"))))),
      propostas: () => `<div class="acoes">${bt("form:proposta", L("+ Nova Proposta", "+ New proposal"), "rosa")}${bt("form:julgar", L("Determinar Vencedor", "Determine winner"))}</div>` + lista(M.propostas.map((p) => cartao(`<b>${p.id}</b> <span class="selo">${p.nota === null ? L("Preço", "Price") : L("Técnica", "Technical")}</span>`, p.f.razao,
        [p.ed.numero, M.dinheiro(p.valor) + (p.nota === null ? "" : ` | ${L("Nota técnica", "Technical score")}: ${p.nota.toLocaleString(L("pt-BR", "en-US"), { minimumFractionDigits: 1 })}`)])).reverse()),
      contratos: () => lista(M.contratos.map((c, i) => cartao(`<b>${e(c.numero)}</b> ${tag(c.status, M.N.contrato)}`, c.f.razao, [`${c.ed.numero} | ${M.dinheiro(c.valor)}`, `${data(c.inicio)} - ${data(c.fim)}`], bt(`form:contratoStatus:${i}`, L("Atualizar Status", "Update status")))).reverse()),
      relatorios: () => `<div class="acoes">${bt("rel:status", L("Processos por Status", "Processes by status"))}${bt("rel:fornecedores", L("Fornecedores Contratados", "Contracted suppliers"))}${bt("rel:economia", L("Economia Gerada", "Savings"))}</div><pre class="terminal" tabindex="0">${e(rel ? M.relatorios[rel]() : L("Selecione um relatório acima para visualizá-lo.", "Select a report above to view it."))}</pre>`,
      auditoria: () => log(),
    };
    const log = (n) => `<ol class="lic-log">${M.auditoria.slice(n ? -n : 0).reverse().map((a) => `<li><time>${hora(a.hora)}</time> Admin | ${e(a.acao)}</li>`).join("")}</ol>`;

    function render(foco) {
      const [passo, dica] = guia();
      el.innerHTML = `
        <div class="sim-guia"><p><b>${passo === "-" ? "" : `${L("Missão", "Mission")} ${passo}/5: `}</b>${e(dica)}</p>${bt("reiniciar", L("Reiniciar", "Restart"))}</div>
        <div class="lic-janela">
          <nav class="lic-abas" aria-label="${L("Seções do Licita Fácil", "Licita Fácil sections")}">${Object.entries(ABAS).map(([k, n]) => `<button type="button" data-a="aba:${k}" ${k === aba ? 'aria-current="page"' : ""}>${e(n)}</button>`).join("")}</nav>
          <div class="lic-painel">
            <h3>${e(ABAS[aba])}</h3>
            ${msg ? `<p class="lic-msg ${msg.erro ? "erro" : ""}" role="${msg.erro ? "alert" : "status"}" tabindex="-1">${e(msg.txt)}</p>` : ""}
            ${form ? htmlForm() : detalhe ? `<pre class="terminal" tabindex="0">${e(textoEdital(detalhe))}</pre>${bt("fechar", L("Voltar", "Back"))}` : TELAS[aba]()}
          </div>
        </div>`;
      const tipo = el.querySelector("#lic-tipo");
      if (tipo) (tipo.onchange = () => el.querySelectorAll("[data-so]").forEach((c) => { c.hidden = c.dataset.so !== tipo.value; c.querySelector("input").disabled = c.hidden; }))();
      const alvo = foco || (form ? ".lic-form input, .lic-form select" : msg ? ".lic-msg" : ".lic-painel .btn, .lic-abas [aria-current]");
      el.querySelector(alvo)?.focus({ preventScroll: true });
      el.querySelector(".lic-painel").scrollTop = 0;
    }
    function reiniciar() { M = LicitaCore(lang); M.exemplo(); aba = "editais"; form = msg = detalhe = rel = null; }

    el.onclick = (ev) => {
      const b = ev.target.closest("[data-a]");
      if (!b) return;
      const [acao, x, i] = b.dataset.a.split(":");
      let foco;
      form = msg = detalhe = null;
      if (acao === "aba") { aba = x; foco = ".lic-abas [aria-current]"; }
      if (acao === "detalhe") detalhe = M.editais[x];
      if (acao === "rel") { rel = x; foco = `[data-a="${b.dataset.a}"]`; }
      if (acao === "reiniciar") { reiniciar(); foco = '[data-a="reiniciar"]'; }
      if (acao === "habilitar") { const f = M.fornecedores[x]; M.habilitar(f, !f.habilitado); foco = `[data-a="${b.dataset.a}"]`; msg = { txt: L(`Fornecedor ${f.habilitado ? "habilitado" : "desabilitado"} com sucesso!`, `Supplier ${f.habilitado ? "qualified" : "disqualified"}!`) }; }
      if (acao === "form") {
        if (x === "item" && M.editais[i].status !== "RASCUNHO") msg = { erro: true, txt: L("Só é possível adicionar itens a editais em RASCUNHO.", "Items can only be added to calls in DRAFT.") };
        else if (x === "proposta" && !M.editais.some(M.aceitaPropostas)) msg = { erro: true, txt: L("Não há editais publicados ou em andamento para receber propostas.", "There are no published or in-progress calls to receive proposals.") };
        else if (x === "julgar" && !julgaveis().length) msg = { erro: true, txt: L("Não há editais em andamento para julgar.", "There are no calls in progress to evaluate.") };
        else form = [x, i];
      }
      render(foco);
    };
    el.onsubmit = (ev) => {
      ev.preventDefault();
      const antes = form, v = Object.fromEntries(new FormData(ev.target));
      try {
        const txt = atual().enviar(v);
        if (form === antes) form = null; // "julgar" abre em seguida o formulário do contrato
        msg = { txt };
        render();
      } catch (er) { // mantém o que foi digitado
        let p = el.querySelector(".lic-msg");
        if (!p) { p = document.createElement("p"); ev.target.before(p); }
        p.className = "lic-msg erro"; p.setAttribute("role", "alert"); p.textContent = er.message;
      }
    };
    reiniciar(); render("#sem-foco"); // ao abrir, o foco fica no topo do modal
  }

  window.SIMULADORES = { portaria, licita };
  window.LicitaCore = LicitaCore;
})();
