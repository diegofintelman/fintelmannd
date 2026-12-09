import { Link, createFileRoute } from "@tanstack/react-router";
import { EMPRESA, EQUIPE } from "@/data/empresa";
import { PRINCIPIOS } from "@/data/conteudo";
import { sites } from "@/data/portfolio";
import { paginaHead, pessoasJsonLd } from "@/lib/seo";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { CapaSobre } from "@/components/CapaSobre";
import { CartaCompromisso } from "@/components/CartaCompromisso";

export const Route = createFileRoute("/quem-somos")({
  head: () =>
    paginaHead(
      "/quem-somos",
      "Quem somos: Diego e Gabriela Fintelman | Fintelman Negócios Digitais",
      "A Fintelman Negócios Digitais é a empresa de Diego e Gabriela Fintelman, em Tatuí (SP). Estratégia e execução nas mesmas mãos, para empresas no Brasil e negócios de brasileiros no exterior.",
      {
        trilha: [["Quem somos", "/quem-somos"]],
        extras: [
          {
            "@type": "AboutPage",
            "@id": "https://www.fintelmannd.com.br/quem-somos#pagina",
            about: { "@id": "https://www.fintelmannd.com.br/#organizacao" },
          },
          ...pessoasJsonLd(),
        ],
      },
    ),
  component: QuemSomos,
});

function QuemSomos() {
  const ano = EMPRESA.fundacao.slice(0, 4);
  return (
    <main id="conteudo" data-origem="quem-somos">
      <CapaSobre>
        <Trilha itens={[["Quem somos", "/quem-somos"]]} />
        <p className="sobretitulo">Quem somos</p>
        <h1 className="titulo-1">
          Uma empresa pequena de propósito, <em>com o jogo inteiro na cabeça</em>.
        </h1>
        <p className="texto-grande">
          A Fintelman é Diego e Gabriela Fintelman, sócios. Sem equipe de atendimento no meio: quem planeja é quem
          executa, e quem executa é quem responde pelo resultado.
        </p>
      </CapaSobre>

      <section className="secao">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">Nossa história</p>
            <h2 className="titulo-2 revelar">Por que “estrutura”</h2>
            <figure className="imagem-editorial imagem-historia revelar">
              <img
                src="/img/diego-novo-mercado-640.webp"
                srcSet="/img/diego-novo-mercado-640.webp 640w, /img/diego-novo-mercado-1000.webp 1000w"
                sizes="(min-width: 900px) 420px, 100vw"
                alt="Diego Fintelman sentado em uma poltrona na sede do O Novo Mercado"
                width={640}
                height={800}
                loading="lazy"
              />
              <figcaption>Diego Fintelman no O Novo Mercado.</figcaption>
            </figure>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              A Fintelman existe para cuidar do caminho inteiro do cliente, do primeiro contato com a marca até a
              mensagem no WhatsApp. Pensamos o digital como um tabuleiro de xadrez: cada peça
              tem uma função, e o resultado vem de como elas jogam juntas. Site, anúncio, Google, IAs e medição são
              peças do mesmo jogo.
            </p>
            <p className="revelar">
              A empresa foi aberta em <span translate="no">{ano}</span>, em <span translate="no">{EMPRESA.cidade}</span>,
              no interior de São Paulo. Desde então foram {sites.length} sites publicados e clientes no Brasil e nos
              Estados Unidos, com atendimento todo remoto.
            </p>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Quem faz</p>
            <h2 className="titulo-2 revelar">Os sócios</h2>
          </div>
          <div className="equipe">
            {EQUIPE.map((p) => (
              <figure key={p.id} id={p.id} className="pessoa revelar">
                <img src={p.foto} alt={`${p.nome}, ${p.cargo}`} width={720} height={900} loading="lazy" />
                <figcaption>
                  <h3 translate="no">{p.nome}</h3>
                  <p className="pessoa__cargo">{p.cargo}</p>
                </figcaption>
                <p>{p.bio}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--marfim">
        <div className="container">
          <div className="regras-cabeca">
            <div className="secao__cabeca">
              <p className="sobretitulo revelar">Como trabalhamos</p>
              <h2 className="titulo-2 revelar">Quatro regras que não negociamos</h2>
              <p className="texto-grande revelar">Elas valem antes do contrato, durante o projeto e depois da entrega.</p>
            </div>
            <CartaCompromisso regras={PRINCIPIOS} />
          </div>
          <div className="principios">
            {PRINCIPIOS.map((p) => (
              <div key={p.titulo} className="principio revelar">
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">Onde atendemos</p>
            <h2 className="titulo-2 revelar">Remoto, do Brasil para onde a empresa estiver</h2>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              Atendemos empresas de todo o Brasil, negócios de brasileiros nos Estados Unidos e na Europa e empresas
              de Portugal.
            </p>
            <p className="revelar">
              As reuniões acontecem pelo Google Meet. Para quem não fala português, com tradução simultânea de voz.
            </p>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Dados da empresa</p>
            <h2 className="titulo-2 revelar">Para conferir</h2>
          </div>
          <ul className="lista-simples revelar">
            <li>
              Empresa: <span translate="no">{EMPRESA.nome}</span>
            </li>
            <li>
              CNPJ: <span translate="no">{EMPRESA.cnpj}</span>
            </li>
            <li>
              Sede: {EMPRESA.cidade}, {EMPRESA.estado}, Brasil. Atendimento remoto.
            </li>
            <li>
              Avaliações:{" "}
              <a href={EMPRESA.google.url} target="_blank" rel="noopener" className="link-ouro">
                nota <span translate="no">{EMPRESA.google.nota}</span> em {EMPRESA.google.avaliacoes} avaliações no
                Google
              </a>
            </li>
            <li>
              Trabalho publicado:{" "}
              <Link to="/portfolio-de-sites" className="link-ouro">
                portfólio de sites
              </Link>{" "}
              e{" "}
              <Link to="/portfolio-de-trafego" className="link-ouro">
                portfólio de tráfego
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
