import { Link, createFileRoute } from "@tanstack/react-router";
import { EMPRESA, whatsappUrl } from "@/data/empresa";
import { PERGUNTAS_INTERNACIONAL } from "@/data/conteudo";
import { faqJsonLd, paginaHead } from "@/lib/seo";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { Relogios } from "@/components/Relogios";
import { IconeWhatsApp } from "@/components/BotaoWhatsApp";

const PUBLICOS = [
  {
    codigo: "US",
    titulo: "Brasileiros nos Estados Unidos",
    texto:
      "Corretores, clínicas, escritórios e prestadores de serviço que atendem a comunidade brasileira ou o público americano e querem site, anúncios e Google funcionando em inglês, em português ou nos dois.",
  },
  {
    codigo: "PT",
    titulo: "Portugal e Europa",
    texto:
      "Empresas em Portugal e negócios de brasileiros no resto da Europa, com consentimento de cookies e medição montados dentro do que o GDPR pede.",
  },
  {
    codigo: "BR",
    titulo: "Estrangeiros que vendem ao Brasil",
    texto:
      "Empresas de fora que querem falar com o público brasileiro, com página, anúncio e atendimento pensados para quem compra aqui.",
  },
] as const;

const COMO = [
  {
    titulo: "Reunião no seu idioma",
    texto:
      "As conversas acontecem pelo Google Meet. Para quem não fala português, ligamos a tradução simultânea de voz: você fala no seu idioma e ouve a tradução em tempo real.",
  },
  {
    titulo: "Campanhas no seu mercado",
    texto:
      "Anúncios no Meta e no Google segmentados para a sua cidade, em português para a comunidade brasileira ou no idioma local, cada um com a página certa.",
  },
  {
    titulo: "Site pronto para o Google de lá",
    texto:
      "Páginas no idioma do seu público, com dados estruturados, Perfil da Empresa no Google e preparo para as respostas das IAs.",
  },
  {
    titulo: "Tudo no nome da sua empresa",
    texto:
      "Domínio, site, contas de anúncio, pixel e perfil no Google ficam com a sua empresa, no país em que ela estiver.",
  },
  {
    titulo: "Relatório que dá para decidir",
    texto:
      "Todo mês: o que foi feito, o que funcionou, o que não funcionou e o próximo passo, em linguagem de negócio.",
  },
] as const;

export const Route = createFileRoute("/internacional")({
  head: () =>
    paginaHead(
      "/internacional",
      "Marketing digital para empresas brasileiras nos EUA e na Europa | Fintelman",
      "Site, tráfego pago, Google e IAs para negócios de brasileiros nos Estados Unidos, em Portugal e na Europa. Reuniões no Google Meet com tradução simultânea de voz.",
      { trilha: [["Internacional", "/internacional"]], extras: [faqJsonLd(PERGUNTAS_INTERNACIONAL, "/internacional")] },
    ),
  component: Internacional,
});

function Internacional() {
  return (
    <main id="conteudo" data-origem="internacional">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Internacional", "/internacional"]]} />
          <p className="sobretitulo">Estados Unidos · Portugal · Europa</p>
          <h1 className="titulo-1">
            Estrutura digital brasileira, <em>onde a sua empresa estiver</em>.
          </h1>
          <p className="texto-grande">
            Montamos site, anúncios, Google e medição para negócios de brasileiros fora do país e para empresas
            estrangeiras que querem vender no Brasil. Com reunião no seu idioma, pelo Google Meet.
          </p>
          <div className="botoes">
            <Link to="/contato" className="botao" data-evento="cta_diagnostico_click">
              Agendar conversa pelo Meet
            </Link>
            <Link to="/servicos" className="botao botao--contorno">
              Conhecer os serviços
            </Link>
          </div>
        </div>
      </header>

      <section className="secao">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Para quem</p>
            <h2 className="titulo-2 revelar">Três tipos de empresa que atendemos fora do Brasil</h2>
          </div>
          <div className="paises">
            {PUBLICOS.map((p) => (
              <div key={p.codigo} className="pais revelar">
                <span className="pais__codigo" translate="no" aria-hidden="true">
                  {p.codigo}
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <div className="secao__cabeca">
            <p className="sobretitulo revelar">Como funciona</p>
            <h2 className="titulo-2 revelar">A distância não muda o método</h2>
          </div>
          <div className="entregas">
            {COMO.map((c) => (
              <div key={c.titulo} className="entrega revelar">
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container duas-colunas">
          <div>
            <p className="sobretitulo revelar">Fuso horário</p>
            <h2 className="titulo-2 revelar">Horas de diferença, não dias</h2>
            <p className="texto-grande revelar" style={{ marginTop: 20 }}>
              Do Brasil para a costa leste dos Estados Unidos são uma ou duas horas. Para Portugal, três ou quatro.
              Dá para marcar reunião no horário comercial dos dois lados.
            </p>
          </div>
          <div className="revelar">
            <p className="texto" style={{ margin: 0 }}>
              Agora em cada lugar:
            </p>
            <Relogios />
          </div>
        </div>
      </section>

      <section className="secao secao--marfim">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">No portfólio</p>
            <h2 className="titulo-2 revelar">Um exemplo da Flórida</h2>
            <figure className="imagem-editorial imagem-historia revelar">
              <img
                src="/previews/kellybelem-com.webp"
                alt="Página inicial do site da corretora Kelly Belém, na Flórida"
                width={960}
                height={540}
                loading="lazy"
                style={{ aspectRatio: "16 / 10", objectPosition: "top" }}
              />
              <figcaption>Site da corretora Kelly Belém, na Flórida.</figcaption>
            </figure>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              Cuidamos do site, das campanhas e dos relatórios da corretora <span translate="no">Kelly Belém</span>,
              que atende compradores de imóveis na Flórida, com conteúdo em inglês para o público americano.
            </p>
            <div className="botoes revelar">
              <a className="botao botao--contorno" href="https://kellybelem.com" target="_blank" rel="noopener">
                Ver o site
              </a>
              <Link to="/portfolio-de-sites" className="botao botao--contorno">
                Ver o portfólio completo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="secao" lang="en">
        <div className="container duas-colunas duas-colunas--estreita">
          <div>
            <p className="sobretitulo revelar">In English</p>
            <h2 className="titulo-2 revelar">A short note for English speakers</h2>
          </div>
          <div className="texto-grande">
            <p className="revelar">
              <span translate="no">Fintelman Negócios Digitais</span> is a digital growth studio from Brazil. We build
              websites and landing pages, run Meta and Google Ads, set up Google Business Profiles, prepare sites to be
              cited by AI assistants and install conversion tracking. We work with Brazilian-owned businesses in the
              United States and Europe, Portuguese companies, and foreign companies selling to Brazil.
            </p>
            <p className="revelar">
              Meetings run on Google Meet with real-time speech translation. Your browser can translate the rest of
              this site.
            </p>
            <div className="botoes revelar">
              <a
                className="botao botao--whatsapp"
                href={whatsappUrl("Hi Diego, I found Fintelman's website and I'd like to talk about my business.")}
                target="_blank"
                rel="noopener"
              >
                <IconeWhatsApp /> Message us on WhatsApp
              </a>
              <a className="botao botao--contorno" href={`mailto:${EMPRESA.email}`}>
                Email us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <Perguntas itens={PERGUNTAS_INTERNACIONAL} />
        </div>
      </section>

      <ChamadaFinal />
    </main>
  );
}
