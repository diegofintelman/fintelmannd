import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { servico } from "@/data/servicos";
import { caseId } from "@/data/cases";
import { faqJsonLd, paginaHead, servicoJsonLd } from "@/lib/seo";
import { rastrear } from "@/lib/rastreamento";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { ListaServicos } from "@/components/ListaServicos";

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const s = servico(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ params }) => {
    const s = servico(params.slug);
    if (!s) return {};
    return paginaHead(`/servicos/${s.slug}`, s.seoTitulo, s.seoDescricao, {
      trilha: [
        ["Serviços", "/servicos"],
        [s.nome, `/servicos/${s.slug}`],
      ],
      extras: [servicoJsonLd(s), faqJsonLd(s.perguntas, `/servicos/${s.slug}`)],
    });
  },
  component: PaginaServico,
});

function PaginaServico() {
  const { slug } = Route.useLoaderData();
  const s = servico(slug)!;
  const cases = s.cases.map(caseId).filter((c) => c != null);

  useEffect(() => {
    rastrear("service_view", { content_name: s.slug });
  }, [s.slug]);

  return (
    <main id="conteudo" data-origem={`servico-${s.slug}`}>
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha
            itens={[
              ["Serviços", "/servicos"],
              [s.nome, `/servicos/${s.slug}`],
            ]}
          />
          <p className="sobretitulo">{s.nome}</p>
          <h1 className="titulo-1">{s.titulo}</h1>
          <p className="texto-grande">{s.subtitulo}</p>
          <div className="botoes">
            <Link to="/contato" search={{ servico: s.slug }} className="botao" data-evento="cta_diagnostico_click">
              Pedir diagnóstico gratuito
            </Link>
            <a href="#como-funciona" className="botao botao--contorno">
              Ver como funciona
            </a>
          </div>
        </div>
      </header>

      <section className="secao">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">O problema</p>
            <h2 className="titulo-2 revelar">{s.problemaTitulo}</h2>
          </div>
          <div className="texto-grande">
            {s.problema.map((p) => (
              <p key={p} className="revelar">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">O que está incluído</p>
            <h2 className="titulo-2 revelar">O que você recebe</h2>
          </div>
          <div className="entregas">
            {s.entregas.map((e) => (
              <div key={e.titulo} className="entrega revelar">
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--marfim" id="como-funciona">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Como funciona</p>
            <h2 className="titulo-2 revelar">Do diagnóstico à entrega</h2>
          </div>
          <ol className="etapas">
            {s.etapas.map((e) => (
              <li key={e.titulo} className="revelar">
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Para quem</p>
            <h2 className="titulo-2 revelar">Feito para</h2>
          </div>
          <ul className="lista-simples revelar">
            {s.paraQuem.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="secao secao--marfim">
          <div className="container">
            <div className="secao__cabeca">
              <p className="sobretitulo revelar">Na prática</p>
              <h2 className="titulo-2 revelar">Campanhas relacionadas</h2>
            </div>
            <div className="cases-grade">
              {cases.map((c) => (
                <Link key={c.id} to="/portfolio-de-trafego" hash={c.id} className="case-cartao revelar">
                  <span className="case-cartao__meta">
                    {c.segmento} · {c.canal}
                  </span>
                  <h3>{c.titulo}</h3>
                  <p>{c.resumo}</p>
                  <span className="case-cartao__link">Ver a campanha</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="secao">
        <div className="container">
          <Perguntas itens={s.perguntas} />
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <p className="sobretitulo revelar">Outros serviços</p>
          <div style={{ marginTop: 24 }}>
            <ListaServicos excluir={s.slug} />
          </div>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
