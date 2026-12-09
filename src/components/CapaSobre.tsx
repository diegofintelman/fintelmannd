import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { EQUIPE } from "@/data/empresa";
import { poucoMovimento } from "@/lib/movimento";

/**
 * Capa editorial do Sobre. O nome FINTELMAN ocupa a largura toda, letra por letra subindo da sua máscara.
 * Com mouse, uma lanterna segue o cursor: dentro dela o nome vira contorno dourado, como uma prova de gráfica,
 * e as fotos dos sócios se afastam do nome em camadas. O conteúdo (título e texto) entra por `children`.
 */
const NOME = "FINTELMAN";

export function CapaSobre({ children }: { children: ReactNode }) {
  const palco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = palco.current;
    if (!el || poucoMovimento() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let alvo = { x: 0, y: 0, r: 0, dx: 0, dy: 0 };
    let atual = { ...alvo };
    let quadro = 0;
    const passo = () => {
      let parado = true;
      for (const k of ["x", "y", "r", "dx", "dy"] as const) {
        const d = alvo[k] - atual[k];
        atual[k] += d * (k === "r" ? 0.12 : 0.18);
        if (Math.abs(d) > 0.05) parado = false;
      }
      el.style.setProperty("--lx", `${atual.x}px`);
      el.style.setProperty("--ly", `${atual.y}px`);
      el.style.setProperty("--lr", `${atual.r}px`);
      el.style.setProperty("--dx", atual.dx.toFixed(3));
      el.style.setProperty("--dy", atual.dy.toFixed(3));
      quadro = parado ? 0 : requestAnimationFrame(passo);
    };
    const acordar = () => {
      if (!quadro) quadro = requestAnimationFrame(passo);
    };
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const n = (el.querySelector(".capa-sobre__nome") ?? el).getBoundingClientRect();
      const x = e.clientX - n.left;
      const y = e.clientY - n.top;
      if (alvo.r === 0) atual = { ...atual, x, y };
      alvo = { x, y, r: 150, dx: (x / r.width) * 2 - 1, dy: (y / r.height) * 2 - 1 };
      acordar();
    };
    const sair = () => {
      alvo = { ...alvo, r: 0, dx: 0, dy: 0 };
      acordar();
    };
    el.classList.add("capa-sobre--lanterna");
    el.addEventListener("pointermove", mover, { passive: true });
    el.addEventListener("pointerleave", sair);
    return () => {
      cancelAnimationFrame(quadro);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", sair);
    };
  }, []);

  const letras = [...NOME].map((l, i) => (
    <span key={i} className="capa-sobre__mascara">
      <span style={{ "--i": i } as CSSProperties}>{l}</span>
    </span>
  ));

  return (
    <header className="capa-sobre">
      <div ref={palco} className="capa-sobre__palco">
        <div className="capa-sobre__nomes">
        <div className="capa-sobre__nome" aria-hidden="true" translate="no">
          {letras}
        </div>
        <div className="capa-sobre__nome capa-sobre__nome--prova" aria-hidden="true" translate="no">
          {[...NOME].map((l, i) => (
            <span key={i} className="capa-sobre__mascara">
              <span>{l}</span>
            </span>
          ))}
        </div>
        </div>
        <div className="capa-sobre__fotos">
          {EQUIPE.map((p, i) => (
            <figure key={p.id} className="capa-sobre__foto" style={{ "--i": i } as CSSProperties}>
              <img src={p.foto} alt={`${p.nome}, ${p.cargo}`} width={720} height={900} fetchPriority={i === 0 ? "high" : "auto"} />
              <figcaption translate="no">{p.nome.split(" ")[0]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="container capa-sobre__texto">{children}</div>
    </header>
  );
}
