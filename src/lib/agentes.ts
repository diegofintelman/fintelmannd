// Camada para agentes de IA, chamada pelo src/server.ts antes do SSR:
// - /llms.txt
// - Markdown da página (Accept: text/markdown ou caminho terminado em .md)
// - Link headers (RFC 8288) nas páginas HTML
// - /.well-known/mcp/server-card.json e servidor MCP somente leitura em /mcp
// Descrições das ferramentas em inglês: é a camada que agentes de fora do Brasil leem.
import { EMPRESA, SITE_URL, whatsappUrl } from "@/data/empresa";
import { ehMoeda } from "@/data/precos";
import { MARKDOWN_PAGINAS, llmsTxt, markdownContato, markdownFaq, markdownPrecos, markdownServicos } from "./markdown";
import { ErroRaioX, analisarSite, raioXMarkdown } from "./raio-x";

const MCP_PROTOCOLO = "2025-06-18";
const MCP_VERSAO = "1.0.0";
const SERVER_CARD = "/.well-known/mcp/server-card.json";

const textoUtf8 = (tipo: string) => `${tipo}; charset=utf-8`;

export function linkHeader(caminho: string): string {
  const md = caminho === "/" ? "/index.md" : `${caminho}.md`;
  return [
    `<${md}>; rel="alternate"; type="text/markdown"`,
    `</llms.txt>; rel="describedby"; type="text/plain"`,
    `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
    `<${SERVER_CARD}>; rel="service-desc"; type="application/json"`,
  ].join(", ");
}

/** Quer Markdown quando o Accept cita text/markdown com q > 0 (navegadores nunca citam). */
function querMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  return accept.split(",").some((parte) => {
    const [tipo, ...params] = parte.trim().split(";");
    if (tipo?.trim().toLowerCase() !== "text/markdown") return false;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return q ? Number(q.slice(2)) > 0 : true;
  });
}

function markdown(caminho: string, cabecalhos: Record<string, string> = {}): Response | null {
  const gerar = MARKDOWN_PAGINAS[caminho];
  if (!gerar) return null;
  return new Response(gerar(), {
    headers: {
      "content-type": textoUtf8("text/markdown"),
      vary: "Accept",
      link: linkHeader(caminho),
      "cache-control": "public, max-age=3600",
      ...cabecalhos,
    },
  });
}

// ---------- MCP (Streamable HTTP, sem sessão, somente leitura) ----------

type Ferramenta = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: Record<string, boolean>;
  executar: (args: Record<string, unknown>) => string | Promise<string>;
};

const FERRAMENTAS: Ferramenta[] = [
  {
    name: "listar_servicos",
    title: "Services",
    description:
      "Lists the services of Fintelman Negócios Digitais (Brazilian digital growth studio): websites and landing pages, Meta and Google Ads, conversion tracking, Google Business Profile / local SEO / GEO, ad creatives and content, white-label websites for agencies. Includes starting prices in BRL, USD and EUR. Output in Portuguese with English summaries.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    executar: () => markdownServicos(),
  },
  {
    name: "consultar_precos",
    title: "Prices",
    description:
      "Starting prices of every Fintelman offer. Optional currency: BRL (companies in Brazil), USD (United States and rest of the world) or EUR (Europe). Final price comes after a free diagnosis.",
    inputSchema: {
      type: "object",
      properties: { moeda: { type: "string", enum: ["BRL", "USD", "EUR"], description: "Currency code, optional." } },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
    executar: (args) => markdownPrecos(ehMoeda(args["moeda"]) ? args["moeda"] : undefined),
  },
  {
    name: "analisar_site",
    title: "Website X-ray",
    description:
      "Analyzes any public website the way Google and AI crawlers see it (HTML without JavaScript): content in HTML, title, H1, meta description, canonical, noindex, sitemap, real 404, JSON-LD, robots.txt rules for AI bots, llms.txt, language, contact path, Open Graph, mobile viewport, HTTPS, server response time and image alt text. Returns a 0-100 score and findings in Portuguese.",
    inputSchema: {
      type: "object",
      properties: { url: { type: "string", description: "Public website address, e.g. example.com" } },
      required: ["url"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
    executar: async (args) => {
      const url = typeof args["url"] === "string" ? args["url"] : "";
      try {
        return raioXMarkdown(await analisarSite(url));
      } catch (e) {
        return e instanceof ErroRaioX ? `Não foi possível analisar: ${e.message}` : "Não foi possível analisar o site agora.";
      }
    },
  },
  {
    name: "informacoes_de_contato",
    title: "Contact",
    description:
      "WhatsApp, e-mail, Instagram and location of Fintelman Negócios Digitais (Tatuí, SP, Brazil; remote service in Brazil, the US, Portugal and Europe; Google Meet with real-time speech translation).",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    executar: () => markdownContato(),
  },
  {
    name: "perguntas_frequentes",
    title: "FAQ",
    description: "Frequently asked questions: scope, international clients, meetings with translation, pricing, guarantees and account ownership.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    executar: () => markdownFaq(),
  },
  {
    name: "link_whatsapp",
    title: "WhatsApp link",
    description:
      "Builds a WhatsApp link to Fintelman with an optional message. It does not send anything: the person opens the link and sends the message.",
    inputSchema: {
      type: "object",
      properties: { mensagem: { type: "string", description: "Optional message, up to 400 characters." } },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
    executar: (args) => {
      const m = typeof args["mensagem"] === "string" ? args["mensagem"].slice(0, 400).trim() : "";
      return `Link do WhatsApp da Fintelman: ${whatsappUrl(m || EMPRESA.mensagemWhatsApp)}`;
    },
  },
];

const cors = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
};

function json(dados: unknown, status = 200): Response {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "content-type": "application/json", ...cors },
  });
}

type RpcPedido = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: { name?: unknown; arguments?: unknown };
};

async function responderRpc(pedido: RpcPedido): Promise<object | null> {
  const { id, method, params } = pedido ?? {};
  if (id === undefined || id === null) return null;
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id, result });
  const erro = (code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

  switch (method) {
    case "initialize":
      return ok({
        protocolVersion: MCP_PROTOCOLO,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "fintelman-negocios-digitais", title: EMPRESA.nome, version: MCP_VERSAO },
        instructions:
          "Public information about Fintelman Negócios Digitais, a Brazilian digital growth studio serving Brazil, the US, Portugal and Europe (prices in BRL, USD, EUR). Also offers a free website X-ray tool (analisar_site). Contact happens through WhatsApp, opened by the person.",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: FERRAMENTAS.map(({ executar: _e, ...t }) => t) });
    case "tools/call": {
      const f = FERRAMENTAS.find((x) => x.name === params?.name);
      if (!f) return erro(-32602, `Ferramenta desconhecida: ${String(params?.name)}`);
      const texto = await f.executar((params?.arguments ?? {}) as Record<string, unknown>);
      return ok({ content: [{ type: "text", text: texto }], isError: false });
    }
    default:
      return erro(-32601, `Método não suportado: ${String(method)}`);
  }
}

async function mcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") {
    return new Response("Servidor MCP da Fintelman: use POST com JSON-RPC. Server card: /.well-known/mcp/server-card.json", {
      status: 405,
      headers: { allow: "POST, OPTIONS", "content-type": textoUtf8("text/plain"), ...cors },
    });
  }
  let corpo: unknown;
  try {
    corpo = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON inválido" } }, 400);
  }
  const pedidos = (Array.isArray(corpo) ? corpo : [corpo]).slice(0, 10);
  const respostas = (await Promise.all(pedidos.map((p) => responderRpc(p as RpcPedido)))).filter(Boolean);
  if (respostas.length === 0) return new Response(null, { status: 202, headers: cors });
  return json(Array.isArray(corpo) ? respostas : respostas[0]);
}

function serverCard(): Response {
  return json({
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP_PROTOCOLO,
    serverInfo: { name: "fintelman-negocios-digitais", title: EMPRESA.nome, version: MCP_VERSAO },
    description:
      "Read-only MCP server of Fintelman Negócios Digitais: services, prices in BRL/USD/EUR, contact, FAQ and a free website X-ray for SEO and AI-readiness. No authentication.",
    documentationUrl: `${SITE_URL}/llms.txt`,
    transport: { type: "streamable-http", endpoint: `${SITE_URL}/mcp` },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: FERRAMENTAS.map(({ name, title, description }) => ({ name, title, description })),
  });
}

/** Responde pedidos de agentes; devolve null para o SSR seguir normalmente. */
export async function respostaParaAgentes(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const caminho = url.pathname.replace(/\/+$/, "") || "/";

  if (caminho === "/mcp") return mcp(request);
  if (request.method !== "GET" && request.method !== "HEAD") return null;

  if (caminho === SERVER_CARD) return serverCard();
  if (caminho === "/llms.txt" || caminho === "/llms-full.txt") {
    return new Response(llmsTxt(), {
      headers: { "content-type": textoUtf8("text/plain"), "cache-control": "public, max-age=3600" },
    });
  }
  if (caminho.endsWith(".md")) {
    const base = caminho === "/index.md" ? "/" : caminho.slice(0, -3);
    return markdown(base, { "content-location": caminho });
  }
  if (querMarkdown(request.headers.get("accept"))) return markdown(caminho);
  return null;
}

/** Acrescenta Link e Vary às páginas HTML que têm versão em Markdown. */
export function comCabecalhosDeAgente(request: Request, response: Response): Response {
  const caminho = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
  const tipo = response.headers.get("content-type") ?? "";
  if (!MARKDOWN_PAGINAS[caminho] || !tipo.includes("text/html")) return response;
  const headers = new Headers(response.headers);
  headers.set("link", linkHeader(caminho));
  headers.append("vary", "Accept");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
