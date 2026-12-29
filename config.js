/* =====================================================================
   CONFIG DO PORTFÓLIO: este é o único arquivo que você precisa editar.

   Regras rápidas
   - Texto traduzível:  { pt: "...", en: "..." }
   - Link vazio ("") aparece como "Em breve" e não quebra o site.
   - Código: cole entre  String.raw`  e  `  (se o seu código tiver
     crase ou ${ }, use aspas normais ou escape com \).
   - Depois de editar, rode  node check.mjs  para conferir erros.
   ===================================================================== */

window.CONFIG = {

  /* ---------- 1. LINKS E CONTATO  (cole aqui) ---------- */
  links: {
    github: "https://github.com/MariaClaraSantosSilva",
    linkedin: "https://www.linkedin.com/in/maria-clara-santos-71232736a",     // ex.: "https://www.linkedin.com/in/seu-usuario"
    email: "mariaclaracontato.dev@gmail.com",        // ex.: "voce@email.com"
    curriculo: "assets/curriculo-maria-clara.pdf",    // ex.: "assets/curriculo.pdf"  ou  { pt: "assets/curriculo-pt.pdf", en: "assets/resume-en.pdf" }
  },

  /* ---------- 2. PERFIL ---------- */
  perfil: {
    nome: "Maria Clara",
    sobrenome: "Santos da Silva",
    periodoAtual: 4,      // atualize a cada semestre: move a barra de XP
    totalPeriodos: 8,
    formatura: "2029.1",
    local: { pt: "Bom Jardim, Pernambuco, Brasil", en: "Bom Jardim, Pernambuco, Brazil" },
    curso: { pt: "Bacharelado em Sistemas de Informação", en: "BSc in Information Systems" },
    universidade: { pt: "Universidade de Pernambuco (UPE), Campus Surubim", en: "University of Pernambuco (UPE), Surubim Campus" },
    status: { pt: "Buscando estágio (Dados / Tech)", en: "Seeking internship (Data / Tech)" },
    chamada: {
      pt: "Estudante de Sistemas de Informação",
      en: "Information Systems Student",
    },
    resumo: {
      pt: "Junto a base técnica da graduação com a vivência de quem organiza documentos, planilhas e fluxos no serviço público. Também estou aberta a estágios em Projetos/Processos e Desenvolvimento.",
      en: "I combine the technical foundation of my degree with hands-on experience organizing documents, spreadsheets and workflows in public service. I am also open to internships in Projects/Processes and Development.",
    },
  },

  missoes: [
    {
      principal: true,
      nome: { pt: "Análise de Dados & BI", en: "Data Analysis & BI" },
      desc: { pt: "Organizar, modelar e analisar dados para apoiar decisões.", en: "Organize, model and analyze data to support decisions." },
    },
    {
      nome: { pt: "Projetos e Processos", en: "Projects & Processes" },
      desc: { pt: "Mapear fluxos, documentar e acompanhar entregas.", en: "Map workflows, document and track deliverables." },
    },
    {
      nome: { pt: "Desenvolvimento", en: "Software Development" },
      desc: { pt: "Construir sistemas com Java e Python.", en: "Build systems with Java and Python." },
    },
  ],

  /* ---------- 3. STACK (nivel de 1 a 5, revise com sinceridade) ---------- */
  niveis: {
    1: { pt: "Iniciante", en: "Beginner" },
    2: { pt: "Básico", en: "Basic" },
    3: { pt: "Intermediário", en: "Intermediate" },
    4: { pt: "Intermediário/avançado", en: "Upper intermediate" },
    5: { pt: "Avançado", en: "Advanced" },
  },
  stack: [
    { nome: "SQL", nivel: 1, uso: { pt: "Consultar, filtrar e cruzar dados para análise.", en: "Querying, filtering and joining data for analysis." } },
    { nome: "Python", nivel: 4, uso: { pt: "Tratamento e análise de dados.", en: "Data cleaning and analysis." } },
    { nome: { pt: "Modelagem de Dados", en: "Data Modeling" }, nivel: 1, uso: { pt: "Entidades, relacionamentos e regras de negócio.", en: "Entities, relationships and business rules." } },
    { nome: { pt: "Estatística", en: "Statistics" }, nivel: 3, uso: { pt: "Base para resumir, comparar e interpretar dados.", en: "Foundation to summarize, compare and interpret data." } },
    { nome: "Java", nivel: 3, uso: { pt: "Usada no Portaria Digital e no Licita Fácil: POO, padrões de projeto e Swing.", en: "Used in Portaria Digital and Licita Fácil: OOP, design patterns and Swing." } },
    { nome: { pt: "Planilhas e organização de dados", en: "Spreadsheets & data organization" }, nivel: 4, uso: { pt: "Controle e organização de informações na Prefeitura de Bom Jardim.", en: "Tracking and organizing information at the Bom Jardim City Hall." } },
  ],

  /* ---------- 4. FALAS DA PERSONAGEM ----------
     sprite = nome do arquivo em assets/sprites, sem .png */
  falas: {
    start:     { sprite: "oi", texto: { pt: "Oi! Eu sou a Maria Clara. Transformo ideias, dados e regras em sistemas que realmente funcionam.", en: "Hi! I'm Maria Clara. I turn ideas, data, and rules into systems that actually work." } },
    quests:    { sprite: "notebook-pe", texto: { pt: "Aqui cada missão abre de verdade — explore os projetos, teste o que der e veja o código só se quiser ir além.", en: "Every quest here actually opens — explore the projects, try them out, and peek at the code only if you want more." } },
    character: { sprite: "digitando", texto: { pt: "Entre gestão pública, sala de aula e extensão, aprendi a unir organização, tecnologia e pessoas.", en: "Across public ops, teaching, and outreach, I learned to connect organization, tech, and people." } },
    save:      { sprite: "cafe", texto: { pt: "Curtiu o que viu? Me chama no LinkedIn ou copia meu e-mail — adoro boas conversas sobre tecnologia e dados.", en: "Liked what you saw? Reach out on LinkedIn or copy my email — I love good conversations about tech and data." } },
    copiado:   { sprite: "comemora", texto: { pt: "E-mail copiado! Vou adorar receber sua mensagem.", en: "Email copied! I'd love to hear from you." } },
  },

  /* Perguntas do menu do console. Com "ir", a opção leva a uma fase. */
  perguntas: [
    { pergunta: { pt: "Quem é você?", en: "Who are you?" }, sprite: "cafe",
      texto: { pt: "Sou de Bom Jardim, Pernambuco, e curso Sistemas de Informação na UPE, em Surubim. Estou no 4º período.", en: "I'm from Bom Jardim, Pernambuco, and I study Information Systems at UPE in Surubim. I'm in my 4th semester." } },
    { pergunta: { pt: "Que vaga você busca?", en: "What role do you want?" }, sprite: "notebook-mesa",
      texto: { pt: "Minha missão principal é um estágio em Análise de Dados & BI. Projetos, Processos e Desenvolvimento também me interessam!", en: "My main quest is an internship in Data Analysis & BI. Projects, Processes and Development interest me too!" } },
    { pergunta: { pt: "Qual é a sua experiência?", en: "What's your experience?" }, sprite: "pufe",
      texto: { pt: "Agente Administrativo na Prefeitura de Bom Jardim e professora de Informática na Ultra Cursos. Os detalhes estão na ficha!", en: "Administrative Agent at the Bom Jardim City Hall and IT teacher at Ultra Cursos. Details are on my sheet!" } },
    { pergunta: { pt: "Ver projetos", en: "See projects" }, ir: "quests" },
  ],

  /* ---------- 5. PROJETOS ----------
     Para criar outro, copie um bloco { ... } inteiro.
     tags:     use os ids da lista "filtros"
     icone:    caixa | documento | arvore | robo | codigo
     codigos:  [{ titulo, codigo }]           (quantos quiser)
     previews: [{ imagem: "assets/previews/x.png", alt: {pt,en} }]
     Use "problema" ou "sobre" para o texto longo.
     demo:      página que abre dentro do portfólio (jogo: true troca o botão para "Jogar")
     simulador: licita | portaria   (ficam em js/simuladores.js)
     sistema: página externa com o sistema original (opcional)
     repo:      link discreto "Ver código no GitHub"
     Listas vazias [] e textos "" simplesmente não aparecem. */
  filtros: [
    { id: "todos", nome: { pt: "Todos", en: "All" } },
    { id: "dados", nome: { pt: "Dados & BI", en: "Data & BI" } },
    { id: "java", nome: "Java" },
    { id: "ia", nome: { pt: "IA & Sustentabilidade", en: "AI & Sustainability" } },
  ],

  projetos: [
    {
      id: "licita-facil",
      nome: "Licita Fácil",
      icone: "documento",
      tags: ["dados", "java"],
      status: { pt: "Concluído", en: "Completed" },
      resumo: {
        pt: "Sistema desktop para gerir licitações públicas em municípios de pequeno porte, conforme a Lei Federal nº 14.133/2021.",
        en: "Desktop system to manage public procurement in small municipalities, following Brazilian Federal Law No. 14,133/2021.",
      },
      problema: {
        pt: "Muitas prefeituras pequenas controlam licitações em pastas físicas e planilhas soltas, com perda de documentos, prazos descontrolados e auditoria difícil.",
        en: "Many small city halls track procurement in paper folders and scattered spreadsheets, which leads to lost documents, missed deadlines and difficult audits.",
      },
      destaques: [
        { pt: "Ciclo completo: editais, fornecedores, propostas, julgamento e contratos.", en: "Full cycle: calls for bids, suppliers, proposals, evaluation and contracts." },
        { pt: "Dashboard e relatórios: processos por status, ranking de fornecedores e economia gerada.", en: "Dashboard and reports: processes by status, supplier ranking and savings generated." },
        { pt: "Trilha de auditoria com usuário, operação, data e hora.", en: "Audit trail with user, operation, date and time." },
        { pt: "Funciona 100% offline, sem banco de dados ou servidor.", en: "Runs 100% offline, with no database or server." },
      ],
      arquitetura: [
        { nome: "ui", desc: { pt: "Telas em Java Swing", en: "Java Swing screens" } },
        { nome: "service", desc: { pt: "Regras de negócio, julgamento e relatórios", en: "Business rules, evaluation and reports" } },
        { nome: "model + enums", desc: { pt: "Entidades do domínio, status e modalidades", en: "Domain entities, statuses and procurement types" } },
        { nome: "persistence", desc: { pt: "Gravação em arquivos por serialização", en: "File storage through serialization" } },
      ],
      skills: ["Java", "Java Swing", "Streams API", "java.time", { pt: "Serialização", en: "Serialization" }, "AWT", { pt: "POO", en: "OOP" }, { pt: "Arquitetura em camadas", en: "Layered architecture" }, { pt: "Regras de negócio", en: "Business rules" }],
      codigos: [
        {
          titulo: "GestorPropostas.java",
          codigo: String.raw`/** Pondera técnica (70%) e preço (30%) para definir o vencedor. */
private Proposta calcularVencedorTecnicaPreco(List<Proposta> validas) {
    double maxValor = validas.stream()
            .mapToDouble(Proposta::getValorTotal).max().orElse(1.0);
    return validas.stream()
            .filter(p -> p instanceof PropostaTecnica)
            .map(p -> (PropostaTecnica) p)
            .max(Comparator.comparingDouble(p -> {
                double notaNorm = p.getNotaTecnica() / 10.0;
                double precoNorm = 1.0 - p.getValorTotal() / (maxValor + 1.0);
                return 0.7 * notaNorm + 0.3 * precoNorm;
            }))
            .orElse(null);
}`,
        },
        {
          titulo: "Relatorio.java",
          codigo: String.raw`// Agrupa quantidade e valor estimado por status do edital
for (Edital e : gestorEditais.listarTodos()) {
    if (!dentroPeriodo(e.getDataCriacao(), inicio, fim)) continue;
    contagem.merge(e.getStatus(), 1, Integer::sum);
    valores.merge(e.getStatus(), e.getValorEstimado(), Double::sum);
    total++;
    valorTotal += e.getValorEstimado();
}`,
        },
      ],
      previews: [],   // cole aqui: { imagem: "assets/previews/licita-dashboard.png", alt: { pt: "Dashboard", en: "Dashboard" } }
      repo: "https://github.com/MariaClaraSantosSilva/LicitaFacil/tree/main/Licita_Facil_Projeto/LicitaFacil",
      simulador: "licita",
      sistema: "projetos/licita-facil.html",
      fala: { sprite: "notebook-mesa", texto: { pt: "Pegar uma lei complexa e transformar em um fluxo claro e transparente é um dos meus desafios favoritos.", en: "Turning complex legislation into a clear, transparent workflow is one of my favorite challenges." } },
    },

    {
      id: "portaria-digital",
      nome: "Portaria Digital",
      icone: "caixa",
      tags: ["java"],
      status: { pt: "Concluído", en: "Completed" },
      resumo: {
        pt: "Sistema em Java (console) que simula o controle de encomendas na portaria de um condomínio.",
        en: "Java console system that simulates parcel control at a condominium's front desk.",
      },
      problema: {
        pt: "Pacotes se acumulam na portaria e os moradores não são avisados quando a encomenda chega.",
        en: "Parcels pile up at the front desk and residents are not told when a delivery arrives.",
      },
      destaques: [
        { pt: "Registra a chegada, a retirada e a devolução de cada encomenda.", en: "Records the arrival, pickup and return of each parcel." },
        { pt: "Define prazo e local de armazenamento pelo tipo: comum, frágil, perecível ou volumosa.", en: "Sets deadline and storage place by type: regular, fragile, perishable or bulky." },
        { pt: "Avisa painel, log e morador (WhatsApp simulado) a cada evento.", en: "Notifies the panel, the log and the resident (simulated WhatsApp) on every event." },
      ],
      arquitetura: [
        { nome: "Strategy", desc: { pt: "Regras de prazo e armazenamento por tipo de encomenda", en: "Deadline and storage rules per parcel type" } },
        { nome: "Observer", desc: { pt: "Painel, log e morador reagem às mudanças de status", en: "Panel, log and resident react to status changes" } },
        { nome: "Adapter", desc: { pt: "Isola o serviço externo de mensagens", en: "Isolates the external messaging service" } },
        { nome: "Singleton", desc: { pt: "Configuração única do condomínio", en: "Single condominium configuration" } },
      ],
      skills: ["Java", "Strategy", "Observer", "Adapter", "Singleton", { pt: "POO", en: "OOP" }, { pt: "Aplicação de console", en: "Console app" }],
      codigos: [
        {
          titulo: "Encomenda.java",
          codigo: String.raw`private void notificar(String evento) {
    for (ObservadorEncomenda o : observadores) o.atualizar(this, evento);
}

public void registrarChegada() {
    status = StatusEncomenda.AGUARDANDO_RETIRADA;
    notificar("Encomenda '" + descricao + "' (" + tipo.getNome() + ") chegou para "
            + morador.nome + " - apto " + morador.apartamento
            + " | Guardar em: " + tipo.getLocalArmazenamento()
            + " | Retirar em até " + tipo.getPrazoRetiradaDias() + " dias");
}`,
        },
        {
          titulo: "Perecivel.java",
          codigo: String.raw`public class Perecivel implements TipoEncomenda {
    public String getNome()               { return "Perecivel"; }
    public int getPrazoRetiradaDias()     { return 2; }
    public String getLocalArmazenamento() { return "Geladeira da portaria"; }
    public String getPrioridade()         { return "Urgente"; }
}`,
        },
      ],
      previews: [],
      repo: "https://github.com/MariaClaraSantosSilva/Portaria-Digital-/tree/main/PortariaDigital",
      simulador: "portaria",
      fala: { sprite: "notebook-pe", texto: { pt: "Chega de encomenda perdida na portaria: lógica em Java pensada para resolver um problema real do dia a dia.", en: "No more lost packages at the front desk: Java logic built for a real everyday problem." } },
    },

    {
      id: "desafio-avl",
      nome: "Desafio AVL",
      icone: "arvore",
      tags: [],
      status: { pt: "Em desenvolvimento", en: "In development" },
      resumo: {
        pt: "A Jornada do Equilíbrio: jogo de tabuleiro no navegador para quatro jogadores aprenderem Árvores AVL.",
        en: "The Journey of Balance: a browser board game for four players to learn AVL Trees.",
      },
      problema: {
        pt: "Rotações e fatores de balanceamento são abstratos no papel. O jogo transforma esse estudo em uma corrida com perguntas, cartas e um chefão.",
        en: "Rotations and balance factors feel abstract on paper. The game turns that study into a race with questions, cards and a boss.",
      },
      destaques: [
        { pt: "Tabuleiro de 30 casas, quatro peões coloridos e cartas de efeito.", en: "30-space board, four colored pawns and effect cards." },
        { pt: "64 perguntas em quatro níveis de dificuldade.", en: "64 questions across four difficulty levels." },
        { pt: "Na casa 30, o Guardião do Equilíbrio propõe cinco etapas de construção mental de uma AVL.", en: "On space 30, the Guardian of Balance sets five steps of building an AVL tree in your head." },
      ],
      arquitetura: [
        { nome: { pt: "Estado", en: "State" }, desc: { pt: "Partida salva no navegador (localStorage)", en: "Match saved in the browser (localStorage)" } },
        { nome: { pt: "Tabuleiro", en: "Board" }, desc: { pt: "Ilustrado em SVG, com peões animados", en: "Illustrated in SVG, with animated pawns" } },
        { nome: { pt: "Perguntas e cartas", en: "Questions and cards" }, desc: { pt: "Sorteio por nível e por tema", en: "Drawn by level and topic" } },
        { nome: { pt: "Guardião", en: "Guardian" }, desc: { pt: "Algoritmo AVL real gera e corrige as etapas", en: "A real AVL algorithm creates and grades the steps" } },
      ],
      skills: ["JavaScript", "HTML", "CSS", "SVG", { pt: "Árvore AVL", en: "AVL tree" }, "localStorage", { pt: "Estruturas de dados", en: "Data structures" }],
      codigos: [
        {
          titulo: "avlSim()",
          codigo: String.raw`const rotR=y=>{const x=y.l;y.l=x.r;x.r=y;upd(y);upd(x);return x;};
const rotL=x=>{const y=x.r;x.r=y.l;y.l=x;upd(x);upd(y);return y;};
const ins=(n,v)=>{
  if(!n) return {k:v,l:null,r:null,h:0};
  if(v<n.k) n.l=ins(n.l,v); else n.r=ins(n.r,v);
  upd(n);
  const bf=H(n.l)-H(n.r);
  if(bf>1){ const type=H(n.l.l)>=H(n.l.r)?'LL':'LR'; if(!first) first={k:n.k,bf,type}; if(type==='LR') n.l=rotL(n.l); return rotR(n); }
  if(bf<-1){ const type=H(n.r.r)>=H(n.r.l)?'RR':'RL'; if(!first) first={k:n.k,bf,type}; if(type==='RL') n.r=rotR(n.r); return rotL(n); }
  return n;
};`,
        },
      ],
      previews: [
        { imagem: "assets/previews/desafio-avl.png", alt: { pt: "Tabuleiro do Desafio AVL com 30 casas, quatro peões, dado e classificação", en: "Desafio AVL board with 30 spaces, four pawns, dice and ranking" } },
      ],
      repo: "https://github.com/MariaClaraSantosSilva/Desafio-AVL",
      demo: { pt: "projetos/desafio-avl.html", en: "projetos/desafio-avl-en.html" },
      jogo: true,
      fala: { sprite: "comemora", texto: { pt: "Aprender árvore AVL pode ser difícil… então resolvi transformar em um jogo de tabuleiro com chefão.", en: "Learning AVL trees can be tough… so I turned it into a board game with a final boss." } },
    },

    {
      id: "reciclaebot",
      nome: "ReciclaEBot",
      icone: "robo",
      tags: ["ia"],
      status: { pt: "Extensão", en: "Outreach" },
      resumo: {
        pt: "Jornada de extensão que une inovação digital, IA, sustentabilidade e economia circular para a gestão inteligente de resíduos.",
        en: "Outreach program joining digital innovation, AI, sustainability and circular economy for smart waste management.",
      },
      sobre: {
        pt: "Jornada Formativa e de Extensão Tecnológica para o Fortalecimento do Ecossistema de Sustentabilidade e Economia Circular.",
        en: "Technology training and outreach program to strengthen the sustainability and circular economy ecosystem.",
      },
      destaques: [],
      arquitetura: [],
      skills: [{ pt: "Inteligência Artificial", en: "Artificial Intelligence" }, { pt: "Sustentabilidade", en: "Sustainability" }, { pt: "Economia circular", en: "Circular economy" }],
      codigos: [],
      previews: [],
      repo: "",
      demo: "",
      fala: { sprite: "xicara", texto: { pt: "Tecnologia também cuida do planeta! Aqui, IA e economia circular andam juntas.", en: "Technology takes care of the planet too! Here, AI and circular economy go together." } },
    },

    {
      id: "universidade-50",
      nome: "Universidade 50+",
      icone: "cracha",
      tags: [],
      status: { pt: "Extensão", en: "Outreach" },
      resumo: {
        pt: "Projeto de extensão em parceria com o SESC, focado em letramento digital para idosos.",
        en: "Outreach project in partnership with SESC, focused on digital literacy for older adults.",
      },
      sobre: {
        pt: "Atuação em projeto de extensão universitária que aplica metodologias de ensino estruturadas para a inclusão tecnológica de idosos.",
        en: "Work in a university outreach project that applies structured teaching methods for the digital inclusion of older adults.",
      },
      destaques: [],
      arquitetura: [],
      skills: [{ pt: "Letramento digital", en: "Digital literacy" }, { pt: "Ensino", en: "Teaching" }, { pt: "Inclusão tecnológica", en: "Digital inclusion" }],
      codigos: [],
      previews: [],
      repo: "",
      demo: "",
      fala: { sprite: "calma", texto: { pt: "Ensinar tecnologia para quem tem mais de 50 é explicar o complexo de um jeito simples.", en: "Teaching technology to people over 50 means explaining complex things simply." } },
    },
  ],

  /* ---------- 6. EXPERIÊNCIA E FORMAÇÃO ----------
     periodo: "" fica oculto. Preencha, por exemplo: "2024 - 2025"
     tipo: formacao | trabalho | extensao | curso */
  ficha: [
    {
      tipo: "formacao", periodo: { pt: "08/2025 - 06/2029 (previsão)", en: "08/2025 - 06/2029 (expected)" },
      titulo: { pt: "Bacharelado em Sistemas de Informação", en: "BSc in Information Systems" },
      local: { pt: "Universidade de Pernambuco (UPE), Campus Surubim", en: "University of Pernambuco (UPE), Surubim Campus" },
      itens: [{ pt: "Cursando o 4º período.", en: "Currently in the 4th semester." }],
    },
    {
      tipo: "trabalho", periodo: { pt: "12/2025 - atual", en: "12/2025 - present" },
      titulo: { pt: "Agente Administrativo", en: "Administrative Agent" },
      local: { pt: "Prefeitura de Bom Jardim", en: "Bom Jardim City Hall" },
      itens: [
        { pt: "Organização documental e controle de informações em planilhas.", en: "Document organization and information tracking in spreadsheets." },
        { pt: "Atendimento às famílias e verificação de critérios de elegibilidade.", en: "Assisting families and checking eligibility criteria." },
        { pt: "Apoio aos fluxos internos do setor.", en: "Support for the department's internal workflows." },
      ],
    },
    {
      tipo: "trabalho", periodo: "10/2025 - 12/2025",
      titulo: { pt: "Professora de Informática", en: "IT Teacher" },
      local: "Ultra Cursos",
      itens: [{ pt: "Aulas de programação, robótica e informática.", en: "Classes in programming, robotics and computing." }],
    },
    {
      tipo: "extensao", periodo: "",
      titulo: "Universidade 50+",
      local: { pt: "Parceria com o SESC", en: "Partnership with SESC" },
      itens: [
        { pt: "Projeto de extensão universitária focado em letramento digital para idosos.", en: "University outreach project focused on digital literacy for older adults." },
        { pt: "Metodologias de ensino estruturadas para inclusão tecnológica.", en: "Structured teaching methods for digital inclusion." },
      ],
    },
    {
      tipo: "extensao", periodo: "",
      titulo: "ReciclaEBot",
      local: { pt: "Jornada Formativa e de Extensão Tecnológica", en: "Technology Training and Outreach Program" },
      itens: [
        { pt: "Fortalecimento do ecossistema de sustentabilidade e economia circular.", en: "Strengthening the sustainability and circular economy ecosystem." },
        { pt: "Integração entre inovação digital, IA, sustentabilidade e economia circular para a gestão inteligente de resíduos.", en: "Integration of digital innovation, AI, sustainability and circular economy for smart waste management." },
      ],
    },
    { tipo: "curso", periodo: "", titulo: { pt: "Inglês (Mastering English)", en: "English (Mastering English)" }, local: "CCAA", itens: [] },
    { tipo: "curso", periodo: "", titulo: { pt: "Informática", en: "Computing" }, local: "SENAI", itens: [] },
    { tipo: "curso", periodo: "", titulo: { pt: "Banco de Dados, Java e Python", en: "Databases, Java and Python" }, local: "Curso em Vídeo", itens: [] },
  ],

  /* ---------- 7. TEXTOS DA INTERFACE ---------- */
  ui: {
    titulo: { pt: "Maria Clara Santos da Silva | Portfólio de Dados e Tecnologia", en: "Maria Clara Santos da Silva | Data and Technology Portfolio" },
    pularConteudo: { pt: "Pular para o conteúdo", en: "Skip to content" },
    fases: { pt: "Fases", en: "Stages" },
    abas: {
      start: { nome: { pt: "Início", en: "Home" }, fase: "Start" },
      quests: { nome: { pt: "Projetos", en: "Projects" }, fase: "Quests" },
      character: { nome: { pt: "Experiência", en: "Experience" }, fase: "Character" },
      save: { nome: { pt: "Contato", en: "Contact" }, fase: "Save Point" },
    },
    xp: { pt: "Formação: {a} de {b} períodos", en: "Degree: semester {a} of {b}" },
    trocarIdioma: { pt: "Switch to English", en: "Mudar para português" },
    som: { pt: "Som", en: "Sound" },
    ligado: { pt: "ligado", en: "on" },
    desligado: { pt: "desligado", en: "off" },
    pular: { pt: "Pular", en: "Skip" },
    repetir: { pt: "Repetir", en: "Replay" },
    verProjetos: { pt: "Ver projetos", en: "See projects" },
    falarComigo: { pt: "Falar comigo", en: "Get in touch" },
    baixarCv: { pt: "Baixar currículo", en: "Download résumé" },
    console: { pt: "Console: faça uma pergunta", en: "Console: ask a question" },
    cima: { pt: "Opção anterior", en: "Previous option" },
    baixo: { pt: "Próxima opção", en: "Next option" },
    botaoA: { pt: "Botão A: confirmar", en: "A button: confirm" },
    botaoB: { pt: "Botão B: pular ou repetir a fala", en: "B button: skip or replay the line" },
    focoTitulo: { pt: "Missões", en: "Missions" },
    principal: { pt: "Principal", en: "Main" },
    secundaria: { pt: "Secundária", en: "Side" },
    stackTitulo: "Stack",
    stackDica: { pt: "Passe o mouse ou toque em uma barra para ver o uso.", en: "Hover or tap a bar to see how I use it." },
    nivel: { pt: "Nível", en: "Level" },
    questsTitulo: { pt: "Projetos", en: "Projects" },
    filtrar: { pt: "Filtrar projetos", en: "Filter projects" },
    abrirProjeto: { pt: "Abrir projeto", en: "Open project" },
    jogar: { pt: "Jogar", en: "Play" },
    verDetalhes: { pt: "Ver detalhes", en: "See details" },
    abrirSistema: { pt: "Abrir sistema original", en: "Open the original system" },
    telaCheia: { pt: "Abrir em tela cheia", en: "Open full screen" },
    simulacao: { pt: "Simulação no navegador, feita a partir das regras do código em Java. Nada do que você digitar é enviado ou salvo.", en: "Browser simulation built from the rules in the Java code. Nothing you type is sent or saved." },
    fechar: { pt: "Fechar", en: "Close" },
    problema: { pt: "O problema", en: "The problem" },
    sobre: { pt: "Sobre", en: "About" },
    destaques: { pt: "O que faz", en: "What it does" },
    arquitetura: { pt: "Arquitetura", en: "Architecture" },
    skills: { pt: "Linguagens e skills", en: "Languages and skills" },
    codigo: { pt: "Trechos de código", en: "Code snippets" },
    copiarCodigo: { pt: "Copiar código", en: "Copy code" },
    preview: "Preview",
    repo: { pt: "Ver código no GitHub", en: "View code on GitHub" },
    repoBreve: { pt: "Código no GitHub em breve", en: "Code on GitHub coming soon" },
    fichaTitulo: { pt: "Experiência e formação", en: "Experience and education" },
    atributos: { pt: "Ficha", en: "Sheet" },
    curso: { pt: "Curso", en: "Degree" },
    universidade: { pt: "Universidade", en: "University" },
    periodo: { pt: "Período", en: "Semester" },
    formatura: { pt: "Formatura", en: "Graduation" },
    local: { pt: "Local", en: "Location" },
    tipos: {
      formacao: { pt: "Formação", en: "Education" },
      trabalho: { pt: "Trabalho", en: "Work" },
      extensao: { pt: "Extensão", en: "Outreach" },
      curso: { pt: "Cursos e certificações", en: "Courses and certifications" },
    },
    saveTitulo: { pt: "Contato", en: "Contact" },
    githubDesc: { pt: "Códigos e projetos", en: "Code and projects" },
    linkedinDesc: { pt: "Perfil profissional", en: "Professional profile" },
    curriculo: { pt: "Currículo", en: "Résumé" },
    curriculoDesc: { pt: "Documento em PDF", en: "PDF document" },
    email: { pt: "E-mail", en: "Email" },
    abrir: { pt: "Abrir", en: "Open" },
    visualizar: { pt: "Visualizar", en: "View" },
    baixar: { pt: "Baixar", en: "Download" },
    escrever: { pt: "Escrever", en: "Write" },
    copiarEmail: { pt: "Copiar e-mail", en: "Copy email" },
    copiado: { pt: "Copiado!", en: "Copied!" },
    falhaCopia: { pt: "Não foi possível copiar", en: "Could not copy" },
    emBreve: { pt: "Em breve", en: "Coming soon" },
    novaAba: { pt: "(abre em nova aba)", en: "(opens in a new tab)" },
  },
};
