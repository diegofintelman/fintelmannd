import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { comCabecalhosDeAgente, respostaParaAgentes } from "./lib/agentes";
import { ErroRaioX, analisarSite } from "./lib/raio-x";
import { COOKIE_MOEDA, ehMoeda, moedaDoPais, type Moeda } from "./data/precos";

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

const REDIRECIONAMENTOS: Record<string, string> = {
  "/trafego": "/cases",
  "/site": "/portfolio",
  "/sites": "/portfolio",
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
    return Response.redirect("https://www.fintelmannd.com.br/cases", 301);
  }
  const caminho = url.pathname.replace(/\/+$/, "") || "/";
  const destino = REDIRECIONAMENTOS[caminho.toLowerCase()];
  if (destino) return new Response(null, { status: 301, headers: { location: `${destino}${url.search}` } });
  return null;
}

// ---------- Moeda pelo país (Cloudflare). Sem seletor e sem cookie permanente ----------

const ROBO = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|embedly|preview|lighthouse|headless|python|curl|wget/i;

function lerCookie(request: Request, nome: string): string | undefined {
  const cookies = request.headers.get("cookie") ?? "";
  return cookies
    .split(";")
    .map((c) => c.trim().split("="))
    .find(([k]) => k === nome)?.[1];
}

/** Cookie de sessão só para conferência interna (?moeda=USD). Some ao fechar o navegador. */
function cookieTeste(moeda: Moeda | null): string {
  return moeda
    ? `${COOKIE_MOEDA}=${moeda}; Path=/; SameSite=Lax; Secure`
    : `${COOKIE_MOEDA}=; Path=/; Max-Age=0; SameSite=Lax; Secure`;
}

/** BRL para robôs (o site é indexado em reais); para pessoas, o país de onde acessam, a cada visita. */
function moedaDoPedido(request: Request): Moeda {
  const teste = lerCookie(request, COOKIE_MOEDA);
  if (ehMoeda(teste)) return teste;
  if (ROBO.test(request.headers.get("user-agent") ?? "")) return "BRL";
  const pais = (request as Request & { cf?: { country?: string } }).cf?.country;
  return moedaDoPais(pais);
}

// ---------- Raio-X: limite por IP e cache de 15 minutos ----------

const usoPorIp = new Map<string, number[]>();
const JANELA_MS = 10 * 60 * 1000;
const LIMITE_POR_JANELA = 12;

function dentroDoLimite(ip: string): boolean {
  const agora = Date.now();
  const recentes = (usoPorIp.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  if (recentes.length >= LIMITE_POR_JANELA) {
    usoPorIp.set(ip, recentes);
    return false;
  }
  recentes.push(agora);
  usoPorIp.set(ip, recentes);
  if (usoPorIp.size > 5000) usoPorIp.clear();
  return true;
}

function jsonResposta(dados: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}

async function raioX(request: Request, url: URL, ctx: unknown): Promise<Response> {
  if (request.method !== "GET") return jsonResposta({ erro: "Use GET." }, 405);
  const alvo = url.searchParams.get("url") ?? "";
  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "local";
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const chave = new Request(`https://www.fintelmannd.com.br/__raio-x?u=${encodeURIComponent(alvo.trim().toLowerCase())}`);
  if (cache) {
    const salvo = await cache.match(chave);
    if (salvo) return salvo;
  }
  if (!dentroDoLimite(ip)) {
    return jsonResposta({ erro: "Muitas análises seguidas. Tente de novo em alguns minutos." }, 429);
  }
  try {
    const resultado = await analisarSite(alvo);
    const resposta = jsonResposta(resultado, 200, { "cache-control": "public, max-age=900" });
    if (cache) {
      const espera = cache.put(chave, resposta.clone());
      const c = ctx as { waitUntil?: (p: Promise<unknown>) => void } | undefined;
      if (c?.waitUntil) c.waitUntil(espera);
      else await espera;
    }
    return resposta;
  } catch (e) {
    if (e instanceof ErroRaioX) return jsonResposta({ erro: e.message }, e.status);
    console.error(e);
    return jsonResposta({ erro: "Não foi possível analisar o site agora." }, 500);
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
  // O preço muda com o país: nenhum cache compartilhado pode guardar esta página.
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

      // Só para conferência interna (não há link no site): ?moeda=USD mostra o site como um visitante
      // dos EUA até fechar o navegador; ?moeda=auto volta à localização.
      const pedida = url.searchParams.get("moeda")?.toUpperCase();
      if (pedida && request.method === "GET") {
        url.searchParams.delete("moeda");
        return new Response(null, {
          status: 302,
          headers: {
            location: `${url.pathname}${url.search}`,
            "set-cookie": cookieTeste(ehMoeda(pedida) ? pedida : null),
            "cache-control": "no-store",
          },
        });
      }

      if (url.pathname === "/api/raio-x") return await raioX(request, url, ctx);

      // Agentes de IA: llms.txt, Markdown, server card e MCP antes do SSR.
      const paraAgente = await respostaParaAgentes(request);
      if (paraAgente) return paraAgente;

      const moeda = moedaDoPedido(request);
      let pedido = request;
      if (request.method === "GET" || request.method === "HEAD") {
        const headers = new Headers(request.headers);
        headers.set("x-fn-moeda", moeda);
        pedido = new Request(request.url, { method: request.method, headers });
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(pedido, env, ctx);
      const final = comCabecalhosDeAgente(request, await normalizeCatastrophicSsrResponse(response));
      return comCabecalhosDaPagina(final);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), { status: 500, headers: { "content-type": "text/html; charset=utf-8" } });
    }
  },
};
