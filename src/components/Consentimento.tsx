import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CHAVE_CONSENTIMENTO } from "@/lib/scripts";
import { rastrear } from "@/lib/rastreamento";

type Escolha = "aceito" | "recusado";

/** Sem resposta neste tempo, na primeira visita, conta como aceite (decisão do Diego, 2026-12-10). */
const ACEITE_AUTOMATICO_MS = 15_000;

function aplicar(escolha: Escolha, forma: "clique" | "tempo" = "clique") {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  const estado = escolha === "aceito" ? "granted" : "denied";
  w.gtag?.("consent", "update", {
    ad_storage: estado,
    ad_user_data: estado,
    ad_personalization: estado,
    analytics_storage: estado,
  });
  try {
    localStorage.setItem(CHAVE_CONSENTIMENTO, escolha);
  } catch {
    /* navegação privada */
  }
  rastrear("consentimento_atualizado", { escolha, forma });
}

/**
 * Banner LGPD/GDPR. O padrão (tudo negado) já foi aplicado no <head>, antes do GTM.
 * Na primeira visita, 15 s sem clique valem como "aceito". Quando a pessoa reabre o banner para rever
 * a escolha (link com data-abrir-consentimento), não há aceite automático.
 */
export function Consentimento() {
  const [aberto, setAberto] = useState(false);
  const [automatico, setAutomatico] = useState(false);

  useEffect(() => {
    let salvo: string | null = null;
    try {
      salvo = localStorage.getItem(CHAVE_CONSENTIMENTO);
    } catch {
      /* sem acesso */
    }
    if (!salvo) {
      setAberto(true);
      setAutomatico(true);
    }
    const abrir = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-abrir-consentimento]")) {
        setAutomatico(false);
        setAberto(true);
      }
    };
    document.addEventListener("click", abrir);
    return () => document.removeEventListener("click", abrir);
  }, []);

  useEffect(() => {
    if (!aberto || !automatico) return;
    const t = window.setTimeout(() => {
      aplicar("aceito", "tempo");
      setAberto(false);
    }, ACEITE_AUTOMATICO_MS);
    return () => window.clearTimeout(t);
  }, [aberto, automatico]);

  if (!aberto) return null;
  const escolher = (e: Escolha) => {
    aplicar(e);
    setAberto(false);
  };
  return (
    <section className="consentimento" aria-label="Cookies" role="region">
      <p>
        Usamos cookies para medir visitas e anúncios. Nada de marketing é ativado sem a sua escolha.{" "}
        <Link to="/politica-de-privacidade">Saiba mais</Link>.
      </p>
      <div className="consentimento__botoes">
        <button type="button" className="botao botao--contorno botao--pequeno" onClick={() => escolher("recusado")}>
          Recusar
        </button>
        <button type="button" className="botao botao--pequeno" onClick={() => escolher("aceito")}>
          Aceitar
        </button>
      </div>
    </section>
  );
}
