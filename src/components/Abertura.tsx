import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties } from "react";
import { EMPRESA } from "@/data/empresa";
import { sites } from "@/data/portfolio";
import { acompanharRolagem, limitar, poucoMovimento } from "@/lib/movimento";

/**
 * Abertura da home, em três atos presos à rolagem:
 * 1. Na carga, o quadro do tabuleiro se abre e o título entra linha a linha.
 * 2. Ao rolar, o texto sobe e desfoca, o quadro recolhe e o painel da estrutura sobe.
 * 3. As quatro frentes acendem uma a uma, chega um contato com a origem marcada e entra a frase final.
 *
 * Sem JavaScript ou com "menos movimento", fica uma hero comum (o painel não aparece).
 * O progresso vai em --p (0 a 1) no elemento da seção; o CSS calcula cada ato a partir dele.
 */

const ETAPAS = [
  { nome: "Site e páginas de serviço", estado: "publicado" },
  { nome: "Anúncios no Meta e no Google", estado: "no ar" },
  { nome: "Perfil da Empresa no Google", estado: "verificado" },
  { nome: "Medição dos contatos", estado: "conferida" },
] as const;

export function Abertura() {
  const secao = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = secao.current;
    if (!el || poucoMovimento()) return;
    el.classList.add("abertura--viva");
    return acompanharRolagem(
      () => {
        const r = el.getBoundingClientRect();
        const percurso = r.height - window.innerHeight;
        return percurso > 0 ? limitar(-r.top / percurso) : 0;
      },
      (p) => {
        el.style.setProperty("--p", p.toFixed(4));
        el.toggleAttribute("data-rolou", p > 0.12);
      },
    );
  }, []);

  return (
    <section ref={secao} className="abertura" data-origem="hero">
      <div className="abertura__palco">
        <div className="abertura__quadro" aria-hidden="true">
          <img
            src="/img/xadrez-1280.webp"
            srcSet="/img/xadrez-800.webp 800w, /img/xadrez-1280.webp 1280w, /img/xadrez-2000.webp 2000w"
            sizes="100vw"
            alt=""
            width={1280}
            height={907}
            fetchPriority="high"
          />
        </div>

        <div className="container abertura__conteudo">
          <p className="sobretitulo abertura__entra" style={{ "--d": 0 } as CSSProperties}>
            Estrutura digital para empresas · Brasil, EUA e Europa
          </p>
          <h1 className="titulo-hero">
            <span className="abertura__linha" style={{ "--d": 1 } as CSSProperties}>
              Atenção vira cliente
            </span>{" "}
            <span className="abertura__linha" style={{ "--d": 2 } as CSSProperties}>
              quando existe <em>estrutura</em>.
            </span>
          </h1>
          <p className="texto-grande hero__texto abertura__entra" style={{ "--d": 3 } as CSSProperties}>
            Site, anúncios, Google, presença nas IAs e medição montados como um sistema só, com um responsável por
            tudo. Para empresas no Brasil e negócios de brasileiros nos Estados Unidos e na Europa.
          </p>
          <div className="botoes abertura__entra" style={{ "--d": 4 } as CSSProperties}>
            <Link to="/contato" className="botao" data-evento="cta_diagnostico_click">
              Pedir diagnóstico gratuito
            </Link>
            <Link to="/raio-x" className="botao botao--contorno">
              Analisar meu site agora
            </Link>
          </div>
          <ul className="hero__provas abertura__entra" style={{ "--d": 5 } as CSSProperties}>
            <li>
              <a href={EMPRESA.google.url} target="_blank" rel="noopener">
                <strong translate="no">{EMPRESA.google.nota}</strong> no Google em {EMPRESA.google.avaliacoes}{" "}
                avaliações
              </a>
            </li>
            <li>
              <Link to="/portfolio">
                <strong>{sites.length}</strong> sites publicados
              </Link>
            </li>
            <li>
              Atendimento no <strong>Brasil</strong>, nos <strong>EUA</strong> e na <strong>Europa</strong>
            </li>
          </ul>
        </div>

        <span className="abertura__rolar" aria-hidden="true">
          <i />
        </span>

        <div className="abertura__painel" aria-hidden="true">
          <div className="painel__topo">
            <span className="painel__marca">F</span>
            <span>
              <b>Estrutura da sua empresa</b>
              <small>um responsável · tudo conectado</small>
            </span>
          </div>
          <ol className="painel__etapas">
            {ETAPAS.map((e, i) => (
              <li key={e.nome} style={{ "--i": i } as CSSProperties}>
                <span className="painel__n">0{i + 1}</span>
                <span className="painel__nome">{e.nome}</span>
                <span className="painel__estado">{e.estado}</span>
              </li>
            ))}
          </ol>
          <div className="painel__mensagem">
            <span className="painel__canal">WhatsApp · agora</span>
            <p>Oi! Encontrei vocês no Google e queria um orçamento.</p>
            <span className="painel__origem">origem registrada: busca no Google</span>
          </div>
        </div>

        <p className="abertura__frase titulo-1" aria-hidden="true">
          Cada peça jogando <em>com a outra</em>.
        </p>
      </div>
    </section>
  );
}
