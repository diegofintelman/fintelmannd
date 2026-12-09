// Eventos para o dataLayer (GTM). Modelo de eventos do RELATORIO-TECNICO, seção 6:
// conversões: diagnostico_submit, form_submit, newsletter_subscribe
// microconversões (NUNCA marcar como conversão): cta_diagnostico_click, cta_whatsapp_click,
// cta_contact_click, form_start, external_link_click, case_view, service_view,
// raio_x_analise, moeda_alterada, pagina_traduzida.
// Todo evento leva "origem": a página e, quando existe, o bloco de onde veio o clique.

type Dados = Record<string, string | number | boolean | undefined>;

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
