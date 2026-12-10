// Eventos para o dataLayer (GTM web GTM-K3LD28KC -> servidor Stape ss.fintelmannd.com.br).
// Os nomes seguem o que o container já entende (ver RELATORIO-TECNICO):
// - vão para GA4 e Meta (acionador "CE - eventos do site"): generate_lead, whatsapp_click,
//   contact, instagram_click.
// - só GA4 (acionador "CE - microconversões"): cta_diagnostico_click, form_start, raio_x_analise,
//   case_view, service_view, external_link_click, pagina_traduzida.
// - virtual_page_view: troca de página sem recarregar (vira page_view no GA4 e PageView na Meta).
// - consentimento_atualizado: o banner de cookies (o Pixel só dispara depois do aceite).
//
// Todo evento leva um event_id novo: o mesmo id vai para o Pixel (navegador) e para a
// Conversions API (servidor), e a Meta descarta o repetido. No lead do Raio-X, o event_id
// é o mesmo id gravado no D1.
// Os campos que o GTM lê (cta_location, cta_text, content_name, channel...) são zerados a cada
// evento, porque o GTM guarda o último valor enviado e o repetiria no evento seguinte.
// user_data (e-mail, telefone e nome de quem enviou o formulário) fica guardado de propósito:
// melhora a correspondência dos eventos seguintes na Meta. O servidor não repassa esses dados
// ao GA4, e a Meta só os recebe com o consentimento de marketing.

type Dados = Record<string, unknown>;

/** Campos que alguma tag do GTM lê. Vão como undefined quando o evento não os usa. */
const CAMPOS_DO_GTM = ["cta_location", "cta_text", "content_name", "channel", "link_url", "value", "currency", "transaction_id", "items", "page_type"];

export function novoEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function rastrear(evento: string, dados: Dados = {}): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  const limpos: Dados = {};
  for (const campo of CAMPOS_DO_GTM) limpos[campo] = undefined;
  w.dataLayer.push({
    ...limpos,
    event: evento,
    cta_location: window.location.pathname,
    ...dados,
    event_id: (dados["event_id"] as string | undefined) ?? novoEventId(),
  });
}

function origemDo(el: Element): string {
  const bloco = el.closest("[data-origem]")?.getAttribute("data-origem");
  return bloco ? `${window.location.pathname}#${bloco}` : window.location.pathname;
}

/** Um ouvinte só para a página toda: CTAs marcados, WhatsApp, e-mail, telefone e links externos. */
export function iniciarRastreamentoDeCliques(): () => void {
  const aoClicar = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest?.("a, button");
    if (!el) return;
    const cta_location = origemDo(el);
    const marcado = el.getAttribute("data-evento");
    const href = el.getAttribute("href") ?? "";
    const cta_text = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
    if (/wa\.me|api\.whatsapp\.com/.test(href)) {
      rastrear("whatsapp_click", { cta_location, cta_text, channel: "whatsapp" });
      return;
    }
    if (marcado) {
      rastrear(marcado, { cta_location, cta_text });
      return;
    }
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      rastrear("contact", { cta_location, cta_text, channel: href.startsWith("mailto:") ? "email" : "telefone" });
      return;
    }
    if (/^https?:\/\//.test(href)) {
      try {
        const destino = new URL(href);
        if (/(^|\.)instagram\.com$/.test(destino.hostname)) {
          rastrear("instagram_click", { cta_location, cta_text, channel: "instagram", link_url: destino.origin + destino.pathname });
        } else if (destino.hostname !== window.location.hostname) {
          rastrear("external_link_click", { cta_location, cta_text, link_url: destino.origin + destino.pathname });
        }
      } catch {
        /* link inválido */
      }
    }
  };
  document.addEventListener("click", aoClicar, { capture: true });
  return () => document.removeEventListener("click", aoClicar, { capture: true });
}

/**
 * Mede quem usa a tradução automática do navegador: o Google Tradutor troca o lang do <html>
 * e acrescenta a classe translated-ltr. Mostra no GA4 de que países e línguas vem o interesse.
 */
export function observarTraducao(): () => void {
  const html = document.documentElement;
  let avisado = false;
  const verificar = () => {
    const idioma = html.getAttribute("lang") ?? "";
    const traduzido = html.classList.contains("translated-ltr") || html.classList.contains("translated-rtl") || !/^pt/i.test(idioma);
    if (traduzido && !avisado) {
      avisado = true;
      rastrear("pagina_traduzida", { idioma });
    }
  };
  const obs = new MutationObserver(verificar);
  obs.observe(html, { attributes: true, attributeFilter: ["class", "lang"] });
  return () => obs.disconnect();
}

// ---------- Origem da visita (vai junto com o lead) ----------

const CHAVE_ORIGEM = "fn_origem";
const CAMPOS_ORIGEM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"];

/**
 * Guarda na sessão de onde a pessoa veio (UTMs, gclid, fbclid, página de entrada e site de origem).
 * Fica no sessionStorage, some ao fechar a aba e só sai do navegador se a pessoa enviar um formulário.
 */
export function guardarOrigemDaVisita(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const nova: Record<string, string> = {};
    for (const k of CAMPOS_ORIGEM) {
      const v = params.get(k);
      if (v) nova[k] = v.slice(0, 300);
    }
    const veioDeCampanha = Object.keys(nova).length > 0;
    if (sessionStorage.getItem(CHAVE_ORIGEM) && !veioDeCampanha) return;
    nova["entrada"] = window.location.pathname;
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      nova["referencia"] = document.referrer.slice(0, 300);
    }
    sessionStorage.setItem(CHAVE_ORIGEM, JSON.stringify(nova));
  } catch {
    /* navegação privada */
  }
}

export function origemDaVisita(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE_ORIGEM) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

/**
 * user_data no formato que o GTM lê (variáveis dlv - user_data.*): o Pixel faz o hash no
 * navegador e a tag da Conversions API faz no servidor. Nada vai para o GA4.
 */
export function dadosDoUsuario(p: { email: string; telefone: string; nome: string }) {
  const [primeiro = "", ...resto] = p.nome.trim().toLowerCase().split(/\s+/);
  return {
    email: p.email.trim().toLowerCase(),
    ...(p.telefone ? { phone_number: p.telefone } : {}),
    ...(primeiro ? { first_name: primeiro } : {}),
    ...(resto.length > 0 ? { last_name: resto.join(" ") } : {}),
    ...(p.telefone.startsWith("+55") ? { country: "br" } : {}),
  };
}
