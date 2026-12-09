import { Link, createFileRoute } from "@tanstack/react-router";
import { SERVICOS } from "@/data/servicos";
import { OFERTAS, ofertaDeEntrada, ofertasDoServico } from "@/data/precos";
import { paginaHead, servicoJsonLd } from "@/lib/seo";
import { Preco } from "@/components/Preco";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";

export const Route = createFileRoute("/servicos/")({
  head: () =>
    paginaHead(
      "/servicos",
      "Serviços: sites, tráfego pago, rastreamento, SEO local e IAs | Fintelman",
      "Sites e landing pages, tráfego pago no Meta e no Google, rastreamento de conversões, Perfil da Empresa no Google, GEO para IAs, criativos e white label para agências.",
      {
        trilha: [["Serviços", "/servicos"]],
        extras: SERVICOS.map((s) => servicoJsonLd(s, ofertasDoServico(s.slug))),
      },
    ),
  component: Servicos,
});

function Servicos() {
  const completo = OFERTAS.find((o) => o.id === "sistema-completo")!;
  return (
    <main id="conteudo">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Serviços", "/servicos"]]} />
          <p className="sobretitulo">Serviços</p>
          <h1 className="titulo-1">
            Cada peça da estrutura, <em>feita para jogar junto</em>.
          </h1>
          <p className="texto-grande">
            Contrate o serviço que resolve o seu gargalo de hoje ou o sistema completo, com site, anúncios, Google e
            medição sob o mesmo responsável.
          </p>
        </div>
      </header>

      <section className="secao">
        <div className="container">
          <ul className="servicos-lista">
            {SERVICOS.map((s, i) => {
              const primeira = ofertaDeEntrada(s.slug);
              return (
                <li key={s.slug} className="servico-linha revelar">
                  <Link to="/servicos/$slug" params={{ slug: s.slug }}>
                    <span className="servico-linha__n">0{i + 1}</span>
                    <span className="servico-linha__nome">{s.nome}</span>
                    <p className="servico-linha__resumo">{s.resumo}</p>
                    <span className="servico-linha__preco">{primeira && <Preco oferta={primeira} />}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="sistema-completo">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Sistema completo</p>
            <h2 className="titulo-1 revelar">Tudo integrado, com um responsável só.</h2>
          </div>
          <div>
            <p className="texto-grande revelar">{completo.resumo}</p>
            <ul className="lista-simples revelar" style={{ marginTop: 24 }}>
              {completo.inclui.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="revelar" style={{ marginTop: 24 }}>
              <Preco oferta={completo} grande />
            </p>
            <div className="botoes revelar">
              <Link to="/precos" className="botao botao--contorno">
                Comparar planos
              </Link>
              <Link to="/contato" className="botao" data-evento="cta_diagnostico_click">
                Pedir diagnóstico gratuito
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
