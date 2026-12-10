import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { CASES, DEPOIMENTOS } from "@/data/cases";
import { EMPRESA } from "@/data/empresa";
import { paginaHead } from "@/lib/seo";
import { rastrear } from "@/lib/rastreamento";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";

export const Route = createFileRoute("/portfolio-de-trafego")({
  head: () =>
    paginaHead(
      "/portfolio-de-trafego",
      "Portfólio de tráfego pago: campanhas reais com print | Fintelman",
      "Campanhas no Meta Ads para material de concurso, clínica de estética, mentoria de carreira e produto digital: o que funcionou, o que não funcionou e o que aprendemos. Com a tela do gerenciador.",
      {
        trilha: [["Portfólio de tráfego", "/portfolio-de-trafego"]],
        extras: CASES.map((c) => ({
          "@type": "Article",
          "@id": `https://www.fintelmannd.com.br/portfolio-de-trafego#${c.id}`,
          headline: c.titulo,
          description: c.resumo,
          about: c.segmento,
          inLanguage: "pt-BR",
          author: { "@id": "https://www.fintelmannd.com.br/quem-somos#diego" },
          publisher: { "@id": "https://www.fintelmannd.com.br/#organizacao" },
          image: c.imagens.map((i) => `https://www.fintelmannd.com.br${i.src}`),
        })),
      },
    ),
  component: PortfolioDeTrafego,
});

function PortfolioDeTrafego() {
  useEffect(() => {
    // Registra qual case foi lido quando ele entra na tela (uma vez por case).
    const vistos = new Set<string>();
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const id = (e.target as HTMLElement).id;
          if (e.isIntersecting && !vistos.has(id)) {
            vistos.add(id);
            rastrear("case_view", { content_name: id });
          }
        }
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll<HTMLElement>(".case-completo").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main id="conteudo" data-origem="portfolio-de-trafego">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Portfólio de tráfego", "/portfolio-de-trafego"]]} />
          <p className="sobretitulo">Portfólio de tráfego</p>
          <h1 className="titulo-1">
            Campanhas reais com print, <em>lições sem filtro</em>.
          </h1>
          <p className="texto-grande">
            Cada campanha mostra o cenário, o que fizemos, o que os dados mostraram e o que levamos para os próximos
            projetos. Os clientes aparecem por segmento para preservar a privacidade deles.
          </p>
        </div>
      </header>

      <section className="secao">
        <div className="container">
          {CASES.map((c, i) => (
            <article key={c.id} id={c.id} className="case-completo">
              <div className="case-completo__meta">
                <span>Campanha {String(i + 1).padStart(2, "0")}</span>
                <span>{c.segmento}</span>
                <span>{c.canal}</span>
                <span>{c.objetivo}</span>
              </div>
              <h2 className="titulo-2">{c.titulo}</h2>
              <div className="case-completo__partes">
                <div>
                  <h3>Cenário</h3>
                  <p>{c.cenario}</p>
                </div>
                <div>
                  <h3>O que fizemos</h3>
                  <p>{c.oQueFizemos}</p>
                </div>
                <div>
                  <h3>O que os dados mostraram</h3>
                  <p>{c.oQueOsDadosMostraram}</p>
                </div>
                <div>
                  <h3>Lição</h3>
                  <p className="case-completo__licao">{c.licao}</p>
                </div>
              </div>
              <div className="duas-colunas" style={{ gap: 24 }}>
                {c.imagens.map((img) => (
                  <figure key={img.src} className="print">
                    <a href={img.src} target="_blank" rel="noopener" aria-label={`Ampliar: ${img.legenda}`}>
                      <img src={img.src} alt={img.alt} width={img.largura} height={img.altura} loading="lazy" decoding="async" />
                    </a>
                    <figcaption>{img.legenda}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="secao secao--marfim">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo">Quem contratou</p>
            <h2 className="titulo-2">O que dizem no Google</h2>
          </div>
          <div className="depoimentos" style={{ marginTop: 0 }}>
            {DEPOIMENTOS.map((d) => (
              <figure key={d.nome} className="depoimento">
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
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
