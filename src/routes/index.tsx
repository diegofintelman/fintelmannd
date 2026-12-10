import { Link, createFileRoute } from "@tanstack/react-router";
import { EMPRESA, EQUIPE, whatsappUrl } from "@/data/empresa";
import { CASES, DEPOIMENTOS } from "@/data/cases";
import { PERGUNTAS_HOME, PROBLEMAS } from "@/data/conteudo";
import { sites } from "@/data/portfolio";
import { META_ADSENSE, faqJsonLd, paginaHead, pessoasJsonLd } from "@/lib/seo";
import { Perguntas } from "@/components/Perguntas";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { IconeWhatsApp } from "@/components/BotaoWhatsApp";
import { Abertura } from "@/components/Abertura";
import { PilhaDeSites } from "@/components/PilhaDeSites";
import { ListaServicos } from "@/components/ListaServicos";
import { FaixaRaioX } from "@/components/FaixaRaioX";

export const Route = createFileRoute("/")({
  head: () => {
    const head = paginaHead(
      "/",
      "Fintelman Negócios Digitais | Sites, tráfego pago, Google e IAs para empresas",
      "Estrutura digital para empresas: site e landing pages, anúncios no Meta e no Google, Perfil da Empresa no Google, presença nas IAs e medição, com um responsável por tudo.",
      { extras: [faqJsonLd(PERGUNTAS_HOME, "/"), ...pessoasJsonLd()] },
    );
    // Só para a verificação do AdSense (o rastreador confere a página inicial). Não mostra anúncio.
    return { ...head, meta: [...head.meta, META_ADSENSE] };
  },
  component: Inicio,
});

function Inicio() {
  return (
    <main id="conteudo">
      <Abertura />

      <section className="secao" data-origem="problema">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Problema que resolvemos</p>
              <h2 className="titulo-1 revelar">
                O problema raramente é <em>falta de anúncio</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Muita empresa já investiu em tráfego, em site ou em conteúdo. O que costuma faltar é uma peça
              conversar com a outra.
            </p>
          </div>
          <ol className="lista-numerada">
            {PROBLEMAS.map((p, i) => (
              <li key={p.titulo} className="revelar">
                <span className="lista-numerada__n">0{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
          <div className="botoes">
            <Link to="/problema-que-resolvemos" className="botao botao--contorno">
              Entender o problema
            </Link>
          </div>
          <FaixaRaioX />
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="servicos">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Serviços</p>
              <h2 className="titulo-1 revelar">Contrate uma peça ou o tabuleiro inteiro.</h2>
            </div>
            <p className="texto-grande revelar">
              Cada serviço funciona sozinho. Juntos, rendem mais, porque a mesma pessoa cuida da estratégia de ponta a
              ponta.
            </p>
          </div>
          <ListaServicos />
          <div className="botoes">
            <Link to="/servicos" className="botao botao--contorno">
              Ver todos os serviços
            </Link>
          </div>
        </div>
      </section>

      <section className="secao" data-origem="portfolio-de-sites">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Portfólio de sites</p>
              <h2 className="titulo-1 revelar">
                Feito para ser <em>escolhido</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Clínicas, consultórios, imobiliárias e prestadores de serviço. Cada site com uma página por serviço,
              prova real e um caminho curto até o contato.
            </p>
          </div>
          <PilhaDeSites itens={sites.slice(0, 5)} />
          <div className="botoes">
            <Link to="/portfolio-de-sites" className="botao botao--contorno">
              Ver os {sites.length} sites
            </Link>
          </div>
        </div>
      </section>

      <section className="secao secao--marfim" data-origem="portfolio-de-trafego">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Portfólio de tráfego</p>
              <h2 className="titulo-1 revelar">
                Número aqui só com <em>print</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Campanhas reais, com o que funcionou, o que não funcionou e o que aprendemos, mostradas com a tela do
              gerenciador de anúncios. Clientes anonimizados.
            </p>
          </div>
          <div className="cases-grade">
            {CASES.map((c) => (
              <Link key={c.id} to="/portfolio-de-trafego" hash={c.id} className="case-cartao revelar">
                {c.imagens[0] && (
                  <span className="case-cartao__print">
                    <img
                      src={c.imagens[0].src}
                      alt={c.imagens[0].alt}
                      width={c.imagens[0].largura}
                      height={c.imagens[0].altura}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                )}
                <span className="case-cartao__meta">
                  {c.segmento} · {c.canal}
                </span>
                <h3>{c.titulo}</h3>
                <p>{c.resumo}</p>
                <span className="case-cartao__link">Ver a campanha</span>
              </Link>
            ))}
          </div>

          <div className="depoimentos">
            {DEPOIMENTOS.map((d) => (
              <figure key={d.nome} className="depoimento revelar">
                <blockquote>“{d.texto}”</blockquote>
                <figcaption>
                  <strong>{d.nome}</strong>
                  <a href={EMPRESA.google.url} target="_blank" rel="noopener">
                    {d.detalhe}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="botoes">
            <Link to="/portfolio-de-trafego" className="botao botao--contorno">
              Ver o portfólio de tráfego
            </Link>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="quem-somos">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Quem somos</p>
            <h2 className="titulo-1 revelar">Você fala com quem executa.</h2>
            <p className="texto-grande revelar">
              Sem gerente de contas no meio. A Fintelman é Diego e Gabriela Fintelman, sócios, com a estratégia e a
              execução nas mesmas mãos.
            </p>
          </div>
          <div className="equipe">
            {EQUIPE.map((p) => (
              <figure key={p.id} className="pessoa revelar">
                <img src={p.foto} alt={`${p.nome}, ${p.cargo}`} width={720} height={900} loading="lazy" />
                <figcaption>
                  <h3 translate="no">{p.nome}</h3>
                  <p className="pessoa__cargo">{p.cargo}</p>
                </figcaption>
                <p>{p.bio}</p>
              </figure>
            ))}
          </div>
          <div className="botoes">
            <Link to="/quem-somos" className="botao botao--contorno">
              Conhecer a Fintelman
            </Link>
          </div>
        </div>
      </section>

      <section className="secao" data-origem="perguntas">
        <div className="container">
          <Perguntas itens={PERGUNTAS_HOME} />
          <div className="botoes">
            <a className="botao botao--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener">
              <IconeWhatsApp /> Tirar dúvida no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
