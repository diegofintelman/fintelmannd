// Eventos para o dataLayer (GTM). Modelo de eventos do RELATORIO-TECNICO, seção 6:
// conversões: diagnostico_submit, form_submit, newsletter_subscribe, raio_x_lead
// microconversões (NUNCA marcar como conversão): cta_diagnostico_click, cta_whatsapp_click,
// cta_contact_click, form_start, external_link_click, case_view, service_view,
// pagina_traduzida, raio_x_analise.
// Todo evento leva "origem": a página e, quando existe, o bloco de onde veio o clique.
//
// raio_x_lead leva também:
// - event_id: o mesmo id gravado no lead (D1). Use como transaction_id no Google Ads e como
//   event_id na Meta (pixel e Conversions API pelo Stape), para deduplicar navegador e servidor.
// - user_data: e-mail, telefone (+55...) e nome no formato do Google (enhanced conversions).
//   No GTM: variável "Dados fornecidos pelo usuário" apontando para user_data; na Meta, em/ph/fn/ln.
//   As tags respeitam o Consent Mode (ad_user_data): sem consentimento, o Google não usa esses dados.

type Dados = Record<string, unknown>;

export function rastrear(evento: string, dados: Dados = {}): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: evento, origem: dados["origem"] ?? window.location.pathname, ...dados });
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
    const origem = origemDo(el);
    const marcado = el.getAttribute("data-evento");
    const href = el.getAttribute("href") ?? "";
    const texto = (el.textContent ?? "").trim().slice(0, 80);
    if (/wa\.me|api\.whatsapp\.com/.test(href)) {
      rastrear("cta_whatsapp_click", { origem, texto });
      return;
    }
    if (marcado) {
      rastrear(marcado, { origem, texto });
      return;
    }
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      rastrear("cta_contact_click", { origem, canal: href.startsWith("mailto:") ? "email" : "telefone" });
      return;
    }
    if (/^https?:\/\//.test(href)) {
      try {
        const destino = new URL(href);
        if (destino.hostname !== window.location.hostname) {
          rastrear("external_link_click", { origem, link_url: destino.origin + destino.pathname });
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

/** user_data no formato do Google (enhanced conversions). O GTM faz o hash antes de enviar. */
export function dadosDoUsuario(p: { email: string; telefone: string; nome: string }) {
  const [primeiro = "", ...resto] = p.nome.trim().toLowerCase().split(/\s+/);
  return {
    email: p.email.trim().toLowerCase(),
    phone_number: p.telefone,
    address: {
      first_name: primeiro,
      ...(resto.length > 0 ? { last_name: resto.join(" ") } : {}),
      ...(p.telefone.startsWith("+55") ? { country: "BR" } : {}),
    },
  };
}

