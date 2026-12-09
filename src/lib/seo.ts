// head() das páginas e dados estruturados (JSON-LD em @graph).
// As descrições de máquina (description dos nós) levam também o resumo em inglês: é a camada
// que as IAs leem para recomendar a empresa fora do Brasil, sem versão em inglês do site.
import { AREAS, ATUALIZADO_EM, EMPRESA, EQUIPE, SITE_URL } from "@/data/empresa";
import { MOEDAS, OFERTAS, type Moeda, type Oferta } from "@/data/precos";
import type { Pergunta, Servico } from "@/data/servicos";
import type { Artigo } from "@/data/blog";

export const OG_PADRAO = `${SITE_URL}/og/fintelman.jpg`;
const ID_ORG = `${SITE_URL}/#organizacao`;
const ID_SITE = `${SITE_URL}/#site`;

const REGIAO_POR_MOEDA: Record<Moeda, string[]> = {
  BRL: ["BR"],
  USD: ["US", "CA", "MX", "AU", "AE"],
  EUR: ["PT", "ES", "FR", "DE", "IT", "NL", "BE", "IE", "AT", "LU", "CH", "GB"],
};

const UNIDADE_CODIGO = { mes: "MON", projeto: "C62", site: "C62" } as const;

export function ofertaJsonLd(o: Oferta) {
  return MOEDAS.flatMap((moeda) => {
    const valor = o.valores[moeda];
    if (valor == null) return [];
    return [
      {
        "@type": "Offer",
        name: `${o.nome} (${moeda})`,
        url: `${SITE_URL}/precos#${o.id}`,
        priceCurrency: moeda,
        price: valor,
        availability: "https://schema.org/InStock",
        eligibleRegion: REGIAO_POR_MOEDA[moeda].map((c) => ({ "@type": "Country", name: c })),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: valor,
          priceCurrency: moeda,
          unitCode: UNIDADE_CODIGO[o.unidade],
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: UNIDADE_CODIGO[o.unidade] },
          description: "Preço inicial (a partir de). Starting price.",
        },
      },
    ];
  });
}

export function organizacaoJsonLd() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ID_ORG,
    name: EMPRESA.nome,
    alternateName: ["Fintelman", "Fintelman ND", "Diego Fintelman"],
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
    image: OG_PADRAO,
    slogan: EMPRESA.slogan,
    description: `${EMPRESA.descricao} ${EMPRESA.descricaoEn}`,
    email: EMPRESA.email,
    telephone: `+${EMPRESA.whatsapp}`,
    foundingDate: EMPRESA.fundacao,
    founder: { "@id": `${SITE_URL}/sobre#diego` },
    employee: EQUIPE.map((p) => ({ "@id": `${SITE_URL}/sobre#${p.id}` })),
    address: {
      "@type": "PostalAddress",
      addressLocality: EMPRESA.cidade,
      addressRegion: EMPRESA.estado,
      addressCountry: EMPRESA.pais,
    },
    areaServed: AREAS.map((a) =>
      a.codigo === "EU"
        ? { "@type": "AdministrativeArea", name: `${a.nome} (${a.nomeEn})` }
        : { "@type": "Country", name: a.nome, alternateName: a.nomeEn, identifier: a.codigo },
    ),
    currenciesAccepted: "BRL, USD, EUR",
    priceRange: "R$ 200 - R$ 1.500 · US$ 300 - US$ 2,400 · € 280 - € 2.200",
    knowsAbout: [
      "Criação de sites e landing pages",
      "Tráfego pago (Meta Ads, Google Ads)",
      "SEO local e Perfil da Empresa no Google",
      "Generative Engine Optimization (GEO)",
      "Rastreamento de conversões (GA4, Google Tag Manager, Meta Conversions API)",
      "Copywriting e criativos para anúncios",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${EMPRESA.whatsapp}`,
      email: EMPRESA.email,
      url: `${SITE_URL}/contato`,
      availableLanguage: ["Portuguese"],
      areaServed: ["BR", "US", "PT", "EU"],
    },
    sameAs: [EMPRESA.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços e preços",
      url: `${SITE_URL}/precos`,
      itemListElement: OFERTAS.map((o) => ({
        "@type": "OfferCatalog",
        name: `${o.nome} · ${o.nomeEn}`,
        itemListElement: ofertaJsonLd(o),
      })),
    },
  };
}

export function siteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": ID_SITE,
    url: `${SITE_URL}/`,
    name: EMPRESA.nome,
    inLanguage: "pt-BR",
    publisher: { "@id": ID_ORG },
  };
}

export function pessoasJsonLd() {
  return EQUIPE.map((p) => ({
    "@type": "Person",
    "@id": `${SITE_URL}/sobre#${p.id}`,
    name: p.nome,
    jobTitle: p.cargo,
    description: `${p.bio} ${p.cargoEn}.`,
    image: `${SITE_URL}${p.foto}`,
    worksFor: { "@id": ID_ORG },
    ...(p.id === "diego" ? { sameAs: [EMPRESA.instagram] } : {}),
  }));
}

export function servicoJsonLd(s: Servico, ofertas: Oferta[]) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/servicos/${s.slug}#servico`,
    name: s.nome,
    alternateName: s.nomeEn,
    serviceType: s.nome,
    description: `${s.subtitulo} ${s.resumoEn}`,
    url: `${SITE_URL}/servicos/${s.slug}`,
    provider: { "@id": ID_ORG },
    areaServed: ["BR", "US", "PT", "EU"].map((c) => ({ "@type": "Country", name: c })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/contato`,
      availableLanguage: "pt-BR",
    },
    offers: ofertas.flatMap(ofertaJsonLd),
  };
}

export function faqJsonLd(perguntas: readonly Pergunta[], caminho: string) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${caminho}#perguntas`,
    mainEntity: perguntas.map((q) => ({
      "@type": "Question",
      name: q.p,
      acceptedAnswer: { "@type": "Answer", text: q.r },
    })),
  };
}

export function artigoJsonLd(a: Artigo) {
  return {
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${a.slug}#artigo`,
    headline: a.titulo,
    description: a.descricao,
    datePublished: a.publicado,
    dateModified: a.atualizado,
    inLanguage: "pt-BR",
    author: { "@id": `${SITE_URL}/sobre#diego` },
    publisher: { "@id": ID_ORG },
    image: `${SITE_URL}/og/${a.slug}.jpg`,
    mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
  };
}

type Trilha = ReadonlyArray<readonly [string, string]>;

function trilhaJsonLd(caminho: string, trilha: Trilha) {
  const itens: Array<readonly [string, string]> = [["Início", "/"], ...trilha];
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${caminho}#trilha`,
    itemListElement: itens.map(([nome, url], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: nome,
      item: `${SITE_URL}${url}`,
    })),
  };
}

export function paginaHead(
  caminho: string,
  titulo: string,
  descricao: string,
  opcoes: {
    trilha?: Trilha;
    extras?: ReadonlyArray<Record<string, unknown>>;
    imagem?: string;
    tipo?: "website" | "article";
    semIndice?: boolean;
  } = {},
) {
  const url = `${SITE_URL}${caminho === "/" ? "/" : caminho}`;
  const imagem = opcoes.imagem ?? OG_PADRAO;
  const md = caminho === "/" ? "/index.md" : `${caminho}.md`;
  return {
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      {
        name: "robots",
        content: opcoes.semIndice ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:type", content: opcoes.tipo ?? "website" },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:url", content: url },
      { property: "og:image", content: imagem },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: titulo },
      { name: "twitter:title", content: titulo },
      { name: "twitter:description", content: descricao },
      { name: "twitter:image", content: imagem },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "pt-BR", href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
      { rel: "alternate", type: "text/markdown", href: md, title: "Versão em Markdown para agentes" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            organizacaoJsonLd(),
            siteJsonLd(),
            {
              "@type": "WebPage",
              "@id": `${url}#pagina`,
              url,
              name: titulo,
              description: descricao,
              inLanguage: "pt-BR",
              isPartOf: { "@id": ID_SITE },
              about: { "@id": ID_ORG },
              dateModified: ATUALIZADO_EM,
              primaryImageOfPage: imagem,
            },
            ...(opcoes.trilha ? [trilhaJsonLd(caminho, opcoes.trilha)] : []),
            ...(opcoes.extras ?? []),
          ],
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}
