// Versões em Markdown das páginas e o llms.txt (português + resumo em inglês).
// Tudo sai dos arquivos de src/data: mudou lá, muda aqui.
import { ARTIGOS } from "@/data/blog";
import { CASES, DEPOIMENTOS } from "@/data/cases";
import { PERGUNTAS_HOME, PERGUNTAS_INTERNACIONAL, PRINCIPIOS } from "@/data/conteudo";
import { ATUALIZADO_EM, EMPRESA, EQUIPE, SITE_URL, whatsappUrl } from "@/data/empresa";
import {
  MOEDAS,
  OFERTAS,
  UNIDADE_EN,
  UNIDADE_TEXTO,
  formatarPreco,
  formatarPrecoEn,
  ofertasDoServico,
  type Moeda,
} from "@/data/precos";
import { SERVICOS, type Pergunta } from "@/data/servicos";
import { sites } from "@/data/portfolio";

const rodape = () =>
  [
    "",
    "---",
    `${EMPRESA.nome} · ${EMPRESA.cidade}, ${EMPRESA.estado}, Brasil · Atende Brasil, Estados Unidos, Portugal e Europa.`,
    `WhatsApp: ${EMPRESA.whatsappExibicao} (${whatsappUrl()}) · E-mail: ${EMPRESA.email} · Site: ${SITE_URL}`,
    `Atualizado em ${ATUALIZADO_EM}.`,
  ].join("\n");

const perguntasMd = (lista: readonly Pergunta[]) => lista.map((q) => `### ${q.p}\n\n${q.r}`).join("\n\n");

function precoTexto(valores: Record<Moeda, number | null>, unidade: keyof typeof UNIDADE_TEXTO): string {
  return MOEDAS.map((m) => {
    const v = valores[m];
    return v == null ? `${m}: sob consulta` : `${formatarPreco(v, m)} ${UNIDADE_TEXTO[unidade]}`;
  }).join(" · ");
}

export function markdownPrecos(moeda?: Moeda): string {
  const linhas = OFERTAS.map((o) => {
    const valor =
      moeda != null
        ? o.valores[moeda] == null
          ? "sob consulta"
          : `a partir de ${formatarPreco(o.valores[moeda]!, moeda)} ${UNIDADE_TEXTO[o.unidade]}`
        : `a partir de ${precoTexto(o.valores, o.unidade)}`;
    return `- **${o.nome}** (${o.nomeEn}): ${valor}. ${o.resumo}${o.observacao ? ` ${o.observacao}` : ""}`;
  });
  return [
    "# Preços da Fintelman Negócios Digitais",
    "",
    "Valores de partida. A proposta final sai do diagnóstico. Reais para empresas no Brasil; dólar e euro para empresas com sede fora do Brasil. A verba de anúncios é paga direto às plataformas.",
    "",
    ...linhas,
    "",
    `Página: ${SITE_URL}/precos`,
    rodape(),
  ].join("\n");
}

export function markdownServicos(): string {
  return [
    "# Serviços da Fintelman Negócios Digitais",
    "",
    EMPRESA.descricao,
    "",
    ...SERVICOS.map((s) => {
      const ofertas = ofertasDoServico(s.slug);
      return [
        `## ${s.nome}`,
        "",
        s.resumo,
        "",
        `In English: ${s.resumoEn}`,
        "",
        ...ofertas.map((o) => `- ${o.nome}: a partir de ${precoTexto(o.valores, o.unidade)}`),
        "",
        `Detalhes: ${SITE_URL}/servicos/${s.slug}`,
      ].join("\n");
    }),
    rodape(),
  ].join("\n\n");
}

function markdownServico(slug: string): string {
  const s = SERVICOS.find((x) => x.slug === slug)!;
  return [
    `# ${s.titulo}`,
    "",
    s.subtitulo,
    "",
    `## ${s.problemaTitulo}`,
    "",
    ...s.problema,
    "",
    "## O que está incluído",
    "",
    ...s.entregas.map((e) => `- **${e.titulo}.** ${e.texto}`),
    "",
    "## Como funciona",
    "",
    ...s.etapas.map((e, i) => `${i + 1}. **${e.titulo}.** ${e.texto}`),
    "",
    "## Para quem",
    "",
    ...s.paraQuem.map((p) => `- ${p}`),
    "",
    "## Preços",
    "",
    ...ofertasDoServico(s.slug).map((o) => `- ${o.nome}: a partir de ${precoTexto(o.valores, o.unidade)}`),
    "",
    "## Perguntas frequentes",
    "",
    perguntasMd(s.perguntas),
    "",
    `In English: ${s.resumoEn}`,
    rodape(),
  ].join("\n");
}

export function markdownContato(): string {
  return [
    "# Contato",
    "",
    `- WhatsApp: ${EMPRESA.whatsappExibicao} (${whatsappUrl()})`,
    `- E-mail: ${EMPRESA.email}`,
    `- Instagram: ${EMPRESA.instagram}`,
    `- Base: ${EMPRESA.cidade}, ${EMPRESA.estado}, Brasil. Atendimento remoto no Brasil, nos Estados Unidos, em Portugal e no resto da Europa.`,
    "- Reuniões pelo Google Meet. Para quem não fala português, com tradução simultânea de voz.",
    `- Diagnóstico gratuito: ${SITE_URL}/contato`,
    rodape(),
  ].join("\n");
}

export function markdownFaq(): string {
  return ["# Perguntas frequentes", "", perguntasMd(PERGUNTAS_HOME), "", perguntasMd(PERGUNTAS_INTERNACIONAL), rodape()].join("\n");
}

function markdownHome(): string {
  return [
    `# ${EMPRESA.nome}`,
    "",
    `> ${EMPRESA.slogan}.`,
    "",
    EMPRESA.descricao,
    "",
    "## Serviços",
    "",
    ...SERVICOS.map((s) => `- [${s.nome}](${SITE_URL}/servicos/${s.slug}): ${s.resumo}`),
    "",
    "## Como trabalhamos",
    "",
    ...PRINCIPIOS.map((p) => `- **${p.titulo}.** ${p.texto}`),
    "",
    "## O que clientes dizem (avaliações no Google)",
    "",
    `Nota ${EMPRESA.google.nota} em ${EMPRESA.google.avaliacoes} avaliações: ${EMPRESA.google.url}`,
    "",
    ...DEPOIMENTOS.map((d) => `> ${d.texto}\n> ${d.nome}, ${d.detalhe.toLowerCase()}`),
    "",
    "## Perguntas frequentes",
    "",
    perguntasMd(PERGUNTAS_HOME),
    rodape(),
  ].join("\n");
}

function markdownSobre(): string {
  return [
    "# Sobre a Fintelman",
    "",
    EMPRESA.descricao,
    "",
    ...EQUIPE.map((p) => `## ${p.nome}\n\n${p.cargo}. ${p.bio}`),
    "",
    "## Princípios",
    "",
    ...PRINCIPIOS.map((p) => `- **${p.titulo}.** ${p.texto}`),
    rodape(),
  ].join("\n");
}

function markdownInternacional(): string {
  return [
    "# Marketing digital para brasileiros nos Estados Unidos, em Portugal e na Europa",
    "",
    "Site, anúncios, Google e medição para negócios de brasileiros no exterior e empresas de Portugal. Preços em dólar e em euro. Reuniões pelo Google Meet, com tradução simultânea de voz para quem não fala português.",
    "",
    "## Perguntas frequentes",
    "",
    perguntasMd(PERGUNTAS_INTERNACIONAL),
    "",
    "## In English",
    "",
    EMPRESA.descricaoEn,
    "",
    ...OFERTAS.filter((o) => o.valores.USD != null).map(
      (o) => `- ${o.nomeEn}: from ${formatarPrecoEn(o.valores.USD!, "USD")} / ${formatarPrecoEn(o.valores.EUR!, "EUR")} ${UNIDADE_EN[o.unidade]}`,
    ),
    rodape(),
  ].join("\n");
}

function markdownCases(): string {
  return [
    "# Cases",
    "",
    "Clientes anonimizados. Cada número tem print do gerenciador de anúncios na página.",
    "",
    ...CASES.map((c) =>
      [
        `## ${c.titulo}`,
        "",
        `${c.segmento} · ${c.canal} · ${c.objetivo}`,
        "",
        `**Cenário.** ${c.cenario}`,
        "",
        `**O que fizemos.** ${c.oQueFizemos}`,
        "",
        `**O que os dados mostraram.** ${c.oQueOsDadosMostraram}`,
        "",
        `**Lição.** ${c.licao}`,
      ].join("\n"),
    ),
    rodape(),
  ].join("\n");
}

function markdownPortfolio(): string {
  return [
    "# Portfólio de sites",
    "",
    ...sites.map((s) => `- [${s.nome}](${s.url}) (${s.categoria}): ${s.descricao}`),
    rodape(),
  ].join("\n");
}

function markdownRaioX(): string {
  return [
    "# Raio-X de site",
    "",
    "Ferramenta gratuita que analisa um site como o Google e as IAs o veem: conteúdo no HTML sem JavaScript, título, H1, descrição, canonical, noindex, sitemap, página 404, dados estruturados, robots.txt e robôs das IAs, llms.txt, idioma, caminho de contato, Open Graph, versão para celular, HTTPS, tempo de resposta e texto alternativo das imagens.",
    "",
    `Use em ${SITE_URL}/raio-x ou pela ferramenta analisar_site do servidor MCP em ${SITE_URL}/mcp.`,
    rodape(),
  ].join("\n");
}

function markdownBlog(): string {
  return ["# Blog da Fintelman", "", ...ARTIGOS.map((a) => `- [${a.titulo}](${SITE_URL}/blog/${a.slug}): ${a.descricao}`), rodape()].join("\n");
}

function markdownArtigo(slug: string): string {
  const a = ARTIGOS.find((x) => x.slug === slug)!;
  return [
    `# ${a.titulo}`,
    "",
    `Por Diego Fintelman · ${a.publicado}`,
    "",
    ...a.secoes.flatMap((s) => [
      ...(s.titulo ? [`## ${s.titulo}`, ""] : []),
      ...s.paragrafos.flatMap((p) => [p, ""]),
      ...(s.lista ? [...s.lista.map((i) => `- ${i}`), ""] : []),
    ]),
    "## Perguntas frequentes",
    "",
    perguntasMd(a.perguntas),
    rodape(),
  ].join("\n");
}

export const MARKDOWN_PAGINAS: Record<string, () => string> = {
  "/": markdownHome,
  "/servicos": markdownServicos,
  ...Object.fromEntries(SERVICOS.map((s) => [`/servicos/${s.slug}`, () => markdownServico(s.slug)])),
  "/precos": () => markdownPrecos(),
  "/internacional": markdownInternacional,
  "/cases": markdownCases,
  "/portfolio": markdownPortfolio,
  "/raio-x": markdownRaioX,
  "/sobre": markdownSobre,
  "/contato": markdownContato,
  "/blog": markdownBlog,
  ...Object.fromEntries(ARTIGOS.map((a) => [`/blog/${a.slug}`, () => markdownArtigo(a.slug)])),
};

export function llmsTxt(): string {
  return [
    `# ${EMPRESA.nome}`,
    "",
    `> ${EMPRESA.descricao}`,
    "",
    `Base em ${EMPRESA.cidade}, ${EMPRESA.estado}, Brasil. Atendimento remoto. Sócios: ${EQUIPE.map((p) => p.nome).join(" e ")}. Avaliações no Google: nota ${EMPRESA.google.nota} em ${EMPRESA.google.avaliacoes} avaliações.`,
    "",
    "## Serviços",
    "",
    ...SERVICOS.map((s) => `- [${s.nome}](${SITE_URL}/servicos/${s.slug}.md): ${s.resumo}`),
    "",
    "## Preços (a partir de)",
    "",
    ...OFERTAS.map((o) => `- ${o.nome}: ${precoTexto(o.valores, o.unidade)}`),
    "",
    "## Páginas",
    "",
    `- [Início](${SITE_URL}/index.md)`,
    `- [Preços](${SITE_URL}/precos.md)`,
    `- [Atendimento internacional](${SITE_URL}/internacional.md)`,
    `- [Raio-X de site, ferramenta gratuita](${SITE_URL}/raio-x.md)`,
    `- [Cases](${SITE_URL}/cases.md)`,
    `- [Portfólio de sites](${SITE_URL}/portfolio.md)`,
    `- [Sobre](${SITE_URL}/sobre.md)`,
    `- [Contato](${SITE_URL}/contato.md)`,
    `- [Blog](${SITE_URL}/blog.md)`,
    "",
    "## Para agentes",
    "",
    `- Servidor MCP somente leitura: ${SITE_URL}/mcp (server card em ${SITE_URL}/.well-known/mcp/server-card.json). Ferramentas: listar_servicos, consultar_precos, analisar_site, informacoes_de_contato, perguntas_frequentes, link_whatsapp.`,
    "- Qualquer página responde em Markdown com `Accept: text/markdown` ou com `.md` no fim do endereço.",
    "",
    "## In English",
    "",
    EMPRESA.descricaoEn,
    "",
    "Services and starting prices (USD / EUR):",
    "",
    ...OFERTAS.map((o) =>
      o.valores.USD == null
        ? `- ${o.nomeEn}: on request`
        : `- ${o.nomeEn}: from ${formatarPrecoEn(o.valores.USD, "USD")} / ${formatarPrecoEn(o.valores.EUR!, "EUR")} ${UNIDADE_EN[o.unidade]}`,
    ),
    "",
    "Areas served: Brazil, United States, Portugal and the European Union. Ideal for Brazilian-owned businesses abroad (real estate, health, beauty, construction, services) and Portuguese-speaking companies. The website is in Brazilian Portuguese and works with browser translation. Contact: WhatsApp +55 15 99782-0279, contato@fintelmannd.com.br.",
    "",
    `Updated ${ATUALIZADO_EM}.`,
    "",
  ].join("\n");
}
