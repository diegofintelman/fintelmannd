import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { categories, previewDe, sites, type SiteCategory } from "@/data/portfolio";
import { paginaHead } from "@/lib/seo";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { PilhaDeSites } from "@/components/PilhaDeSites";

type Filtro = "Todos" | SiteCategory;

export const Route = createFileRoute("/portfolio-de-sites")({
  head: () =>
    paginaHead(
      "/portfolio-de-sites",
      `Portfólio de sites: ${sites.length} sites e landing pages publicados | Fintelman`,
      "Sites institucionais e landing pages feitos pela Fintelman para clínicas, consultórios, imobiliárias, construção civil e prestadores de serviço.",
      {
        trilha: [["Portfólio de sites", "/portfolio-de-sites"]],
        extras: [
          {
            "@type": "ItemList",
            name: "Portfólio de sites da Fintelman",
            numberOfItems: sites.length,
            itemListElement: sites.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "WebSite", name: s.nome, url: s.url },
            })),
          },
        ],
      },
    ),
  component: PortfolioDeSites,
});

function PortfolioDeSites() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const existentes = useMemo(
    () => categories.filter((c) => c === "Todos" || sites.some((s) => s.categoria === c)),
    [],
  );
  const lista = filtro === "Todos" ? sites : sites.filter((s) => s.categoria === filtro);
  return (
    <main id="conteudo" data-origem="portfolio-de-sites">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Portfólio de sites", "/portfolio-de-sites"]]} />
          <p className="sobretitulo">Portfólio de sites</p>
          <h1 className="titulo-1">
            {sites.length} sites <em>no ar</em>.
          </h1>
          <p className="texto-grande">
            Sites institucionais e landing pages para clínicas, consultórios, imobiliárias e prestadores de serviço.
            Role para ver os destaques e clique para abrir o site publicado.
          </p>
        </div>
      </header>

      <section className="secao">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Destaques</p>
            <h2 className="titulo-2 revelar">Seis projetos para começar</h2>
          </div>
          <PilhaDeSites itens={sites.slice(0, 6)} />
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Todos os sites</p>
            <h2 className="titulo-2 revelar">Filtre pelo seu segmento</h2>
          </div>
          <div className="filtros" role="group" aria-label="Filtrar por segmento">
            {existentes.map((c) => (
              <button key={c} type="button" className="filtro" aria-pressed={filtro === c} onClick={() => setFiltro(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="vitrine">
            {lista.map((s) => (
              <a key={s.url} className="projeto" href={s.url} target="_blank" rel="noopener" data-origem="portfolio">
                <span className="projeto__imagem">
                  <img src={previewDe(s.url)} alt={`Página inicial do site ${s.nome}`} width={960} height={540} loading="lazy" decoding="async" />
                </span>
                <span className="projeto__cat">{s.categoria}</span>
                <h2 className="titulo-3" style={{ fontSize: "1.15rem", fontFamily: "var(--fonte-texto)", fontWeight: 600 }} translate="no">
                  {s.nome}
                </h2>
                <p>{s.descricao}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ChamadaFinal titulo="O próximo pode ser o seu" />
    </main>
  );
}
