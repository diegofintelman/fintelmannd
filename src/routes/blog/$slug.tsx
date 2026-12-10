import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ARTIGOS, artigo } from "@/data/blog";
import { servico } from "@/data/servicos";
import { EQUIPE } from "@/data/empresa";
import { META_ADSENSE, OG_PADRAO, artigoJsonLd, faqJsonLd, paginaHead } from "@/lib/seo";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { dataPorExtenso } from "@/lib/datas";
import { RaioXMini } from "@/components/RaioXMini";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const a = artigo(params.slug);
    if (!a) throw notFound();
    return { slug: a.slug };
  },
  head: ({ params }) => {
    const a = artigo(params.slug);
    if (!a) return {};
    const caminho = `/blog/${a.slug}`;
    const head = paginaHead(caminho, `${a.titulo} | Fintelman`, a.descricao, {
      tipo: "article",
      imagem: OG_PADRAO,
      trilha: [
        ["Blog", "/blog"],
        [a.titulo, caminho],
      ],
      extras: [artigoJsonLd(a), ...(a.perguntas.length > 0 ? [faqJsonLd(a.perguntas, caminho)] : [])],
    });
    return {
      ...head,
      meta: [
        ...head.meta,
        { property: "article:published_time", content: a.publicado },
        { property: "article:modified_time", content: a.atualizado },
        { property: "article:author", content: "Diego Fintelman" },
        META_ADSENSE,
      ],
    };
  },
  component: PaginaArtigo,
});

function PaginaArtigo() {
  const { slug } = Route.useLoaderData();
  const a = artigo(slug)!;
  const s = servico(a.servico);
  const autor = EQUIPE[0];
  const outros = ARTIGOS.filter((x) => x.slug !== a.slug);
  return (
    <main id="conteudo" data-origem={`blog-${a.slug}`}>
      <div className="progresso-leitura" aria-hidden="true" />
      <article>
        <header className="cabeca-pagina">
          <div className="container leitura" style={{ maxWidth: 820 }}>
            <Trilha
              itens={[
                ["Blog", "/blog"],
                [a.titulo, `/blog/${a.slug}`],
              ]}
            />
            <h1 className="titulo-1" style={{ maxWidth: "none" }}>
              {a.titulo}
            </h1>
            <p className="texto-grande">{a.descricao}</p>
            <p className="artigo-linha__meta" style={{ marginTop: 24 }}>
              Por <span translate="no">{autor.nome}</span> · <time dateTime={a.publicado}>{dataPorExtenso(a.publicado)}</time>{" "}
              · {a.minutos} min de leitura
              {a.atualizado !== a.publicado && (
                <>
                  {" "}
                  · atualizado em <time dateTime={a.atualizado}>{dataPorExtenso(a.atualizado)}</time>
                </>
              )}
            </p>
          </div>
        </header>
        <div className="secao" style={{ paddingTop: 56 }}>
          <div className="container leitura">
            {a.secoes.map((sec, i) => (
              <section key={sec.titulo ?? i}>
                {sec.titulo && <h2>{sec.titulo}</h2>}
                {sec.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.lista && (
                  <ul>
                    {sec.lista.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {s && (
              <aside className="cartao-relacionado">
                <p className="sobretitulo" style={{ marginBottom: 10 }}>
                  Serviço relacionado
                </p>
                <h2 className="titulo-3" style={{ margin: 0 }}>
                  {s.nome}
                </h2>
                <p className="texto" style={{ margin: "10px 0 18px" }}>
                  {s.resumo}
                </p>
                <Link to="/servicos/$slug" params={{ slug: s.slug }} className="link-ouro">
                  Ver como fazemos
                </Link>
              </aside>
            )}
            <aside className="cartao-relacionado cartao-relacionado--raio" data-origem="blog-raio-x">
              <p className="sobretitulo" style={{ marginBottom: 10 }}>
                Raio-X gratuito
              </p>
              <h2 className="titulo-3" style={{ margin: 0 }}>
                Veja o seu site como o Google e as IAs veem
              </h2>
              <p className="texto" style={{ margin: "10px 0 18px" }}>
                Dezoito verificações em poucos segundos, com nota de 0 a 100.
              </p>
              <RaioXMini />
            </aside>
          </div>
        </div>
      </article>

      {a.perguntas.length > 0 && (
        <section className="secao secao--grafite">
          <div className="container">
            <Perguntas itens={a.perguntas} />
          </div>
        </section>
      )}

      {outros.length > 0 && (
        <section className="secao">
          <div className="container">
            <p className="sobretitulo">Leia também</p>
            <ul className="artigos">
              {outros.map((o) => (
                <li key={o.slug} className="artigo-linha">
                  <Link to="/blog/$slug" params={{ slug: o.slug }}>
                    <h3>{o.titulo}</h3>
                    <p>{o.descricao}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ChamadaFinal />
    </main>
  );
}
