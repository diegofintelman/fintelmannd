import { useEffect, useRef, useState } from "react";
import { poucoMovimento } from "@/lib/movimento";

/**
 * Uma carta que se escreve sozinha: cada regra é datilografada na folha, o carimbo "Combinado" desce,
 * o lacre com F é pressionado e a folha sai para dar lugar à próxima. Pausa fora da tela e em aba oculta.
 * Com "menos movimento", mostra a primeira regra já escrita. O texto completo das regras fica na página
 * (a carta é decorativa para leitores de tela).
 */
type Etapa = "escrevendo" | "carimbo" | "saindo";

export function CartaCompromisso({ regras }: { regras: readonly { titulo: string; texto: string }[] }) {
  const [indice, setIndice] = useState(0);
  const [digitado, setDigitado] = useState(0);
  const [etapa, setEtapa] = useState<Etapa>("escrevendo");
  const [visivel, setVisivel] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  const regra = regras[indice] ?? regras[0];
  const texto = regra ? `${regra.titulo}. ${regra.texto}` : "";

  useEffect(() => {
    setQuieto(poucoMovimento());
    const el = caixa.current;
    if (!el) return;
    let naTela = false;
    const atualizar = () => setVisivel(naTela && !document.hidden);
    const obs = new IntersectionObserver(([e]) => {
      naTela = !!e?.isIntersecting;
      atualizar();
    });
    obs.observe(el);
    document.addEventListener("visibilitychange", atualizar);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", atualizar);
    };
  }, []);

  useEffect(() => {
    if (quieto || !visivel) return;
    let espera: number;
    let proximo: () => void;
    if (etapa === "escrevendo" && digitado < texto.length) {
      const anterior = texto[digitado - 1] ?? "";
      espera = 34 + (/[.,:]/.test(anterior) ? 320 : 0);
      proximo = () => setDigitado((n) => n + 1);
    } else if (etapa === "escrevendo") {
      espera = 900;
      proximo = () => setEtapa("carimbo");
    } else if (etapa === "carimbo") {
      espera = 2200;
      proximo = () => setEtapa("saindo");
    } else {
      espera = 700;
      proximo = () => {
        setIndice((i) => (i + 1) % regras.length);
        setDigitado(0);
        setEtapa("escrevendo");
      };
    }
    const t = window.setTimeout(proximo, espera);
    return () => window.clearTimeout(t);
  }, [quieto, visivel, etapa, digitado, texto, regras.length]);

  const mostrado = quieto ? texto : texto.slice(0, digitado);
  const terminou = mostrado.length === texto.length;

  return (
    <div ref={caixa} className="carta" aria-hidden="true">
      <div className={`carta__folha carta__folha--${quieto ? "carimbo" : etapa}`} key={indice}>
        <p className="carta__sobre">Carta para quem contrata</p>
        <span className={`carta__carimbo${terminou ? " carta__carimbo--pronto" : ""}`}>Combinado</span>
        <p className="carta__ola">Para a sua empresa,</p>
        <p className="carta__texto">
          {mostrado}
          {!quieto && etapa === "escrevendo" && <span className="carta__cursor" />}
        </p>
        <div className="carta__rodape">
          <span>
            Regra {String(indice + 1).padStart(2, "0")} / {String(regras.length).padStart(2, "0")}
          </span>
          <span className="carta__lacre" translate="no">
            F
          </span>
        </div>
      </div>
    </div>
  );
}
