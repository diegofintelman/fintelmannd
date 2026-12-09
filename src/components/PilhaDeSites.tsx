import { useEffect, useRef, type CSSProperties } from "react";
import { previewDe, type SiteProject } from "@/data/portfolio";
import { acompanharRolagem, limitar, poucoMovimento } from "@/lib/movimento";

/**
 * Sites em pilha de cartas. Cada cartão fica preso no topo; o próximo sobe inclinado e desfocado,
 * assenta reto e nítido, e o de baixo recua e escurece, aparecendo por cima como borda da pilha.
 * O nome do site fica num recorte no canto inferior esquerdo do cartão.
 * Com "menos movimento", vira uma lista comum de cartões.
 */
export function PilhaDeSites({ itens }: { itens: readonly SiteProject[] }) {
  const lista = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = lista.current;
    if (!ol || poucoMovimento()) return;
    ol.classList.add("pilha--viva");
    const cartoes = Array.from(ol.children) as HTMLElement[];
    const paradas: (() => void)[] = cartoes.map((li, i) => {
      const proximo = cartoes[i + 1];
      return acompanharRolagem(
        // Um único número codifica as duas fases: entrada (0 a 1) e recuo sob o próximo (1 a 2).
        () => {
          const vh = window.innerHeight;
          const topoFixo = parseFloat(getComputedStyle(li).top) || 0;
          const r = li.getBoundingClientRect();
          const entrada = limitar((vh - r.top) / Math.max(1, vh - topoFixo));
          if (!proximo) return entrada;
          const rp = proximo.getBoundingClientRect();
          const recuo = limitar((topoFixo + r.height - rp.top) / r.height);
          return entrada + recuo;
        },
        (v) => {
          li.style.setProperty("--e", Math.min(v, 1).toFixed(4));
          li.style.setProperty("--r", Math.max(v - 1, 0).toFixed(4));
        },
        0.16,
      );
    });
    return () => paradas.forEach((parar) => parar());
  }, [itens]);

  return (
    <ol ref={lista} className="pilha">
      {itens.map((s, i) => (
        <li key={s.url} className="pilha__item" style={{ "--i": i } as CSSProperties}>
          <a className="pilha__cartao" href={s.url} target="_blank" rel="noopener" data-origem="portfolio">
            <img
              src={previewDe(s.url)}
              alt={`Página inicial do site ${s.nome}`}
              width={960}
              height={540}
              loading={i < 2 ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="pilha__rotulo">
              <span className="pilha__n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong translate="no">{s.nome}</strong>
                <small>{s.categoria}</small>
              </span>
              <span className="pilha__abrir">Abrir o site</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
