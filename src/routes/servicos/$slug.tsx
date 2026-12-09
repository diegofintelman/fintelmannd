import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { SERVICOS, servico } from "@/data/servicos";
import { ofertasDoServico } from "@/data/precos";
import { caseId } from "@/data/cases";
import { faqJsonLd, paginaHead, servicoJsonLd } from "@/lib/seo";
import { rastrear } from "@/lib/rastreamento";
import { Preco } from "@/components/Preco";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";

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
      extras: [servicoJsonLd(s, ofertasDoServico(s.slug)), faqJsonLd(s.perguntas, `/servicos/${s.slug}`)],
    });
  },
  component: PaginaServico,
});

function PaginaServico() {
  const { slug } = Route.useLoaderData();
  const s = servico(slug)!;
  const ofertas = [...ofertasDoServico(s.slug)].sort((a, b) => Number(!!a.destaque) - Number(!!b.destaque));
  const cases = s.cases.map(caseId).filter((c) => c != null);
  const outros = SERVICOS.filter((x) => x.slug !== s.slug);

  useEffect(() => {
    rastrear("service_view", { servico: s.slug });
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
            {ofertas[0] && (
              <a href="#precos" className="botao botao--contorno">
                Ver preços
              </a>
            )}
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

      <section className="secao secao--marfim">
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
            <ul className="lista-simples revelar" style={{ marginTop: 28 }}>
              {s.paraQuem.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          {ofertas.length > 0 && (
            <div id="precos">
              <p className="sobretitulo revelar">Investimento</p>
              <h2 className="titulo-2 revelar">Valores de partida</h2>
              <ul className="lista-simples revelar" style={{ marginTop: 20 }}>
                {ofertas.map((o) => (
                  <li key={o.id}>
                    <strong style={{ display: "block", marginBottom: 6 }}>{o.nome}</strong>
                    <Preco oferta={o} />
                    {o.observacao && <span className="plano__obs" style={{ display: "block", marginTop: 6 }}>{o.observacao}</span>}
                  </li>
                ))}
              </ul>
              <p className="texto revelar" style={{ marginTop: 16, fontSize: "0.92rem" }}>
                A proposta final sai do diagnóstico. <Link to="/precos" className="link-ouro">Ver todos os planos</Link>
              </p>
            </div>
          )}
        </div>
      </section>

      {cases.length > 0 && (
        <section className="secao secao--marfim">
          <div className="container">
            <div className="secao__cabeca">
              <p className="sobretitulo revelar">Na prática</p>
              <h2 className="titulo-2 revelar">Cases relacionados</h2>
            </div>
            <div className="cases-grade">
              {cases.map((c) => (
                <Link key={c.id} to="/cases" hash={c.id} className="case-cartao revelar">
                  <span className="case-cartao__meta">
                    {c.segmento} · {c.canal}
                  </span>
                  <h3>{c.titulo}</h3>
                  <p>{c.resumo}</p>
                  <span className="case-cartao__link">Ler o case</span>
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
          <ul className="servicos-lista" style={{ marginTop: 24 }}>
            {outros.map((o) => (
              <li key={o.slug} className="servico-linha">
                <Link to="/servicos/$slug" params={{ slug: o.slug }}>
                  <span className="servico-linha__n" aria-hidden="true" />
                  <span className="servico-linha__nome">{o.nome}</span>
                  <p className="servico-linha__resumo">{o.resumo}</p>
                  <span className="servico-linha__preco" />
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
