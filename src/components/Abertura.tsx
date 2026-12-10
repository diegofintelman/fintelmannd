import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { EMPRESA } from "@/data/empresa";
import { sites } from "@/data/portfolio";
import { acompanharRolagem, limitar, poucoMovimento } from "@/lib/movimento";

/**
 * Abertura da home na versão clara do book: texto à esquerda, cena em camadas à direita
 * (no celular, logo abaixo do texto). Prova social logo abaixo dos botões.
 *
 * A cena é o recorte do Diego na frente da placa de xadrez (a imagem de estratégia do book), com a cabeça
 * saindo pela borda de cima. Camadas, do fundo para a frente: fio dourado, placa (com o xadrez e uma luz
 * quente), recorte e legenda. Cada uma anda numa velocidade com o mouse (--mx, --my) e com a rolagem
 * (--sp), e o conjunto inclina em 3D. O corte de baixo do recorte fica preso à base da placa.
 * Com "reduzir movimento" ligado, a cena fica parada, mas a sobreposição continua.
 */
export function Abertura() {
  const cena = useRef<HTMLElement>(null);

  useEffect(() => {
    const fig = cena.current;
    const secao = fig?.closest("section");
    if (!fig || !secao || poucoMovimento()) return;

    // Rolagem: 0 com a abertura no topo, 1 quando ela já saiu da tela.
    const pararRolagem = acompanharRolagem(
      () => {
        const r = secao.getBoundingClientRect();
        return limitar(-r.top / Math.max(r.height, 1));
      },
      (v) => fig.style.setProperty("--sp", v.toFixed(4)),
      0.12,
    );

    // Mouse: só em telas com ponteiro fino. A cena acompanha o cursor com uma mola e volta ao centro ao sair.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return pararRolagem;
    const alvo = { x: 0, y: 0 };
    const atual = { x: 0, y: 0 };
    let quadro = 0;
    const passo = () => {
      atual.x += (alvo.x - atual.x) * 0.08;
      atual.y += (alvo.y - atual.y) * 0.08;
      const parado = Math.abs(alvo.x - atual.x) < 0.001 && Math.abs(alvo.y - atual.y) < 0.001;
      if (parado) {
        atual.x = alvo.x;
        atual.y = alvo.y;
      }
      fig.style.setProperty("--mx", atual.x.toFixed(4));
      fig.style.setProperty("--my", atual.y.toFixed(4));
      quadro = parado ? 0 : requestAnimationFrame(passo);
    };
    const acordar = () => {
      if (!quadro) quadro = requestAnimationFrame(passo);
    };
    const mover = (e: PointerEvent) => {
      const r = fig.getBoundingClientRect();
      alvo.x = limitar((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1);
      alvo.y = limitar((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1);
      acordar();
    };
    const sair = () => {
      alvo.x = 0;
      alvo.y = 0;
      acordar();
    };
    secao.addEventListener("pointermove", mover, { passive: true });
    secao.addEventListener("pointerleave", sair);
    return () => {
      pararRolagem();
      cancelAnimationFrame(quadro);
      secao.removeEventListener("pointermove", mover);
      secao.removeEventListener("pointerleave", sair);
    };
  }, []);

  return (
    <section className="inicio" data-origem="hero">
      <div className="container inicio__grade">
        <div className="inicio__texto">
          <p className="sobretitulo">Estrutura digital para empresas</p>
          <h1 className="titulo-hero">
            Atenção vira cliente quando existe <em>estrutura</em>.
          </h1>
          <p className="texto-grande">
            Site, anúncios, Google, presença nas IAs e medição montados como um sistema só. Quem planeja é quem
            executa, e você fala direto com a gente.
          </p>
          <div className="botoes">
            <Link to="/contato" className="botao" data-evento="cta_diagnostico_click">
              Pedir diagnóstico gratuito
            </Link>
            <Link to="/servicos" className="botao botao--contorno">
              Conhecer os serviços
            </Link>
          </div>
          <ul className="inicio__provas">
            <li>
              <a href={EMPRESA.google.url} target="_blank" rel="noopener">
                <strong translate="no">{EMPRESA.google.nota}</strong>
                <span>no Google, em {EMPRESA.google.avaliacoes} avaliações</span>
              </a>
            </li>
            <li>
              <Link to="/portfolio-de-sites">
                <strong>{sites.length}</strong>
                <span>sites publicados</span>
              </Link>
            </li>
            <li>
              <Link to="/quem-somos">
                <strong>2</strong>
                <span>sócios cuidando de tudo</span>
              </Link>
            </li>
          </ul>
        </div>

        <figure ref={cena} className="inicio__foto cena">
          <div className="cena__palco">
            <div className="cena__fio" aria-hidden="true" />
            <div className="cena__placa">
              <img
                className="cena__xadrez"
                src="/img/xadrez-placa-1400.webp"
                srcSet="/img/xadrez-placa-800.webp 800w, /img/xadrez-placa-1400.webp 1400w"
                sizes="(min-width: 900px) 40vw, 92vw"
                alt=""
                width={1400}
                height={1190}
                fetchPriority="high"
              />
              <div className="cena__luz" aria-hidden="true" />
            </div>
            <div className="cena__recorte">
              <img
                className="cena__diego"
                src="/img/diego-recorte-940.webp"
                srcSet="/img/diego-recorte-620.webp 620w, /img/diego-recorte-940.webp 940w"
                sizes="(min-width: 900px) 28vw, 64vw"
                alt="Diego Fintelman, fundador da Fintelman Negócios Digitais, de braços cruzados diante de peças de xadrez douradas"
                width={940}
                height={1270}
                fetchPriority="high"
              />
            </div>
            <figcaption>
              <strong translate="no">Diego Fintelman</strong>
              <span>Fundador · estratégia, sites, tráfego e medição</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
