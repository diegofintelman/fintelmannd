import { Link, createFileRoute } from "@tanstack/react-router";
import { ARTIGOS } from "@/data/blog";
import { paginaHead } from "@/lib/seo";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { dataPorExtenso } from "@/lib/datas";

export const Route = createFileRoute("/blog/")({
  head: () =>
    paginaHead(
      "/blog",
      "Blog: Google, IAs, sites e anúncios explicados sem enrolação | Fintelman",
      "Artigos práticos sobre como aparecer no Google e nas IAs, por que o site não converte e como empresas de brasileiros no exterior podem anunciar melhor.",
      {
        trilha: [["Blog", "/blog"]],
        extras: [
          {
            "@type": "Blog",
            "@id": "https://www.fintelmannd.com.br/blog#blog",
            name: "Blog da Fintelman",
            inLanguage: "pt-BR",
            publisher: { "@id": "https://www.fintelmannd.com.br/#organizacao" },
            blogPost: ARTIGOS.map((a) => ({ "@id": `https://www.fintelmannd.com.br/blog/${a.slug}#artigo` })),
          },
        ],
      },
    ),
  component: Blog,
});

function Blog() {
  const artigos = [...ARTIGOS].sort((a, b) => b.publicado.localeCompare(a.publicado));
  return (
    <main id="conteudo" data-origem="blog">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Blog", "/blog"]]} />
          <p className="sobretitulo">Blog</p>
          <h1 className="titulo-1">
            O que aprendemos, <em>escrito para você aplicar</em>.
          </h1>
          <p className="texto-grande">
            Artigos curtos e práticos sobre Google, IAs, sites e anúncios. Sem fórmula mágica e sem jargão.
          </p>
        </div>
      </header>
      <section className="secao">
        <div className="container">
          <ul className="artigos">
            {artigos.map((a) => (
              <li key={a.slug} className="artigo-linha revelar">
                <Link to="/blog/$slug" params={{ slug: a.slug }}>
                  <span className="artigo-linha__meta">
                    <time dateTime={a.publicado}>{dataPorExtenso(a.publicado)}</time> · {a.minutos} min de leitura
                  </span>
                  <h2>{a.titulo}</h2>
                  <p>{a.descricao}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ChamadaFinal />
    </main>
  );
}
