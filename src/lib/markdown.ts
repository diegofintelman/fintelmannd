// Versões em Markdown das páginas e o llms.txt (português + resumo em inglês).
// Tudo sai dos arquivos de src/data: mudou lá, muda aqui.
// Regra do Diego (2026-12-09): nenhum preço aqui também. O valor sai do diagnóstico.
import { CASES, DEPOIMENTOS } from "@/data/cases";
import { FRENTES, PERGUNTAS_HOME, PERGUNTAS_INTERNACIONAL, PRINCIPIOS, PROBLEMAS, SINAIS } from "@/data/conteudo";
import { ARTIGOS } from "@/data/blog";
// Blog, internacional e Raio-X voltaram em 2026-12-09 (pedido do Diego), sem preço.
import { ATUALIZADO_EM, EMPRESA, EQUIPE, SITE_URL, whatsappUrl } from "@/data/empresa";
import { SERVICOS, type Pergunta } from "@/data/servicos";
import { sites } from "@/data/portfolio";

const PROPOSTA = "A proposta sai depois de um diagnóstico gratuito, com o escopo de cada empresa.";

const rodape = () =>
  [
    "",
    "---",
    `${EMPRESA.nome} · ${EMPRESA.cidade}, ${EMPRESA.estado}, Brasil · Atende Brasil, Estados Unidos, Portugal e Europa.`,
    `WhatsApp: ${EMPRESA.whatsappExibicao} (${whatsappUrl()}) · E-mail: ${EMPRESA.email} · Site: ${SITE_URL}`,
    `Atualizado em ${ATUALIZADO_EM}.`,
  ].join("\n");

const perguntasMd = (lista: readonly Pergunta[]) => lista.map((q) => `### ${q.p}\n\n${q.r}`).join("\n\n");

export function markdownServicos(): string {
  return [
    "# Serviços da Fintelman Negócios Digitais",
    "",
    EMPRESA.descricao,
    "",
    ...SERVICOS.map((s) =>
      [`## ${s.nome}`, "", s.resumo, "", `In English: ${s.resumoEn}`, "", `Detalhes: ${SITE_URL}/servicos/${s.slug}`].join("\n"),
    ),
    PROPOSTA,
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
    "## Perguntas frequentes",
    "",
    perguntasMd(s.perguntas),
    "",
    PROPOSTA,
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
  return ["# Perguntas frequentes", "", perguntasMd(PERGUNTAS_HOME), rodape()].join("\n");
}

function markdownHome(): string {
  return [
    `# ${EMPRESA.nome}`,
    "",
    `> ${EMPRESA.slogan}.`,
    "",
    EMPRESA.descricao,
    "",
    "## Páginas",
    "",
    `- [Quem somos](${SITE_URL}/quem-somos)`,
    `- [Problema que resolvemos](${SITE_URL}/problema-que-resolvemos)`,
    `- [Serviços](${SITE_URL}/servicos)`,
    `- [Portfólio de sites](${SITE_URL}/portfolio-de-sites)`,
    `- [Portfólio de tráfego](${SITE_URL}/portfolio-de-trafego)`,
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

function markdownQuemSomos(): string {
  return [
    "# Quem somos",
    "",
    EMPRESA.descricao,
    "",
    ...EQUIPE.map((p) => `## ${p.nome}\n\n${p.cargo}. ${p.bio}`),
    "",
    "## Como trabalhamos",
    "",
    ...PRINCIPIOS.map((p) => `- **${p.titulo}.** ${p.texto}`),
    "",
    "## Onde atendemos",
    "",
    "Empresas de todo o Brasil, negócios de brasileiros nos Estados Unidos e na Europa e empresas de Portugal. Reuniões pelo Google Meet, com tradução simultânea de voz para quem não fala português.",
    rodape(),
  ].join("\n");
}

function markdownProblema(): string {
  return [
    "# O problema que resolvemos",
    "",
    "A empresa investe no digital e o cliente não chega. Site, anúncio, perfil no Google e redes sociais já existem; o que falta é uma peça conversar com a outra e alguém responder pelo caminho inteiro do cliente.",
    "",
    "## Onde a venda se perde",
    "",
    ...PROBLEMAS.map((p) => `- **${p.titulo}** ${p.texto}`),
    "",
    "## Sinais",
    "",
    ...SINAIS.map((x) => `- ${x}`),
    "",
    "## Como resolvemos: quatro frentes, um responsável",
    "",
    ...FRENTES.map((f) => `- **${f.nome} (${f.area}).** ${f.texto} ${SITE_URL}/servicos/${f.servico}`),
    rodape(),
  ].join("\n");
}

function markdownPortfolioDeTrafego(): string {
  return [
    "# Portfólio de tráfego",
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

function markdownPortfolioDeSites(): string {
  return [
    "# Portfólio de sites",
    "",
    ...sites.map((s) => `- [${s.nome}](${s.url}) (${s.categoria}): ${s.descricao}`),
    rodape(),
  ].join("\n");
}

function markdownInternacional(): string {
  return [
    "# Marketing digital para brasileiros nos Estados Unidos, em Portugal e na Europa",
    "",
    "Site, anúncios, Google e medição para negócios de brasileiros no exterior, empresas de Portugal e empresas estrangeiras que vendem ao Brasil. Reuniões pelo Google Meet, com tradução simultânea de voz para quem não fala português.",
    "",
    PROPOSTA,
    "",
    "## Perguntas frequentes",
    "",
    perguntasMd(PERGUNTAS_INTERNACIONAL),
    "",
    "## In English",
    "",
    EMPRESA.descricaoEn,
    "",
    "Meetings run on Google Meet with real-time speech translation. Pricing is quoted after a free diagnosis, in the currency of the client's country.",
    rodape(),
  ].join("\n");
}

function markdownRaioX(): string {
  return [
    "# Raio-X de site",
    "",
    "Ferramenta gratuita que analisa um site como o Google e as IAs o veem: conteúdo no HTML sem JavaScript, título, H1, descrição, canonical, noindex, sitemap, página 404, dados estruturados, robots.txt e robôs das IAs, llms.txt, idioma, caminho de contato, Open Graph, versão para celular, HTTPS, tempo de resposta e texto alternativo das imagens. Nota de 0 a 100.",
    "",
    `Use em ${SITE_URL}/raio-x ou pela ferramenta analisar_site do servidor MCP em ${SITE_URL}/mcp.`,
    rodape(),
  ].join("\n");
}

function markdownBlog(): string {
  return [
    "# Blog da Fintelman",
    "",
    ...ARTIGOS.map((a) => `- [${a.titulo}](${SITE_URL}/blog/${a.slug}): ${a.descricao}`),
    rodape(),
  ].join("\n");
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
    ...(a.perguntas.length > 0 ? ["## Perguntas frequentes", "", perguntasMd(a.perguntas)] : []),
    rodape(),
  ].join("\n");
}

export const MARKDOWN_PAGINAS: Record<string, () => string> = {
  "/": markdownHome,
  "/quem-somos": markdownQuemSomos,
  "/problema-que-resolvemos": markdownProblema,
  "/servicos": markdownServicos,
  ...Object.fromEntries(SERVICOS.map((s) => [`/servicos/${s.slug}`, () => markdownServico(s.slug)])),
  "/portfolio-de-sites": markdownPortfolioDeSites,
  "/portfolio-de-trafego": markdownPortfolioDeTrafego,
  "/contato": markdownContato,
  "/raio-x": markdownRaioX,
  "/internacional": markdownInternacional,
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
    PROPOSTA,
    "",
    "## Páginas",
    "",
    `- [Início](${SITE_URL}/index.md)`,
    `- [Quem somos](${SITE_URL}/quem-somos.md)`,
    `- [Problema que resolvemos](${SITE_URL}/problema-que-resolvemos.md)`,
    `- [Serviços](${SITE_URL}/servicos.md)`,
    `- [Portfólio de sites](${SITE_URL}/portfolio-de-sites.md)`,
    `- [Portfólio de tráfego](${SITE_URL}/portfolio-de-trafego.md)`,
    `- [Contato](${SITE_URL}/contato.md)`,
    `- [Raio-X de site, ferramenta gratuita](${SITE_URL}/raio-x.md)`,
    `- [Atendimento internacional](${SITE_URL}/internacional.md)`,
    `- [Blog](${SITE_URL}/blog.md)`,
    "",
    "## Para agentes",
    "",
    `- Servidor MCP somente leitura: ${SITE_URL}/mcp (server card em ${SITE_URL}/.well-known/mcp/server-card.json). Ferramentas: listar_servicos, analisar_site, informacoes_de_contato, perguntas_frequentes, link_whatsapp.`,
    "- Qualquer página responde em Markdown com `Accept: text/markdown` ou com `.md` no fim do endereço.",
    "",
    "## In English",
    "",
    EMPRESA.descricaoEn,
    "",
    "Services:",
    "",
    ...SERVICOS.map((s) => `- ${s.nomeEn}: ${s.resumoEn}`),
    "",
    "Areas served: Brazil, United States, Portugal and the European Union. Ideal for Brazilian-owned businesses abroad (real estate, health, beauty, construction, services) and Portuguese-speaking companies. The website is in Brazilian Portuguese and works with browser translation. Contact: WhatsApp +55 15 99782-0279, contato@fintelmannd.com.br.",
    "",
    `Updated ${ATUALIZADO_EM}.`,
    "",
  ].join("\n");
}
