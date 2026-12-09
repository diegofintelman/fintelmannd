// Leads dos formulários do site (hoje: o relatório do Raio-X).
// Caminho de cada lead, do mais seguro ao opcional:
// 1. Banco D1 da Cloudflare (binding LEADS no wrangler.jsonc): tabela "leads", consultável no painel.
// 2. Webhook opcional (variável LEAD_WEBHOOK_URL, gravada como secret na Cloudflare, nunca no repositório):
//    serve para jogar o lead numa planilha, no n8n, no e-mail ou no CRM.
// 3. Se nenhum dos dois estiver ligado, o lead inteiro vai para os logs do Worker (Workers Logs),
//    para não se perder. Com o D1 ligado, o log leva só o resumo, sem dados pessoais.
// O IP não é guardado. O país vem da rede da Cloudflare.

export class ErroLead extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

type D1Resultado = { run(): Promise<unknown> };
type D1 = { prepare(sql: string): { bind(...valores: unknown[]): D1Resultado } & D1Resultado };
type Ambiente = { LEADS?: D1; LEAD_WEBHOOK_URL?: string };

const ORIGEM_CAMPOS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "entrada",
  "referencia",
] as const;

export type Lead = {
  id: string;
  formulario: "raio-x";
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  site: string;
  nota: number | null;
  falhas: { titulo: string; status: string }[];
  origem: Partial<Record<(typeof ORIGEM_CAMPOS)[number], string>>;
  pagina: string;
  consentimento: string;
};

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** WhatsApp em formato internacional (+5515999999999). Sem DDI, assume Brasil. */
export function telefoneInternacional(bruto: string): string {
  const internacional = bruto.trim().startsWith("+");
  let digitos = bruto.replace(/\D/g, "");
  if (internacional) return digitos.length >= 8 && digitos.length <= 15 ? `+${digitos}` : "";
  digitos = digitos.replace(/^0+/, "");
  if (digitos.length === 10 || digitos.length === 11) return `+55${digitos}`;
  if (digitos.startsWith("55") && (digitos.length === 12 || digitos.length === 13)) return `+${digitos}`;
  return "";
}

export function validarLead(corpo: unknown): Lead | null {
  if (!corpo || typeof corpo !== "object") throw new ErroLead("Envio inválido.");
  const c = corpo as Record<string, unknown>;
  // Campo invisível para pessoas: robô que preenche é descartado em silêncio.
  if (texto(c["website"], 200)) return null;

  const nome = texto(c["nome"], 80);
  const email = texto(c["email"], 120).toLowerCase();
  const whatsapp = telefoneInternacional(texto(c["whatsapp"], 30));
  if (nome.length < 2) throw new ErroLead("Escreva o seu nome.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new ErroLead("Confira o e-mail.");
  if (!whatsapp) throw new ErroLead("Confira o WhatsApp, com DDD.");

  const id = texto(c["event_id"], 64);
  const notaBruta = Number(c["nota"]);
  const falhas = Array.isArray(c["falhas"])
    ? (c["falhas"] as unknown[]).slice(0, 30).map((f) => {
        const o = (f ?? {}) as Record<string, unknown>;
        return { titulo: texto(o["titulo"], 80), status: texto(o["status"], 10) };
      })
    : [];
  const origemBruta = (c["origem"] ?? {}) as Record<string, unknown>;
  const origem: Lead["origem"] = {};
  for (const k of ORIGEM_CAMPOS) {
    const v = texto(origemBruta[k], 300);
    if (v) origem[k] = v;
  }

  return {
    id: /^[a-zA-Z0-9-]{8,64}$/.test(id) ? id : crypto.randomUUID(),
    formulario: "raio-x",
    nome,
    email,
    whatsapp,
    empresa: texto(c["empresa"], 120),
    site: texto(c["site"], 300),
    nota: Number.isFinite(notaBruta) && notaBruta >= 0 && notaBruta <= 100 ? Math.round(notaBruta) : null,
    falhas,
    origem,
    pagina: texto(c["pagina"], 300),
    consentimento: texto(c["consentimento"], 20) || "pendente",
  };
}

let tabelaPronta = false;

const CRIAR_TABELA = `CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  criado_em TEXT NOT NULL,
  formulario TEXT NOT NULL,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  empresa TEXT,
  site TEXT,
  nota INTEGER,
  falhas TEXT,
  origem TEXT,
  pagina TEXT,
  pais TEXT,
  consentimento TEXT,
  navegador TEXT
)`;

async function guardar(db: D1, lead: Lead, extra: { criado_em: string; pais: string; navegador: string }) {
  if (!tabelaPronta) {
    await db.prepare(CRIAR_TABELA).run();
    tabelaPronta = true;
  }
  await db
    .prepare(
      `INSERT OR IGNORE INTO leads (id, criado_em, formulario, nome, email, whatsapp, empresa, site, nota, falhas, origem, pagina, pais, consentimento, navegador)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      lead.id,
      extra.criado_em,
      lead.formulario,
      lead.nome,
      lead.email,
      lead.whatsapp,
      lead.empresa,
      lead.site,
      lead.nota,
      JSON.stringify(lead.falhas),
      JSON.stringify(lead.origem),
      lead.pagina,
      extra.pais,
      lead.consentimento,
      extra.navegador,
    )
    .run();
}

/** Ambiente da Cloudflare: o Nitro pendura em request.runtime.cloudflare e em globalThis.__env__. */
export function ambienteDo(request: Request, env: unknown): Ambiente {
  const doPedido = (request as Request & { runtime?: { cloudflare?: { env?: Ambiente } } }).runtime?.cloudflare?.env;
  const global = (globalThis as { __env__?: Ambiente }).__env__;
  const recebido = env && typeof env === "object" && ("LEADS" in env || "LEAD_WEBHOOK_URL" in env) ? (env as Ambiente) : undefined;
  return doPedido ?? recebido ?? global ?? {};
}

export async function registrarLead(
  lead: Lead,
  request: Request,
  env: Ambiente,
  esperar: (p: Promise<unknown>) => void,
): Promise<void> {
  const extra = {
    criado_em: new Date().toISOString(),
    pais: (request as Request & { cf?: { country?: string } }).cf?.country ?? request.headers.get("cf-ipcountry") ?? "",
    navegador: (request.headers.get("user-agent") ?? "").slice(0, 200),
  };

  let guardado = false;
  if (env.LEADS) {
    try {
      await guardar(env.LEADS, lead, extra);
      guardado = true;
    } catch (e) {
      console.error("[lead] falha ao gravar no D1", e);
    }
  }

  const webhook = typeof env.LEAD_WEBHOOK_URL === "string" && /^https:\/\//.test(env.LEAD_WEBHOOK_URL) ? env.LEAD_WEBHOOK_URL : "";
  if (webhook) {
    esperar(
      fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, ...extra }),
        signal: AbortSignal.timeout(8000),
      })
        .then((r) => {
          if (!r.ok) console.error(`[lead] webhook respondeu ${r.status}`);
        })
        .catch((e) => console.error("[lead] webhook falhou", e)),
    );
  }

  const resumo = { id: lead.id, formulario: lead.formulario, site: lead.site, nota: lead.nota, pais: extra.pais, guardado, webhook: !!webhook };
  // Sem D1 e sem webhook, o log é o único registro: vai completo.
  console.log("[lead]", JSON.stringify(guardado || webhook ? resumo : { ...resumo, ...lead, ...extra }));
}
