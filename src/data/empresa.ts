// Dados da empresa: única fonte para páginas, JSON-LD, llms.txt, Markdown e servidor MCP.
// Fonte dos dados: 00_empresa/site-fintelmannd/RELATORIO-TECNICO-fintelmannd.md (seção 7).

export const SITE_URL = "https://www.fintelmannd.com.br";

/** Data do build (vite.config.ts). Vai no sitemap, no JSON-LD e no Markdown para agentes. */
export const ATUALIZADO_EM: string = __BUILD_DATE__;

export const EMPRESA = {
  nome: "Fintelman Negócios Digitais",
  nomeCurto: "Fintelman",
  slogan: "Estrutura digital para aquisição, autoridade e crescimento",
  descricao:
    "A Fintelman Negócios Digitais monta a estrutura digital de empresas: site e landing pages, tráfego pago no Meta e no Google, Perfil da Empresa no Google, preparação para as IAs e medição. Atende empresas no Brasil e negócios de brasileiros nos Estados Unidos, em Portugal e no resto da Europa.",
  descricaoEn:
    "Fintelman Negócios Digitais is a Brazilian digital growth studio based in Tatuí, São Paulo. It builds the full digital structure of a business: websites and landing pages, Meta and Google Ads, Google Business Profile and local SEO, generative engine optimization (GEO) for AI assistants, and conversion tracking (GA4, GTM, Meta Conversions API). It serves companies in Brazil and Brazilian-owned or Portuguese-speaking businesses in the United States, Portugal and the rest of Europe. Pricing is quoted after a free diagnosis. Meetings in English or Spanish run on Google Meet with real-time speech translation.",
  cidade: "Tatuí",
  estado: "SP",
  pais: "BR",
  email: "contato@fintelmannd.com.br",
  whatsapp: "5515997820279",
  whatsappExibicao: "+55 15 99782-0279",
  instagram: "https://www.instagram.com/diego.fintelman/",
  instagramUsuario: "@diego.fintelman",
  /** Perfil da Empresa no Google: 12 avaliações, nota 5,0 (conferido em 2026-11). */
  google: {
    url: "https://www.google.com/maps/search/Fintelman+Neg%C3%B3cios+Digitais+Tatu%C3%AD",
    nota: "5,0",
    avaliacoes: 12,
  },
  // PENDENTE (Diego): confirmar CNPJ antes de publicar. Consulta pública bate com Tatuí.
  cnpj: "53.163.894/0001-05",
  fundacao: "2023-12-11",
  mensagemWhatsApp: "Olá, Diego. Vim pelo site da Fintelman e quero conversar sobre a estrutura digital da minha empresa.",
} as const;

export const EQUIPE = [
  {
    id: "diego",
    nome: "Diego Fintelman",
    cargo: "Fundador · estratégia, sites, tráfego e medição",
    cargoEn: "Founder · strategy, websites, paid media and tracking",
    foto: "/img/diego-equipe.webp",
    bio: "Responde pelo projeto do diagnóstico ao relatório: estratégia, sites e landing pages, campanhas no Meta e no Google e medição. É o ponto único de contato do cliente, do primeiro diagnóstico à leitura do resultado.",
  },
  {
    id: "gabriela",
    nome: "Gabriela Fintelman",
    cargo: "Sócia · social media, copy e vídeo",
    cargoEn: "Partner · social media, copywriting and video",
    foto: "/img/gabriela-fintelman.webp",
    bio: "Cuida da linha editorial, dos textos e da edição de vídeo. É quem transforma a estratégia em peças que as pessoas param para ler, nos anúncios e no conteúdo das redes.",
  },
] as const;

export function whatsappUrl(mensagem: string = EMPRESA.mensagemWhatsApp): string {
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Países atendidos, na ordem em que aparecem no site e no JSON-LD. */
export const AREAS = [
  { codigo: "BR", nome: "Brasil", nomeEn: "Brazil" },
  { codigo: "US", nome: "Estados Unidos", nomeEn: "United States" },
  { codigo: "PT", nome: "Portugal", nomeEn: "Portugal" },
  { codigo: "EU", nome: "União Europeia", nomeEn: "European Union" },
] as const;
