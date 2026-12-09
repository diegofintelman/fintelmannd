// Tabela de preços "a partir de" em reais, dólar e euro.
//
// PENDENTE (Diego): todos os valores são PROPOSTA para aprovação. Reais: base na tabela de
// pacotes e nas propostas recentes (tráfego R$ 797, sistema completo R$ 1.100 + implantação).
// Dólar e euro: preço internacional próprio (não é conversão do real), pensado para empresas
// com sede nos EUA e na Europa. Ajuste aqui e o site inteiro, o JSON-LD, o llms.txt e o
// servidor MCP passam a usar o valor novo.
//
// null = "sob consulta" naquela moeda.

export type Moeda = "BRL" | "USD" | "EUR";
export const MOEDAS: readonly Moeda[] = ["BRL", "USD", "EUR"];

export const NOME_MOEDA: Record<Moeda, string> = {
  BRL: "Reais",
  USD: "Dólar",
  EUR: "Euro",
};

export type Unidade = "mes" | "projeto" | "site";

export type Oferta = {
  id: string;
  nome: string;
  nomeEn: string;
  /** slug do serviço em src/data/servicos.ts */
  servico: string;
  unidade: Unidade;
  valores: Record<Moeda, number | null>;
  resumo: string;
  inclui: readonly string[];
  observacao?: string;
  destaque?: boolean;
};

export const OFERTAS: readonly Oferta[] = [
  {
    id: "sistema-completo",
    nome: "Sistema completo",
    nomeEn: "Full digital system",
    servico: "trafego-pago",
    unidade: "mes",
    valores: { BRL: 1100, USD: 1500, EUR: 1400 },
    resumo: "Site, anúncios, Google e medição com um responsável só.",
    inclui: [
      "Site institucional ou landing page incluídos na implantação",
      "Gestão de tráfego no Meta e no Google",
      "Perfil da Empresa no Google otimizado",
      "Medição com GA4, Gerenciador de Tags e API de Conversões",
      "Relatório mensal em linguagem de negócio",
    ],
    observacao: "Implantação cobrada à parte, uma vez. Contrato mínimo de três meses.",
    destaque: true,
  },
  {
    id: "trafego",
    nome: "Tráfego pago",
    nomeEn: "Paid media management",
    servico: "trafego-pago",
    unidade: "mes",
    valores: { BRL: 797, USD: 600, EUR: 550 },
    resumo: "Gestão de campanhas no Meta Ads e no Google Ads.",
    inclui: [
      "Planejamento de campanhas e verba",
      "Estrutura no Meta e no Google",
      "Textos e direção dos criativos",
      "Acompanhamento e relatório mensal",
    ],
    observacao: "A verba dos anúncios é paga direto às plataformas.",
  },
  {
    id: "google-ia",
    nome: "Google, Maps e IAs",
    nomeEn: "Google Business Profile, local SEO and GEO",
    servico: "seo-local-e-ia",
    unidade: "mes",
    valores: { BRL: 200, USD: 300, EUR: 280 },
    resumo: "Perfil da Empresa no Google, SEO local e presença nas respostas das IAs.",
    inclui: [
      "Auditoria e otimização do Perfil da Empresa",
      "Publicações e rotina de avaliações",
      "Ajustes no site para sustentar o perfil",
      "Monitoramento mensal nas IAs",
    ],
  },
  {
    id: "criativos",
    nome: "Criativos para anúncios",
    nomeEn: "Ad creatives",
    servico: "criativos-e-conteudo",
    unidade: "mes",
    valores: { BRL: 350, USD: 450, EUR: 420 },
    resumo: "Levas mensais de criativos em imagem e vídeo para as campanhas.",
    inclui: [
      "Ganchos, formatos e ângulos variados",
      "Imagem, carrossel e vídeo curto",
      "Textos dos anúncios",
    ],
  },
  {
    id: "redes-sociais",
    nome: "Gestão de redes sociais",
    nomeEn: "Social media management",
    servico: "criativos-e-conteudo",
    unidade: "mes",
    valores: { BRL: 1197, USD: 1200, EUR: 1100 },
    resumo: "Conteúdo, edição e publicação no Instagram e no Facebook.",
    inclui: [
      "Linha editorial e calendário",
      "Feed e stories, no mínimo três vezes por semana",
      "Edição de fotos e vídeos enviados pela empresa",
      "Aprovação antes de publicar",
    ],
  },
  {
    id: "landing-page",
    nome: "Landing page",
    nomeEn: "Landing page",
    servico: "sites-e-landing-pages",
    unidade: "projeto",
    valores: { BRL: 500, USD: 900, EUR: 850 },
    resumo: "Uma página de venda ou captação, com copy, design e medição.",
    inclui: [
      "Copy e estrutura da página",
      "Design responsivo",
      "SEO técnico e preparação para IAs",
      "Eventos de conversão configurados",
    ],
  },
  {
    id: "site",
    nome: "Site institucional",
    nomeEn: "Business website",
    servico: "sites-e-landing-pages",
    unidade: "projeto",
    valores: { BRL: 1500, USD: 2400, EUR: 2200 },
    resumo: "Site completo, com uma página por serviço e blog opcional.",
    inclui: [
      "Mapa do site e copy de todas as páginas",
      "Uma página por serviço",
      "SEO técnico, dados estruturados e llms.txt",
      "Medição e consentimento de cookies",
    ],
  },
  {
    id: "rastreamento",
    nome: "Rastreamento e dados",
    nomeEn: "Conversion tracking setup",
    servico: "rastreamento-e-dados",
    unidade: "projeto",
    valores: { BRL: 497, USD: 750, EUR: 690 },
    resumo: "Implantação de GA4, Gerenciador de Tags, API de Conversões e Google Ads.",
    inclui: [
      "Plano de medição",
      "GA4 e Gerenciador de Tags",
      "API de Conversões da Meta pelo servidor",
      "Consentimento de cookies (LGPD)",
    ],
    observacao: "Acompanhamento mensal opcional.",
  },
  {
    id: "white-label",
    nome: "White label para agências",
    nomeEn: "White-label websites for agencies",
    servico: "para-agencias",
    unidade: "site",
    valores: { BRL: null, USD: 600, EUR: 550 },
    resumo: "Sites e landing pages entregues para a sua agência revender.",
    inclui: [
      "Briefing, copy, design e construção",
      "SEO técnico e preparação para IAs",
      "Sem a nossa assinatura no site",
    ],
    observacao: "Valor por site. Depende do tipo de página e do volume mensal.",
  },
];

export const UNIDADE_TEXTO: Record<Unidade, string> = {
  mes: "/mês",
  projeto: "por projeto",
  site: "por site",
};

export const UNIDADE_EN: Record<Unidade, string> = {
  mes: "per month",
  projeto: "per project",
  site: "per site",
};

/**
 * Cada moeda no formato que o público dela lê sem confusão:
 * "R$ 1.100" (Brasil), "US$ 1,500" (EUA, vírgula no milhar) e "1400 €" (Portugal e Europa).
 */
export function formatarPreco(valor: number, moeda: Moeda): string {
  const numero = (local: string) =>
    new Intl.NumberFormat(local, { maximumFractionDigits: 0 }).format(valor);
  if (moeda === "USD") return `US$ ${numero("en-US")}`;
  if (moeda === "EUR") return `${numero("pt-PT")} €`;
  return `R$ ${numero("pt-BR")}`;
}

export function formatarPrecoEn(valor: number, moeda: Moeda): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: moeda,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor);
}

export function ofertasDoServico(slug: string): Oferta[] {
  return OFERTAS.filter((o) => o.servico === slug);
}

/** Oferta de entrada de um serviço (a de menor valor, sem o sistema completo): é a que aparece nas listas. */
export function ofertaDeEntrada(slug: string): Oferta | undefined {
  const base = (o: Oferta) => o.valores.USD ?? o.valores.BRL ?? Infinity;
  return ofertasDoServico(slug)
    .filter((o) => !o.destaque)
    .sort((a, b) => base(a) - base(b))[0];
}

export function oferta(id: string): Oferta | undefined {
  return OFERTAS.find((o) => o.id === id);
}

// ---------- Moeda pelo país do visitante ----------

const EUROPA = new Set(
  "AD AL AT BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM UA VA XK".split(
    " ",
  ),
);

/** BR paga em real; Europa em euro; o resto do mundo em dólar. */
export function moedaDoPais(pais: string | null | undefined): Moeda {
  const p = (pais ?? "").toUpperCase();
  if (!p || p === "BR" || p === "XX" || p === "T1") return "BRL";
  if (EUROPA.has(p)) return "EUR";
  return "USD";
}

export function ehMoeda(valor: unknown): valor is Moeda {
  return valor === "BRL" || valor === "USD" || valor === "EUR";
}

export const COOKIE_MOEDA = "fn_moeda";
