import { Link, createFileRoute } from "@tanstack/react-router";
import { SERVICOS } from "@/data/servicos";
import { paginaHead, servicoJsonLd } from "@/lib/seo";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { ListaServicos } from "@/components/ListaServicos";

export const Route = createFileRoute("/servicos/")({
  head: () =>
    paginaHead(
      "/servicos",
      "Serviços: sites, tráfego pago, rastreamento, Google e IAs | Fintelman",
      "Sites e landing pages, tráfego pago no Meta e no Google, rastreamento de conversões, Perfil da Empresa no Google, presença nas IAs, criativos e sites white label para agências.",
      {
        trilha: [["Serviços", "/servicos"]],
        extras: SERVICOS.map((s) => servicoJsonLd(s)),
      },
    ),
  component: Servicos,
});

const SISTEMA = [
  "Site ou landing page com uma página por serviço",
  "Anúncios no Meta e no Google",
  "Perfil da Empresa no Google e presença nas IAs",
  "Medição de cada contato, com a origem registrada",
  "Relatório mensal com o que funcionou e o que não funcionou",
] as const;

function Servicos() {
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
          <ListaServicos />
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="sistema-completo">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Sistema completo</p>
            <h2 className="titulo-1 revelar">Tudo integrado, com um responsável só.</h2>
          </div>
          <div>
            <p className="texto-grande revelar">
              Para quem quer a estrutura inteira funcionando junto e prefere tratar com uma pessoa só. O escopo sai do
              diagnóstico, de acordo com o momento da sua empresa.
            </p>
            <ul className="lista-simples revelar" style={{ marginTop: 24 }}>
              {SISTEMA.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <div className="botoes revelar">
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
