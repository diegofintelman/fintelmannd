import { Link } from "@tanstack/react-router";
import { EMPRESA } from "@/data/empresa";
import { sites } from "@/data/portfolio";

/**
 * Abertura da home na versão clara do book: texto à esquerda, retrato real do Diego à direita
 * (no celular, logo abaixo do texto). Prova social logo abaixo dos botões.
 */
export function Abertura() {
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

        <figure className="inicio__foto">
          <img
            src="/img/diego-retrato-1000.webp"
            srcSet="/img/diego-retrato-640.webp 640w, /img/diego-retrato-1000.webp 1000w"
            sizes="(min-width: 900px) 42vw, 92vw"
            alt="Diego Fintelman, fundador da Fintelman Negócios Digitais"
            width={1000}
            height={1333}
            fetchPriority="high"
          />
          <figcaption>
            <strong translate="no">Diego Fintelman</strong>
            <span>Fundador · estratégia, sites, tráfego e medição</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
