import { Link, createFileRoute } from "@tanstack/react-router";
import { EMPRESA, EQUIPE, whatsappUrl } from "@/data/empresa";
import { SERVICOS } from "@/data/servicos";
import { ofertaDeEntrada } from "@/data/precos";
import { CASES, DEPOIMENTOS } from "@/data/cases";
import { FRENTES, PERGUNTAS_HOME, PROBLEMAS } from "@/data/conteudo";
import { sites } from "@/data/portfolio";
import { faqJsonLd, paginaHead, pessoasJsonLd } from "@/lib/seo";
import { Preco } from "@/components/Preco";
import { Perguntas } from "@/components/Perguntas";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { RaioXMini } from "@/components/RaioXMini";
import { IconeWhatsApp } from "@/components/BotaoWhatsApp";
import { Abertura } from "@/components/Abertura";
import { PilhaDeSites } from "@/components/PilhaDeSites";

export const Route = createFileRoute("/")({
  head: () =>
    paginaHead(
      "/",
      "Fintelman Negócios Digitais | Sites, tráfego pago, Google e IAs para empresas",
      "Estrutura digital para empresas no Brasil, nos EUA e na Europa: site, anúncios no Meta e no Google, Perfil da Empresa no Google, presença nas IAs e medição.",
      { extras: [faqJsonLd(PERGUNTAS_HOME, "/"), ...pessoasJsonLd()] },
    ),
  component: Inicio,
});

const COORDENADAS = ["a8", "b8", "a7", "b7"];

function Inicio() {
  return (
    <main id="conteudo">
      <Abertura />

      <section className="secao" data-origem="problema">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Onde a venda se perde</p>
              <h2 className="titulo-1 revelar">
                O problema raramente é <em>falta de anúncio</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Muita empresa já investiu em tráfego, em site ou em conteúdo. O que costuma faltar é uma peça
              conversar com a outra.
            </p>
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

      <section className="secao secao--grafite" data-origem="sistema">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">O sistema</p>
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
        </div>
      </section>

      <section className="secao" data-origem="servicos">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Serviços</p>
              <h2 className="titulo-1 revelar">Contrate uma peça ou o tabuleiro inteiro.</h2>
            </div>
            <p className="texto-grande revelar">
              Cada serviço funciona sozinho. Juntos, custam menos e rendem mais, porque a mesma pessoa cuida da
              estratégia de ponta a ponta.
            </p>
          </div>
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
          <div className="botoes">
            <Link to="/precos" className="botao botao--contorno">
              Ver todos os preços
            </Link>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="raio-x">
        <div className="container raio-bloco">
          <div>
            <p className="sobretitulo revelar">Raio-X gratuito</p>
            <h2 className="titulo-1 revelar">
              O seu site passa no teste do <em>Google e das IAs</em>?
            </h2>
            <p className="texto-grande revelar">
              Cole o endereço e veja em segundos o que o Google, o ChatGPT e o seu cliente encontram quando chegam
              nele. Sem cadastro.
            </p>
            <div className="revelar" style={{ marginTop: 32 }}>
              <RaioXMini />
            </div>
          </div>
          <div className="raio-visual revelar" aria-hidden="true">
            {[
              ["Conteúdo visível sem JavaScript", "ok"],
              ["Título principal (H1)", "falha"],
              ["Dados estruturados", "ok"],
              ["Robôs das IAs", "alerta"],
              ["Página inexistente responde 404", "falha"],
              ["Caminho de contato", "ok"],
            ].map(([t, s]) => (
              <div key={t} className="raio-visual__linha">
                <span>{t}</span>
                <span className={`status status--${s}`}>{s === "ok" ? "OK" : s === "alerta" ? "Atenção" : "Falha"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao" data-origem="sites">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Sites no ar</p>
              <h2 className="titulo-1 revelar">
                Feito para ser <em>escolhido</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Clínicas, consultórios, imobiliárias e prestadores de serviço. Cada site com uma página por serviço,
              prova real e um caminho curto até o contato.
            </p>
          </div>
          <PilhaDeSites itens={sites.slice(0, 5)} />
          <div className="botoes">
            <Link to="/portfolio" className="botao botao--contorno">
              Ver os {sites.length} sites
            </Link>
          </div>
        </div>
      </section>

      <section className="secao secao--marfim" data-origem="prova">
        <div className="container">
          <div className="secao__cabeca secao__cabeca--lado">
            <div>
              <p className="sobretitulo revelar">Trabalho real</p>
              <h2 className="titulo-1 revelar">
                Número aqui só com <em>print</em>.
              </h2>
            </div>
            <p className="texto-grande revelar">
              Os cases mostram o que funcionou, o que não funcionou e o que aprendemos, com a tela do gerenciador
              de anúncios. Clientes anonimizados.
            </p>
          </div>
          <div className="cases-grade">
            {CASES.map((c) => (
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

          <div className="depoimentos">
            {DEPOIMENTOS.map((d) => (
              <figure key={d.nome} className="depoimento revelar">
                <blockquote>“{d.texto}”</blockquote>
                <figcaption>
                  <strong>{d.nome}</strong>
                  <a href={EMPRESA.google.url} target="_blank" rel="noopener">
                    {d.detalhe}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="texto revelar" style={{ marginTop: 40 }}>
            <a className="nota-google" href={EMPRESA.google.url} target="_blank" rel="noopener">
              <strong translate="no">{EMPRESA.google.nota}</strong>
              <span>
                nota no Google em {EMPRESA.google.avaliacoes} avaliações. Leia todas no Perfil da Empresa.
              </span>
            </a>
          </p>
        </div>
      </section>

      <section className="secao" data-origem="internacional">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">Atendimento internacional</p>
            <h2 className="titulo-1 revelar">
              Do Brasil para onde a sua empresa <em>estiver</em>.
            </h2>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              Atendemos negócios de brasileiros nos Estados Unidos e na Europa, empresas de Portugal e empresas
              estrangeiras que querem falar com o público brasileiro.
            </p>
            <p className="revelar">
              As reuniões acontecem pelo Google Meet, com tradução simultânea de voz para quem não fala português.
              Este site também funciona com a tradução automática do seu navegador.
            </p>
            <div className="botoes revelar">
              <Link to="/internacional" className="botao botao--contorno">
                Como funciona fora do Brasil
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite" data-origem="equipe">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Quem faz</p>
            <h2 className="titulo-1 revelar">Você fala com quem executa.</h2>
            <p className="texto-grande revelar">
              Sem gerente de contas no meio. A Fintelman é Diego e Gabriela Fintelman, sócios, com a estratégia e a
              execução nas mesmas mãos.
            </p>
          </div>
          <div className="equipe">
            {EQUIPE.map((p) => (
              <figure key={p.id} className="pessoa revelar">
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

      <section className="secao" data-origem="perguntas">
        <div className="container">
          <Perguntas itens={PERGUNTAS_HOME} />
          <div className="botoes">
            <a className="botao botao--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener">
              <IconeWhatsApp /> Tirar dúvida no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
