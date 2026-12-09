// Raio-X: analisa um site público como o Google e as IAs o veem (HTML sem JavaScript).
// Roda na borda (Cloudflare Workers) e no Node local. Usado por /api/raio-x e pela
// ferramenta analisar_site do servidor MCP. Não grava nada: só lê páginas públicas.

export type Status = "ok" | "alerta" | "falha";
export type Grupo = "Google" | "IAs" | "Conversão" | "Técnico";

export type Verificacao = {
  id: string;
  grupo: Grupo;
  titulo: string;
  status: Status;
  detalhe: string;
  peso: number;
};

export type ResultadoRaioX = {
  url: string;
  urlFinal: string;
  analisadoEm: string;
  tempoMs: number;
  tamanhoKb: number;
  nota: number;
  resumo: string;
  tituloPagina: string;
  verificacoes: Verificacao[];
};

export class ErroRaioX extends Error {
  constructor(
    mensagem: string,
    readonly status = 400,
  ) {
    super(mensagem);
  }
}

const UA = "Mozilla/5.0 (compatible; FintelmanRaioX/1.0; +https://www.fintelmannd.com.br/raio-x)";
const LIMITE_HTML = 2_500_000;
const LIMITE_AUX = 300_000;

// ---------- Validação do endereço (só sites públicos) ----------

function validarDestino(u: URL): void {
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new ErroRaioX("Use um endereço http ou https.");
  if (u.username || u.password) throw new ErroRaioX("Endereço inválido.");
  if (u.port && u.port !== "80" && u.port !== "443") throw new ErroRaioX("Use o endereço público do site, sem porta.");
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (
    !host.includes(".") ||
    host === "localhost" ||
    /\.(local|localhost|internal|lan|home|test|invalid|example)$/.test(host)
  ) {
    throw new ErroRaioX("Informe o domínio público do site, como suaempresa.com.br.");
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith("[") || host.includes(":")) {
    throw new ErroRaioX("Informe o domínio do site, não o endereço IP.");
  }
}

export function normalizarUrl(entrada: string): URL {
  let s = (entrada ?? "").trim();
  if (!s) throw new ErroRaioX("Informe o endereço do site.");
  if (s.length > 300) throw new ErroRaioX("Endereço longo demais.");
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    throw new ErroRaioX("Endereço inválido. Exemplo: suaempresa.com.br");
  }
  validarDestino(u);
  u.hash = "";
  return u;
}

// ---------- Busca com limite de tempo, tamanho e redirecionamentos ----------

async function lerLimitado(r: Response, limite: number): Promise<string> {
  if (!r.body) return "";
  const leitor = r.body.getReader();
  const partes: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    partes.push(value);
    total += value.byteLength;
    if (total >= limite) {
      await leitor.cancel().catch(() => {});
      break;
    }
  }
  const tudo = new Uint8Array(total);
  let pos = 0;
  for (const p of partes) {
    tudo.set(p.subarray(0, Math.min(p.byteLength, total - pos)), pos);
    pos += p.byteLength;
    if (pos >= total) break;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(tudo);
}

type Busca = { status: number; urlFinal: URL; corpo: string; ms: number; headers: Headers; bytes: number };

async function buscar(url: URL, limite: number, tempo: number): Promise<Busca> {
  let atual = url;
  const inicio = Date.now();
  for (let saltos = 0; saltos <= 5; saltos++) {
    const r = await fetch(atual.toString(), {
      redirect: "manual",
      headers: {
        "user-agent": UA,
        accept: "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8",
        "accept-language": "pt-BR,pt;q=0.9,en;q=0.8",
      },
      signal: AbortSignal.timeout(tempo),
    });
    const destino = r.headers.get("location");
    if (r.status >= 300 && r.status < 400 && destino) {
      await r.body?.cancel().catch(() => {});
      const proximo = new URL(destino, atual);
      validarDestino(proximo);
      atual = proximo;
      continue;
    }
    const corpo = await lerLimitado(r, limite);
    return {
      status: r.status,
      urlFinal: atual,
      corpo,
      ms: Date.now() - inicio,
      headers: r.headers,
      bytes: new TextEncoder().encode(corpo).byteLength,
    };
  }
  throw new ErroRaioX("O site redireciona vezes demais.");
}

async function buscarAux(url: URL): Promise<Busca | null> {
  try {
    return await buscar(url, LIMITE_AUX, 6000);
  } catch {
    return null;
  }
}

// ---------- Leitura do HTML ----------

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decodificar(t: string): string {
  return t
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n: string) => ENTIDADES[n.toLowerCase()] ?? m);
}

function semTags(t: string): string {
  return decodificar(t.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function atributos(tag: string): Record<string, string> {
  const res: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  const corpo = tag.replace(/^<\s*[a-zA-Z0-9]+/, "").replace(/\/?>$/, "");
  let m: RegExpExecArray | null;
  while ((m = re.exec(corpo))) {
    const nome = m[1];
    if (!nome) continue;
    res[nome.toLowerCase()] = decodificar(m[3] ?? m[4] ?? m[5] ?? "");
  }
  return res;
}

function tagsDe(html: string, nome: string): Record<string, string>[] {
  return (html.match(new RegExp(`<${nome}\\b[^>]*>`, "gi")) ?? []).map(atributos);
}

function tiposJsonLd(no: unknown, saida: Set<string>): void {
  if (Array.isArray(no)) {
    no.forEach((n) => tiposJsonLd(n, saida));
    return;
  }
  if (!no || typeof no !== "object") return;
  const obj = no as Record<string, unknown>;
  const tipo = obj["@type"];
  if (typeof tipo === "string") saida.add(tipo);
  if (Array.isArray(tipo)) tipo.forEach((t) => typeof t === "string" && saida.add(t));
  if (obj["@graph"]) tiposJsonLd(obj["@graph"], saida);
}

const ROBOS_BUSCA_IA = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot"];
const ROBOS_TREINO_IA = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

/** Devolve os robôs da lista com "Disallow: /" no grupo que se aplica a eles. */
function bloqueados(robots: string, robos: string[]): string[] {
  type GrupoRobots = { agentes: string[]; bloqueiaTudo: boolean; liberaTudo: boolean };
  const grupos: GrupoRobots[] = [];
  let atual: GrupoRobots | null = null;
  let lendoAgentes = false;
  for (const linhaCrua of robots.split(/\r?\n/)) {
    const linha = linhaCrua.replace(/#.*/, "").trim();
    if (!linha) continue;
    const [chaveCrua, ...resto] = linha.split(":");
    const chave = (chaveCrua ?? "").trim().toLowerCase();
    const valor = resto.join(":").trim();
    if (chave === "user-agent") {
      if (!lendoAgentes || !atual) {
        atual = { agentes: [], bloqueiaTudo: false, liberaTudo: false };
        grupos.push(atual);
      }
      atual.agentes.push(valor.toLowerCase());
      lendoAgentes = true;
    } else {
      lendoAgentes = false;
      if (!atual) continue;
      if (chave === "disallow" && valor === "/") atual.bloqueiaTudo = true;
      if (chave === "allow" && valor === "/") atual.liberaTudo = true;
    }
  }
  return robos.filter((robo) => {
    const nome = robo.toLowerCase();
    const proprios = grupos.filter((g) => g.agentes.includes(nome));
    const aplicaveis = proprios.length ? proprios : grupos.filter((g) => g.agentes.includes("*"));
    return aplicaveis.some((g) => g.bloqueiaTudo && !g.liberaTudo);
  });
}

// ---------- Análise ----------

const PESOS: Record<string, number> = {
  conteudo_html: 15,
  titulo: 8,
  descricao: 5,
  h1: 7,
  canonical: 3,
  indexavel: 10,
  sitemap: 5,
  erro404: 4,
  jsonld: 8,
  ia_robots: 7,
  llms: 3,
  idioma: 3,
  contato: 8,
  og: 4,
  viewport: 4,
  https: 5,
  velocidade: 4,
  imagens_alt: 3,
};

export async function analisarSite(entrada: string): Promise<ResultadoRaioX> {
  const alvo = normalizarUrl(entrada);
  let principal: Busca;
  try {
    principal = await buscar(alvo, LIMITE_HTML, 10000);
  } catch (e) {
    if (e instanceof ErroRaioX) throw e;
    const nome = (e as Error)?.name ?? "";
    if (nome === "TimeoutError" || nome === "AbortError") {
      throw new ErroRaioX("O site demorou mais de 10 segundos para responder.", 504);
    }
    throw new ErroRaioX("Não conseguimos abrir o site. Confira o endereço e se ele está no ar.", 502);
  }
  if (principal.status >= 400) {
    throw new ErroRaioX(`O site respondeu com erro ${principal.status} para o robô de análise.`, 502);
  }

  const html = principal.corpo;
  const origem = new URL(principal.urlFinal.origin);
  const aleatorio = Math.random().toString(36).slice(2, 10);

  const [robots, llms, sitemapPadrao, inexistente] = await Promise.all([
    buscarAux(new URL("/robots.txt", origem)),
    buscarAux(new URL("/llms.txt", origem)),
    buscarAux(new URL("/sitemap.xml", origem)),
    buscarAux(new URL(`/fintelman-raio-x-${aleatorio}`, origem)),
  ]);

  const v: Verificacao[] = [];
  const add = (id: string, grupo: Grupo, titulo: string, status: Status, detalhe: string) =>
    v.push({ id, grupo, titulo, status, detalhe, peso: PESOS[id] ?? 3 });

  // Conteúdo no HTML (o que um robô sem JavaScript enxerga)
  const corpoHtml = html.match(/<body\b[\s\S]*$/i)?.[0] ?? html;
  const textoVisivel = semTags(
    corpoHtml
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|noscript|svg|template|iframe)\b[\s\S]*?<\/\1>/gi, " "),
  );
  const palavras = textoVisivel.split(" ").filter((p) => p.length > 1).length;
  add(
    "conteudo_html",
    "IAs",
    "Conteúdo visível sem JavaScript",
    palavras >= 250 ? "ok" : palavras >= 80 ? "alerta" : "falha",
    palavras >= 250
      ? `${palavras} palavras já no HTML. Google e IAs leem o conteúdo direto.`
      : palavras >= 80
        ? `Só ${palavras} palavras no HTML. Parte do conteúdo deve depender de JavaScript.`
        : `Só ${palavras} palavras no HTML. O conteúdo depende de JavaScript, e muitos robôs de IA não executam JavaScript.`,
  );

  // Título
  const titulo = semTags(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  add(
    "titulo",
    "Google",
    "Título da página",
    !titulo ? "falha" : titulo.length < 15 || titulo.length > 70 ? "alerta" : "ok",
    !titulo
      ? "A página não tem título. É o texto azul do resultado do Google."
      : titulo.length < 15
        ? `"${titulo}" é curto demais para dizer o que a empresa faz e onde.`
        : titulo.length > 70
          ? `"${titulo.slice(0, 90)}" tem ${titulo.length} caracteres e será cortado no Google.`
          : `"${titulo}"`,
  );

  // Metas
  const metas = tagsDe(html, "meta");
  const meta = (chave: string) =>
    metas.find((m) => (m["name"] ?? m["property"] ?? "").toLowerCase() === chave)?.["content"]?.trim() ?? "";
  const descricao = meta("description");
  add(
    "descricao",
    "Google",
    "Descrição para o Google",
    !descricao ? "falha" : descricao.length < 50 || descricao.length > 180 ? "alerta" : "ok",
    !descricao
      ? "Sem meta description. O Google escolhe um trecho qualquer da página."
      : descricao.length < 50
        ? `Curta demais (${descricao.length} caracteres).`
        : descricao.length > 180
          ? `Longa demais (${descricao.length} caracteres), será cortada.`
          : `${descricao.length} caracteres: "${descricao.slice(0, 120)}${descricao.length > 120 ? "…" : ""}"`,
  );

  // H1
  const h1s = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) ?? []).map(semTags).filter(Boolean);
  add(
    "h1",
    "Google",
    "Título principal (H1)",
    h1s.length === 1 ? "ok" : h1s.length === 0 ? "falha" : "alerta",
    h1s.length === 0
      ? "Nenhum H1 no HTML. Buscadores e leitores de tela não sabem qual é o assunto da página."
      : h1s.length === 1
        ? `"${h1s[0]!.slice(0, 120)}"`
        : `${h1s.length} H1 na página. O ideal é um só.`,
  );

  // Canonical
  const links = tagsDe(html, "link");
  const canonical = links.find((l) => (l["rel"] ?? "").toLowerCase().split(/\s+/).includes("canonical"))?.["href"];
  add(
    "canonical",
    "Google",
    "Endereço canônico",
    canonical ? "ok" : "alerta",
    canonical ? canonical : "Sem canonical. Versões com e sem www ou com parâmetros podem competir entre si.",
  );

  // Indexação
  const robotsMeta = `${meta("robots")} ${meta("googlebot")} ${principal.headers.get("x-robots-tag") ?? ""}`.toLowerCase();
  const noindex = robotsMeta.includes("noindex");
  add(
    "indexavel",
    "Google",
    "Liberado para o Google",
    noindex ? "falha" : "ok",
    noindex ? "A página pede para NÃO ser indexada (noindex). O Google não vai mostrá-la." : "Sem noindex. A página pode aparecer na busca.",
  );

  // robots.txt e robôs das IAs
  const robotsTxt = robots && robots.status === 200 && !/<html/i.test(robots.corpo) ? robots.corpo : "";
  const buscaBloqueados = robotsTxt ? bloqueados(robotsTxt, ROBOS_BUSCA_IA) : [];
  const treinoBloqueados = robotsTxt ? bloqueados(robotsTxt, ROBOS_TREINO_IA) : [];
  add(
    "ia_robots",
    "IAs",
    "Robôs das IAs",
    buscaBloqueados.length ? "falha" : treinoBloqueados.length ? "alerta" : "ok",
    buscaBloqueados.length
      ? `O robots.txt bloqueia robôs de busca das IAs: ${buscaBloqueados.join(", ")}. A empresa some das respostas com fonte.`
      : treinoBloqueados.length
        ? `Busca liberada, mas bloqueia ${treinoBloqueados.join(", ")}. Confirme se foi uma escolha.`
        : robotsTxt
          ? "Nenhum robô de IA bloqueado no robots.txt."
          : "Sem robots.txt. Nada bloqueado, mas falta indicar o sitemap aos robôs.",
  );

  // Sitemap
  const sitemapDeclarado = robotsTxt.match(/^\s*sitemap:\s*(\S+)/im)?.[1];
  let sitemapOk = !!(sitemapPadrao && sitemapPadrao.status === 200 && /<(urlset|sitemapindex)\b/i.test(sitemapPadrao.corpo));
  if (!sitemapOk && sitemapDeclarado) {
    try {
      const declarado = await buscarAux(new URL(sitemapDeclarado, origem));
      sitemapOk = !!(declarado && declarado.status === 200 && /<(urlset|sitemapindex)\b/i.test(declarado.corpo));
    } catch {
      /* endereço inválido no robots.txt */
    }
  }
  add(
    "sitemap",
    "Google",
    "Sitemap",
    sitemapOk ? "ok" : "falha",
    sitemapOk
      ? `Sitemap encontrado${sitemapDeclarado ? " e declarado no robots.txt" : ""}.`
      : "Sitemap não encontrado. O Google depende de achar as páginas sozinho.",
  );

  // Página inexistente
  if (inexistente) {
    const st = inexistente.status;
    add(
      "erro404",
      "Google",
      "Página inexistente responde 404",
      st === 404 || st === 410 ? "ok" : "falha",
      st === 404 || st === 410
        ? `Endereços que não existem respondem ${st}, como deve ser.`
        : `Um endereço inventado respondeu ${st}. O Google chama isso de soft 404 e pode indexar páginas vazias.`,
    );
  }

  // JSON-LD
  const tipos = new Set<string>();
  let blocosLd = 0;
  for (const m of html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
    blocosLd++;
    try {
      tiposJsonLd(JSON.parse(m[1] ?? ""), tipos);
    } catch {
      /* bloco inválido */
    }
  }
  add(
    "jsonld",
    "IAs",
    "Dados estruturados",
    tipos.size ? "ok" : blocosLd ? "alerta" : "falha",
    tipos.size
      ? `Tipos encontrados: ${[...tipos].slice(0, 8).join(", ")}.`
      : blocosLd
        ? "Existe JSON-LD, mas com erro de sintaxe."
        : "Nenhum JSON-LD. Google e IAs não recebem os dados da empresa em linguagem de máquina.",
  );

  // llms.txt
  const llmsOk = !!(llms && llms.status === 200 && !/<(!doctype|html)/i.test(llms.corpo.slice(0, 500)) && llms.corpo.trim().length > 40);
  add(
    "llms",
    "IAs",
    "Arquivo llms.txt",
    llmsOk ? "ok" : "alerta",
    llmsOk ? "llms.txt publicado: um resumo do site para agentes e IAs." : "Sem llms.txt. É opcional, barato e já é lido por agentes de IA.",
  );

  // Idioma
  const lang = html.match(/<html\b[^>]*\blang\s*=\s*["']?([^"'\s>]+)/i)?.[1];
  add(
    "idioma",
    "IAs",
    "Idioma declarado",
    lang ? "ok" : "alerta",
    lang ? `lang="${lang}". Tradutores e IAs sabem em que língua o site está.` : "Sem atributo lang. Tradução automática e leitores de tela erram mais.",
  );

  // Contato
  const hrefs = tagsDe(html, "a").map((a) => (a["href"] ?? "").toLowerCase());
  const canais: string[] = [];
  if (hrefs.some((h) => /wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(h))) canais.push("WhatsApp");
  if (hrefs.some((h) => h.startsWith("tel:"))) canais.push("telefone");
  if (hrefs.some((h) => h.startsWith("mailto:"))) canais.push("e-mail");
  if (/<form\b/i.test(html)) canais.push("formulário");
  add(
    "contato",
    "Conversão",
    "Caminho de contato",
    canais.length ? "ok" : "falha",
    canais.length
      ? `Encontrado no HTML: ${canais.join(", ")}.`
      : "Nenhum link de WhatsApp, telefone, e-mail ou formulário no HTML. Se existe, depende de JavaScript.",
  );

  // Open Graph
  const ogTitulo = meta("og:title");
  const ogImagem = meta("og:image");
  add(
    "og",
    "Conversão",
    "Prévia ao compartilhar",
    ogTitulo && ogImagem ? "ok" : ogTitulo || ogImagem ? "alerta" : "falha",
    ogTitulo && ogImagem
      ? "Título e imagem definidos para WhatsApp e redes sociais."
      : ogTitulo || ogImagem
        ? `Falta ${ogImagem ? "og:title" : "og:image"}. O link compartilhado no WhatsApp fica incompleto.`
        : "Sem Open Graph. O link enviado no WhatsApp aparece sem imagem e sem título.",
  );

  // Celular
  const viewport = meta("viewport");
  add(
    "viewport",
    "Conversão",
    "Versão para celular",
    viewport.includes("width=device-width") ? "ok" : "falha",
    viewport.includes("width=device-width") ? "Página ajustada à largura do celular." : "Sem viewport. No celular, a página aparece miniaturizada.",
  );

  // HTTPS
  const https = principal.urlFinal.protocol === "https:";
  add("https", "Técnico", "Conexão segura (HTTPS)", https ? "ok" : "falha", https ? "Site servido com HTTPS." : "O site termina em http, sem cadeado. Navegadores marcam como não seguro.");

  // Velocidade
  const ms = principal.ms;
  add(
    "velocidade",
    "Técnico",
    "Resposta do servidor",
    ms <= 1200 ? "ok" : ms <= 3000 ? "alerta" : "falha",
    `${(ms / 1000).toFixed(1).replace(".", ",")} s para entregar ${Math.round(principal.bytes / 1024)} KB de HTML, medido do nosso servidor.`,
  );

  // Imagens
  const imgs = tagsDe(html, "img");
  const semAlt = imgs.filter((i) => !("alt" in i)).length;
  add(
    "imagens_alt",
    "Técnico",
    "Texto alternativo nas imagens",
    semAlt === 0 ? "ok" : semAlt / Math.max(imgs.length, 1) > 0.3 ? "falha" : "alerta",
    imgs.length === 0
      ? "Nenhuma imagem no HTML."
      : semAlt === 0
        ? `As ${imgs.length} imagens têm alt.`
        : `${semAlt} de ${imgs.length} imagens sem alt. Prejudica acessibilidade e busca de imagens.`,
  );

  const total = v.reduce((s, x) => s + x.peso, 0);
  const pontos = v.reduce((s, x) => s + x.peso * (x.status === "ok" ? 1 : x.status === "alerta" ? 0.5 : 0), 0);
  const nota = Math.round((pontos / total) * 100);

  return {
    url: alvo.toString(),
    urlFinal: principal.urlFinal.toString(),
    analisadoEm: new Date().toISOString(),
    tempoMs: ms,
    tamanhoKb: Math.round(principal.bytes / 1024),
    nota,
    resumo:
      nota >= 85
        ? "Base técnica sólida. Google e IAs conseguem ler o site; o ganho agora está em conteúdo, autoridade e conversão."
        : nota >= 60
          ? "Tem base, com falhas que custam visitas e contatos. As correções em vermelho vêm primeiro."
          : "O site perde visitas e contatos por problemas técnicos. Antes de investir em anúncio ou conteúdo, vale corrigir a base.",
    tituloPagina: titulo,
    verificacoes: v,
  };
}

/** Resumo em Markdown, usado pelo servidor MCP. */
export function raioXMarkdown(r: ResultadoRaioX): string {
  const simbolo = { ok: "OK", alerta: "ATENÇÃO", falha: "FALHA" } as const;
  const linhas = r.verificacoes.map((x) => `- [${simbolo[x.status]}] ${x.grupo} · ${x.titulo}: ${x.detalhe}`);
  return [
    `# Raio-X de ${r.urlFinal}`,
    "",
    `Nota: ${r.nota}/100. ${r.resumo}`,
    "",
    ...linhas,
    "",
    `Análise completa e explicada: https://www.fintelmannd.com.br/raio-x?url=${encodeURIComponent(r.url)}`,
  ].join("\n");
}
