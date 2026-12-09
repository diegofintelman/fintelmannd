import { Link, createFileRoute } from "@tanstack/react-router";
import { FRENTES, PROBLEMAS, SINAIS } from "@/data/conteudo";
import { paginaHead } from "@/lib/seo";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { FaixaRaioX } from "@/components/FaixaRaioX";

const CAMINHO = "/problema-que-resolvemos";
const TRILHA = [["Problema que resolvemos", CAMINHO]] as const;
const COORDENADAS = ["a8", "b8", "a7", "b7"];

export const Route = createFileRoute("/problema-que-resolvemos")({
  head: () =>
    paginaHead(
      CAMINHO,
      "O problema que resolvemos: investimento digital que não vira cliente | Fintelman",
      "Site que o Google não encontra, anúncio que leva para página que não convence e contato sem origem. A Fintelman junta site, anúncios, Google e medição em um sistema só.",
      { trilha: TRILHA },
    ),
  component: Problema,
});

function Problema() {
  return (
    <main id="conteudo" data-origem="problema-que-resolvemos">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={TRILHA} />
          <p className="sobretitulo">Problema que resolvemos</p>
          <h1 className="titulo-1">
            A empresa investe no digital, <em>e o cliente não chega</em>.
          </h1>
          <p className="texto-grande">
            Site, anúncio, perfil no Google e redes sociais já existem. O que falta é uma peça conversar com a outra e
            alguém responder pelo caminho inteiro do cliente.
          </p>
          <figure className="imagem-editorial imagem-faixa">
            <img
              src="/img/xadrez-claro-1600.webp"
              srcSet="/img/xadrez-claro-900.webp 900w, /img/xadrez-claro-1600.webp 1600w"
              sizes="(min-width: 1248px) 1200px, 100vw"
              alt="Peças de xadrez douradas alinhadas no tabuleiro, com a rainha à frente"
              width={1600}
              height={980}
              fetchPriority="high"
            />
          </figure>
        </div>
      </header>

      <section className="secao">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Onde a venda se perde</p>
            <h2 className="titulo-2 revelar">Três vazamentos que vemos em quase todo diagnóstico</h2>
          </div>
          <ol className="lista-numerada">
            {PROBLEMAS.map((p, i) => (
              <li key={p.titulo} className="revelar">
                <span className="lista-numerada__n">0{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao secao--marfim">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">A raiz</p>
            <h2 className="titulo-2 revelar">Cada fornecedor cuida de uma parte</h2>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              Muita empresa contrata um fornecedor para o site, outro para os anúncios e outro para as redes. Cada um
              entrega a sua parte, e ninguém responde pelo caminho inteiro do cliente: do primeiro contato com a marca
              até a mensagem no WhatsApp.
            </p>
            <p className="revelar">
              O anúncio leva para uma página que não foi feita para ele. O site não mede o clique no botão de contato.
              O perfil no Google fica parado. Quando o resultado não aparece, ninguém sabe dizer onde o cliente se
              perdeu.
            </p>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Sinais</p>
            <h2 className="titulo-2 revelar">Isso acontece na sua empresa?</h2>
            <p className="texto-grande revelar" style={{ marginTop: 20 }}>
              Se você se reconheceu em dois ou mais, o gargalo provavelmente não é falta de anúncio.
            </p>
          </div>
          <ul className="lista-simples revelar">
            {SINAIS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="container">
          <FaixaRaioX titulo="Quer um primeiro sinal agora?" texto="O Raio-X mostra em segundos se o Google e as IAs conseguem ler o seu site e se quem chega encontra um caminho para falar com você." />
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="como-resolvemos">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Como resolvemos</p>
            <h2 className="titulo-1 revelar">
              Quatro frentes, <em>um responsável</em>.
            </h2>
            <p className="texto-grande revelar">
              Como numa partida de xadrez, cada peça só rende quando joga junto com as outras. Montamos as quatro
              frentes para a sua empresa ser encontrada, escolhida, procurada e medida.
            </p>
          </div>
          <div className="tabuleiro">
            {FRENTES.map((f, i) => (
              <Link key={f.nome} to="/servicos/$slug" params={{ slug: f.servico }} className="casa">
                <span className="casa__coordenada" aria-hidden="true" translate="no">
                  {COORDENADAS[i]}
                </span>
                <span className="casa__nome">{f.nome}</span>
                <span className="casa__area">{f.area}</span>
                <p>{f.texto}</p>
                <span className="casa__link">Ver como fazemos</span>
              </Link>
            ))}
          </div>
          <blockquote className="citacao revelar">
            <p>
              “Eu não entrego apenas anúncios. Eu ajudo a construir a estrutura que transforma atenção em
              oportunidade de negócio.”
            </p>
            <footer>Diego Fintelman, fundador</footer>
          </blockquote>
          <div className="botoes">
            <Link to="/servicos" className="botao botao--contorno">
              Ver os serviços
            </Link>
          </div>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
