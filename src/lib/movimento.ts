// Utilitários de movimento: progresso de rolagem suavizado e checagem de preferência de movimento.
// Tudo roda só no navegador (dentro de useEffect) e para sozinho quando nada muda.

export const limitar = (x: number, min = 0, max = 1) => (x < min ? min : x > max ? max : x);

export function poucoMovimento(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Chama `aplicar` a cada quadro com o valor suavizado de `medir()` enquanto ele estiver mudando.
 * `medir` lê o DOM (getBoundingClientRect) e devolve um número; a suavização é uma mola simples.
 * Devolve a função que desliga os ouvintes.
 */
export function acompanharRolagem(medir: () => number, aplicar: (valor: number) => void, suavidade = 0.14): () => void {
  let alvo = medir();
  let atual = alvo;
  let quadro = 0;
  aplicar(atual);

  const passo = () => {
    atual += (alvo - atual) * suavidade;
    if (Math.abs(alvo - atual) < 0.0005) atual = alvo;
    aplicar(atual);
    quadro = atual !== alvo ? requestAnimationFrame(passo) : 0;
  };
  const acordar = () => {
    alvo = medir();
    if (!quadro) quadro = requestAnimationFrame(passo);
  };

  window.addEventListener("scroll", acordar, { passive: true });
  window.addEventListener("resize", acordar);
  return () => {
    cancelAnimationFrame(quadro);
    window.removeEventListener("scroll", acordar);
    window.removeEventListener("resize", acordar);
  };
}
