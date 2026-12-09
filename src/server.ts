import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { comCabecalhosDeAgente, respostaParaAgentes } from "./lib/agentes";
import { ErroRaioX, analisarSite } from "./lib/raio-x";
import { ErroLead, ambienteDo, registrarLead, validarLead } from "./lib/leads";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then((m) => (m.default ?? m) as ServerEntry);
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;
  const body = await response.clone().text();
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    if (!(payload.unhandled === true && payload.message === "HTTPError")) return response;
  } catch {
    return response;
  }
  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), { status: 500, headers: { "content-type": "text/html; charset=utf-8" } });
}

// ---------- Redirecionamentos permanentes (endereços do site antigo) ----------

// Inclui /precos, que saiu na reorganização de 2026-12-09 (o site não mostra preço).
const REDIRECIONAMENTOS: Record<string, string> = {
  "/sobre": "/quem-somos",
  "/portfolio": "/portfolio-de-sites",
  "/site": "/portfolio-de-sites",
  "/sites": "/portfolio-de-sites",
  "/cases": "/portfolio-de-trafego",
  "/trafego": "/portfolio-de-trafego",
  "/precos": "/servicos",
  "/servicos/trafego": "/servicos/trafego-pago",
  "/politica-privacidade": "/politica-de-privacidade",
  "/privacidade": "/politica-de-privacidade",
  "/diagnostico": "/contato",
};

function redirecionamento(url: URL): Response | null {
  const host = url.hostname.toLowerCase();
  // Endereço principal é o www (o mesmo que o Google já indexou; a zona da Cloudflare também redireciona o domínio sem www).
  if (host === "fintelmannd.com.br") {
    return Response.redirect(`https://www.fintelmannd.com.br${url.pathname}${url.search}`, 301);
  }
  if (host === "portifolio.fintelmannd.com.br") {
    return Response.redirect("https://www.fintelmannd.com.br/portfolio-de-trafego", 301);
  }
  const caminho = (url.pathname.replace(/\/+$/, "") || "/").toLowerCase();
  const destino = REDIRECIONAMENTOS[caminho] ?? REDIRECIONAMENTOS[caminho.replace(/\.md$/, "")];
  if (destino) return new Response(null, { status: 301, headers: { location: `${destino}${url.search}` } });
  return null;
}

// ---------- Raio-X e leads: limite por IP ----------

type Contexto = { waitUntil?: (p: Promise<unknown>) => void } | undefined;

function criarLimite(janelaMs: number, limite: number) {
  const usoPorIp = new Map<string, number[]>();
  return (ip: string): boolean => {
    const agora = Date.now();
    const recentes = (usoPorIp.get(ip) ?? []).filter((t) => agora - t < janelaMs);
    if (recentes.length >= limite) {
      usoPorIp.set(ip, recentes);
      return false;
    }
    recentes.push(agora);
    usoPorIp.set(ip, recentes);
    if (usoPorIp.size > 5000) usoPorIp.clear();
    return true;
  };
}

const limiteRaioX = criarLimite(10 * 60 * 1000, 12);
const limiteLead = criarLimite(10 * 60 * 1000, 6);

const ipDo = (request: Request) =>
  request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "local";

function esperarDo(request: Request, ctx: unknown): (p: Promise<unknown>) => void {
  const doPedido = (request as Request & { waitUntil?: (p: Promise<unknown>) => void }).waitUntil;
  const c = ctx as Contexto;
  if (doPedido) return doPedido;
  if (c?.waitUntil) return (p) => c.waitUntil!(p);
  return (p) => void p.catch(() => {});
}

function jsonResposta(dados: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}

/** GET /api/raio-x?url=... Resultado em cache por 15 minutos para não repetir a mesma análise. */
async function raioX(request: Request, url: URL, ctx: unknown): Promise<Response> {
  if (request.method !== "GET") return jsonResposta({ erro: "Use GET." }, 405);
  const alvo = url.searchParams.get("url") ?? "";
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const chave = new Request(`https://www.fintelmannd.com.br/__raio-x?u=${encodeURIComponent(alvo.trim().toLowerCase())}`);
  if (cache) {
    const salvo = await cache.match(chave);
    if (salvo) return salvo;
  }
  if (!limiteRaioX(ipDo(request))) {
    return jsonResposta({ erro: "Muitas análises seguidas. Tente de novo em alguns minutos." }, 429);
  }
  try {
    const resultado = await analisarSite(alvo);
    const resposta = jsonResposta(resultado, 200, { "cache-control": "public, max-age=900" });
    if (cache) esperarDo(request, ctx)(cache.put(chave, resposta.clone()));
    return resposta;
  } catch (e) {
    if (e instanceof ErroRaioX) return jsonResposta({ erro: e.message }, e.status);
    console.error(e);
    return jsonResposta({ erro: "Não foi possível analisar o site agora." }, 500);
  }
}

/** POST /api/lead: formulário do relatório do Raio-X (ver src/lib/leads.ts). */
async function lead(request: Request, env: unknown, ctx: unknown): Promise<Response> {
  if (request.method !== "POST") return jsonResposta({ erro: "Use POST." }, 405);
  const origem = request.headers.get("origin");
  if (origem && !/^https:\/\/(www\.)?fintelmannd\.com\.br$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origem)) {
    return jsonResposta({ erro: "Origem não permitida." }, 403);
  }
  if (!limiteLead(ipDo(request))) {
    return jsonResposta({ erro: "Muitos envios seguidos. Tente de novo em alguns minutos." }, 429);
  }
  try {
    const corpo = await request.json().catch(() => null);
    const dados = validarLead(corpo);
    if (!dados) return jsonResposta({ ok: true });
    await registrarLead(dados, request, ambienteDo(request, env), esperarDo(request, ctx));
    return jsonResposta({ ok: true, id: dados.id, telefone: dados.whatsapp });
  } catch (e) {
    if (e instanceof ErroLead) return jsonResposta({ erro: e.message }, e.status);
    console.error(e);
    return jsonResposta({ erro: "Não foi possível enviar agora." }, 500);
  }
}

// ---------- Cabeçalhos de segurança das páginas ----------

function comCabecalhosDaPagina(response: Response): Response {
  const tipo = response.headers.get("content-type") ?? "";
  if (!tipo.includes("text/html")) return response;
  const headers = new Headers(response.headers);
  headers.set("x-content-type-options", "nosniff");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-frame-options", "SAMEORIGIN");
  headers.set("permissions-policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
  headers.set("content-language", "pt-BR");
  // HTML sempre conferido na origem: cada publicação aparece na hora.
  headers.set("cache-control", "private, no-cache");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);

      const desvio = redirecionamento(url);
      if (desvio) return desvio;

      if (url.pathname === "/api/raio-x") return await raioX(request, url, ctx);
      if (url.pathname === "/api/lead") return await lead(request, env, ctx);

      // Agentes de IA: llms.txt, Markdown, server card e MCP antes do SSR.
      const paraAgente = await respostaParaAgentes(request);
      if (paraAgente) return paraAgente;

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const final = comCabecalhosDeAgente(request, await normalizeCatastrophicSsrResponse(response));
      return comCabecalhosDaPagina(final);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), { status: 500, headers: { "content-type": "text/html; charset=utf-8" } });
    }
  },
};
