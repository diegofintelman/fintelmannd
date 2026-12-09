import { Link, createFileRoute } from "@tanstack/react-router";
import { OFERTAS } from "@/data/precos";
import { SERVICOS } from "@/data/servicos";
import { paginaHead, ofertaJsonLd } from "@/lib/seo";
import { useMoeda } from "@/lib/moeda";
import { Preco } from "@/components/Preco";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";

const PERGUNTAS_PRECO = [
  {
    p: "Por que os preços aparecem como “a partir de”?",
    r: "Porque o escopo muda o trabalho. Um site de cinco páginas e um de vinte não custam o mesmo. O valor final sai do diagnóstico, por escrito, antes de qualquer pagamento.",
  },
  {
    p: "A verba de anúncios está incluída?",
    r: "Não. A verba é paga direto ao Meta e ao Google, no cartão da sua empresa. O valor da Fintelman é a gestão, a estratégia e a medição.",
  },
  {
    p: "Existe fidelidade?",
    r: "O sistema completo tem período mínimo de três meses, que é o tempo para a estrutura ficar pronta e os dados começarem a dizer alguma coisa. Prazos e condições dos demais serviços vão escritos na proposta.",
  },
] as const;

// Só aparece para quem acessa de fora do Brasil (quem está no Brasil não vê menção a outra moeda).
const PERGUNTA_EXTERIOR = {
  p: "Como funciona o pagamento para empresas fora do Brasil?",
  r: "A proposta sai na moeda mostrada nesta página, e a forma de pagamento é combinada na contratação.",
} as const;

export const Route = createFileRoute("/precos")({
  head: () =>
    paginaHead(
      "/precos",
      "Preços: sites, tráfego pago, Google e IAs | Fintelman Negócios Digitais",
      "Valores de partida para sites, landing pages, tráfego pago, rastreamento, Google e IAs, com proposta final por escrito depois do diagnóstico gratuito.",
      {
        trilha: [["Preços", "/precos"]],
        extras: [
          {
            "@type": "OfferCatalog",
            "@id": "https://www.fintelmannd.com.br/precos#catalogo",
            name: "Fintelman Negócios Digitais: preços",
            itemListElement: OFERTAS.flatMap((o) => ofertaJsonLd(o)),
          },
        ],
      },
    ),
  component: Precos,
});

function Precos() {
  const { moeda } = useMoeda();
  const mensais = OFERTAS.filter((o) => o.unidade === "mes");
  const projetos = OFERTAS.filter((o) => o.unidade !== "mes");
  const nomeServico = (slug: string) => SERVICOS.find((s) => s.slug === slug)?.nome ?? "";
  return (
    <main id="conteudo">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Preços", "/precos"]]} />
          <p className="sobretitulo">Preços</p>
          <h1 className="titulo-1">
            Valores de partida, <em>às claras</em>.
          </h1>
          <p className="texto-grande">
            Estes são os valores de partida. A proposta final sai do diagnóstico gratuito, por escrito, com escopo e
            prazo, antes de qualquer pagamento.
          </p>
        </div>
      </header>

      <section className="secao" data-origem="precos-mensais">
        <div className="container">
          <h2 className="titulo-2 revelar" style={{ marginBottom: 32 }}>
            Serviços mensais
          </h2>
          <div className="planos">
            {mensais.map((o) => (
              <article key={o.id} id={o.id} className={o.destaque ? "plano plano--destaque" : "plano"}>
                {o.destaque && <span className="plano__selo">Mais completo</span>}
                <h3>{o.nome}</h3>
                <p className="plano__resumo">{o.resumo}</p>
                <Preco oferta={o} grande />
                <ul>
                  {o.inclui.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                {o.observacao && <p className="plano__obs">{o.observacao}</p>}
                <Link
                  to="/contato"
                  search={{ servico: o.servico }}
                  className={o.destaque ? "botao" : "botao botao--contorno"}
                  data-evento="cta_diagnostico_click"
                  data-origem={`preco-${o.id}`}
                >
                  Quero este
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="precos-projetos">
        <div className="container">
          <h2 className="titulo-2 revelar" style={{ marginBottom: 32 }}>
            Projetos
          </h2>
          <div className="planos">
            {projetos.map((o) => (
              <article key={o.id} id={o.id} className="plano">
                <span className="plano__selo">{nomeServico(o.servico)}</span>
                <h3>{o.nome}</h3>
                <p className="plano__resumo">{o.resumo}</p>
                <Preco oferta={o} grande />
                <ul>
                  {o.inclui.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                {o.observacao && <p className="plano__obs">{o.observacao}</p>}
                <Link
                  to="/contato"
                  search={{ servico: o.servico }}
                  className="botao botao--contorno"
                  data-evento="cta_diagnostico_click"
                  data-origem={`preco-${o.id}`}
                >
                  Pedir proposta
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <Perguntas
            itens={moeda === "BRL" ? PERGUNTAS_PRECO : [...PERGUNTAS_PRECO, PERGUNTA_EXTERIOR]}
            titulo="Dúvidas sobre preço"
          />
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
