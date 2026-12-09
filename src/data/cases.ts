// Cases reais, com print do gerenciador e clientes anonimizados.
// REGRA: nenhum número entra aqui sem print correspondente. A leitura inclui o que não deu certo.
// PENDENTE (Diego): confirmar autorização dos clientes antes de publicar.

export type Case = {
  id: string;
  titulo: string;
  segmento: string;
  canal: string;
  objetivo: string;
  resumo: string;
  cenario: string;
  oQueFizemos: string;
  oQueOsDadosMostraram: string;
  licao: string;
  imagens: readonly { src: string; largura: number; altura: number; alt: string; legenda: string }[];
};

export const CASES: readonly Case[] = [
  {
    id: "material-para-concurso",
    titulo: "Material para concurso público",
    segmento: "Infoproduto",
    canal: "Meta Ads",
    objetivo: "Venda direta",
    resumo: "O funil mostrou que a perda estava no checkout. A resposta não era mais tráfego, era ajustar a página.",
    cenario:
      "Material de estudo para concurso público, vendido por página de vendas. A meta principal era venda; crescer a base de seguidores vinha depois.",
    oQueFizemos:
      "Campanhas otimizadas para compra e leitura do funil completo: visualização da página, início de checkout e compra. Criativos com autoridade do material e com a história de quem passou.",
    oQueOsDadosMostraram:
      "A queda grande acontecia entre o início do checkout e a compra. A página de vendas precisou de ajustes junto com o tráfego. Os públicos de remarketing, de quem já tinha visitado o site, tiveram o melhor retorno sobre o investimento.",
    licao:
      "Sem olhar o funil inteiro, o diagnóstico seria 'a campanha não converte' e a verba iria para mais anúncios em cima do mesmo gargalo.",
    imagens: [
      {
        src: "/cases/case-revisalei-1.webp",
        largura: 1791,
        altura: 300,
        alt: "Gerenciador de Anúncios da Meta com as campanhas de conversão do material para concurso",
        legenda: "Campanhas otimizadas para compra.",
      },
      {
        src: "/cases/case-revisalei-2.webp",
        largura: 1788,
        altura: 373,
        alt: "Funil de visualização da página, início de checkout e compra no Gerenciador de Anúncios",
        legenda: "Funil: página, início de checkout e compra.",
      },
    ],
  },
  {
    id: "clinica-de-estetica",
    titulo: "Clínica de estética",
    segmento: "Negócio local",
    canal: "Meta Ads",
    objetivo: "Conversas no WhatsApp",
    resumo: "Campanha de mensagens rendeu mais que engajamento, e público por interesse específico venceu a segmentação ampla.",
    cenario:
      "Clínica de estética com procedimentos locais e verba curta. Precisava de visibilidade na cidade e de conversas no WhatsApp que virassem agendamento.",
    oQueFizemos:
      "Campanhas de engajamento e de mensagens para o WhatsApp, com segmentação pela região da clínica. Criativos mostrando o resultado dos procedimentos e ofertas da estação. Testes de público por interesse e de público semelhante a clientes.",
    oQueOsDadosMostraram:
      "A campanha de mensagens entregou mais que a de engajamento. Públicos por interesse específico, como estética e beleza, renderam mais que a segmentação ampla.",
    licao:
      "O criativo que mostra a transformação real carrega a campanha. Quando ele não mostra o resultado, nenhum ajuste de público salva o custo por conversa.",
    imagens: [
      {
        src: "/cases/case-clinica.webp",
        largura: 1781,
        altura: 357,
        alt: "Gerenciador de Anúncios da Meta com os conjuntos de mensagens e engajamento da clínica de estética",
        legenda: "Conjuntos de engajamento e de mensagens lado a lado.",
      },
    ],
  },
  {
    id: "mentoria-de-carreiras",
    titulo: "Mentoria de carreiras",
    segmento: "Infoproduto",
    canal: "Meta Ads",
    objetivo: "Geração de contatos",
    resumo: "O formulário nativo trouxe contato mais barato, com qualidade irregular. A clareza da oferta decidiu o resto.",
    cenario:
      "Mentoria individual para profissionais em transição de carreira, vendida em reunião. O objetivo era gerar contatos qualificados para a equipe de vendas.",
    oQueFizemos:
      "Campanhas de cadastro com formulário nativo da Meta e tráfego para o perfil do Instagram para aquecer o público. Criativos sobre dores concretas: insatisfação no trabalho e busca de propósito.",
    oQueOsDadosMostraram:
      "O formulário nativo teve custo menor por contato, mas a qualidade variou. O tráfego para o perfil ajudou no aquecimento, desde que houvesse conteúdo orgânico sendo publicado ao mesmo tempo.",
    licao:
      "A qualidade do contato depende mais da clareza da oferta no criativo do que do ajuste fino de público. Formulário fácil demais enche a lista de quem não aparece na reunião.",
    imagens: [
      {
        src: "/cases/case-mentoria.webp",
        largura: 1776,
        altura: 266,
        alt: "Gerenciador de Anúncios da Meta com o custo por contato das campanhas da mentoria",
        legenda: "Custo por contato por conjunto de anúncios.",
      },
    ],
  },
  {
    id: "low-ticket-em-validacao",
    titulo: "Produto de baixo valor em validação",
    segmento: "Infoproduto",
    canal: "Meta Ads",
    objetivo: "Validação de oferta",
    resumo: "Projeto ainda em teste. Os dados orientam a próxima versão; não servem para anunciar vitória.",
    cenario:
      "Produto digital de baixo valor em fase de validação, com várias versões de criativo e de público rodando ao mesmo tempo para entender se a oferta encontra mercado.",
    oQueFizemos:
      "Testes A/B de título, formato de criativo e público, com leitura das métricas intermediárias (taxa de clique, custo por clique e retenção nos primeiros segundos) antes de olhar a venda.",
    oQueOsDadosMostraram:
      "Criativos com gancho emocional tiveram taxa de clique maior. Públicos mais nichados custaram mais por clique, com sinais melhores de intenção de compra.",
    licao:
      "Com esse volume, publicar um resultado final seria inventar uma conclusão. O dado serve para decidir o próximo teste, e é assim que ele está sendo usado.",
    imagens: [
      {
        src: "/cases/case-lowticket-1.webp",
        largura: 1790,
        altura: 378,
        alt: "Gerenciador de Anúncios da Meta com as versões de criativo testadas no produto de baixo valor",
        legenda: "Versões de criativo em teste.",
      },
      {
        src: "/cases/case-lowticket-2.webp",
        largura: 1791,
        altura: 378,
        alt: "Métricas intermediárias de taxa de clique e custo por clique por conjunto de anúncios",
        legenda: "Métricas intermediárias por conjunto.",
      },
    ],
  },
];

export function caseId(id: string): Case | undefined {
  return CASES.find((c) => c.id === id);
}

// ---------- Depoimentos verificados no Perfil da Empresa no Google ----------
// Texto copiado da avaliação original. Sem link para a fonte, não publica.
// PENDENTE (Diego): o cargo do Gilberto não está na avaliação; por isso não aparece.

export const DEPOIMENTOS = [
  {
    nome: "Gilberto Júnior",
    detalhe: "Avaliação no Google",
    texto:
      "Trabalhei com o Diego em vários projetos ao longo de dois anos e o trabalho sempre foi impecável. O Diego sempre teve um envolvimento muito além de tráfego pago e nos ajudou muito na construção da estratégia em demais esferas. Eu o indicaria em qualquer ocasião, e dou a minha palavra por isso.",
  },
  {
    nome: "Thaís Coelho",
    detalhe: "Avaliação no Google",
    texto:
      "Tive ótima experiência, o Diego é expert em tráfego e fez um excelente trabalho com meu low ticket, além disso foi sempre solícito e fez uma página de vendas pra mim e várias sugestões de copy para anúncios que não faziam parte do serviço contratado. Recomendo a empresa dele para qualquer pessoa começando com seu projeto digital.",
  },
  {
    nome: "Jean Sbrissa",
    detalhe: "Avaliação no Google",
    texto:
      "Trabalho excelente. Profissional de altíssima qualidade, indico de olhos fechados. Alavancou demais meu trabalho e meus negócios. Parabéns pelo trabalho impecável.",
  },
] as const;
