import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { Grupo, ResultadoRaioX } from "@/lib/raio-x";
import { whatsappUrl } from "@/data/empresa";
import { faqJsonLd, paginaHead } from "@/lib/seo";
import { rastrear } from "@/lib/rastreamento";
import { Perguntas } from "@/components/Perguntas";
import { Trilha } from "@/components/Trilha";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { IconeWhatsApp } from "@/components/BotaoWhatsApp";

const PERGUNTAS_RAIO = [
  {
    p: "O que o Raio-X analisa?",
    r: "A página inicial do endereço informado, do jeito que o Google e os robôs das IAs a recebem: o HTML entregue pelo servidor, sem rodar JavaScript. Também lê o robots.txt, o sitemap e o llms.txt, e testa se uma página inexistente responde com erro 404.",
  },
  {
    p: "A nota é a posição do site no Google?",
    r: "Não. A nota mede a base técnica que o Google e as IAs precisam para entender o site. Posição depende também de conteúdo, concorrência, links e reputação.",
  },
  {
    p: "Vocês guardam o endereço analisado?",
    r: "Não gravamos o endereço nem o resultado em banco de dados. O resultado fica em cache por 15 minutos para não repetir a mesma análise.",
  },
  {
    p: "O meu site tirou nota baixa. E agora?",
    r: "Cada item reprovado vem com a explicação do que falta. Se quiser ajuda para corrigir, mande o resultado pelo WhatsApp e respondemos com as prioridades.",
  },
] as const;

const GRUPOS: { grupo: Grupo; titulo: string; texto: string }[] = [
  { grupo: "Google", titulo: "Google", texto: "O que o buscador precisa para entender e indexar a página." },
  { grupo: "IAs", titulo: "IAs", texto: "O que ChatGPT, Perplexity, Gemini e Claude encontram quando leem o site." },
  { grupo: "Conversão", titulo: "Conversão", texto: "Se quem chega tem um caminho claro até o contato." },
  { grupo: "Técnico", titulo: "Técnico", texto: "Segurança, celular, velocidade de resposta e imagens." },
];

const ROTULO = { ok: "OK", alerta: "Atenção", falha: "Falha" } as const;

type Estado =
  | { tipo: "vazio" }
  | { tipo: "carregando"; url: string }
  | { tipo: "erro"; mensagem: string }
  | { tipo: "pronto"; resultado: ResultadoRaioX };

export const Route = createFileRoute("/raio-x")({
  validateSearch: (s: Record<string, unknown>): { url?: string } =>
    typeof s["url"] === "string" && s["url"] ? { url: s["url"] } : {},
  head: () =>
    paginaHead(
      "/raio-x",
      "Raio-X gratuito: o seu site está pronto para o Google e as IAs? | Fintelman",
      "Cole o endereço e veja em segundos se o Google, o ChatGPT e outras IAs conseguem ler o seu site: título, conteúdo sem JavaScript, dados estruturados, robôs, sitemap e contato.",
      {
        trilha: [["Raio-X", "/raio-x"]],
        extras: [
          {
            "@type": "WebApplication",
            name: "Raio-X de site da Fintelman",
            url: "https://www.fintelmannd.com.br/raio-x",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "pt-BR",
            description:
              "Free tool that checks whether a website is readable by Google and AI assistants (server-rendered content, title, structured data, robots.txt rules for AI crawlers, sitemap, llms.txt, contact path).",
            offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" },
            provider: { "@id": "https://www.fintelmannd.com.br/#organizacao" },
          },
          faqJsonLd(PERGUNTAS_RAIO, "/raio-x"),
        ],
      },
    ),
  component: RaioX,
});

function Anel({ nota }: { nota: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const [desenhado, setDesenhado] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDesenhado(nota));
    return () => cancelAnimationFrame(id);
  }, [nota]);
  return (
    <div className="anel" role="img" aria-label={`Nota ${nota} de 100`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="anel__fundo" cx="60" cy="60" r={r} fill="none" strokeWidth="6" />
        <circle
          className="anel__valor"
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="6"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - desenhado / 100)}
        />
      </svg>
      <span className="anel__numero" translate="no">
        {nota}
        <small>de 100</small>
      </span>
    </div>
  );
}

function RaioX() {
  const { url: urlBusca } = Route.useSearch();
  const navegar = useNavigate({ from: "/raio-x" });
  const [campo, setCampo] = useState(urlBusca ?? "");
  const [estado, setEstado] = useState<Estado>({ tipo: "vazio" });
  const [tentativa, setTentativa] = useState(0);
  const resultadoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!urlBusca) return;
    setCampo(urlBusca);
    const controle = new AbortController();
    setEstado({ tipo: "carregando", url: urlBusca });
    fetch(`/api/raio-x?url=${encodeURIComponent(urlBusca)}`, { signal: controle.signal })
      .then(async (r) => {
        const dados = (await r.json()) as ResultadoRaioX & { erro?: string };
        if (!r.ok || dados.erro) throw new Error(dados.erro ?? "Não foi possível analisar o site agora.");
        setEstado({ tipo: "pronto", resultado: dados });
        rastrear("raio_x_analise", { nota: dados.nota, dominio: new URL(dados.urlFinal).hostname });
        requestAnimationFrame(() => resultadoRef.current?.focus());
      })
      .catch((e: Error) => {
        if (e.name === "AbortError") return;
        setEstado({ tipo: "erro", mensagem: e.message });
      });
    return () => controle.abort();
  }, [urlBusca, tentativa]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const v = campo.trim();
    if (!v) return;
    if (v === urlBusca) setTentativa((t) => t + 1);
    else void navegar({ search: { url: v } });
  };

  const r = estado.tipo === "pronto" ? estado.resultado : null;
  const falhas = r ? r.verificacoes.filter((v) => v.status !== "ok").length : 0;
  const mensagemZap = r
    ? `Olá, Diego. Fiz o Raio-X do site ${r.urlFinal} e deu nota ${r.nota}. Quero ajuda para corrigir os ${falhas} pontos que apareceram.`
    : undefined;

  return (
    <main id="conteudo" data-origem="raio-x">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Raio-X", "/raio-x"]]} />
          <p className="sobretitulo">Ferramenta gratuita</p>
          <h1 className="titulo-1">
            O Raio-X que mostra o seu site <em>como o Google e as IAs veem</em>.
          </h1>
          <p className="texto-grande">
            Dezoito verificações em poucos segundos: conteúdo, título, dados estruturados, regras para os robôs das
            IAs, sitemap, contato e segurança. Sem cadastro.
          </p>
          <form className="raio-mini" style={{ marginTop: 36 }} action="/raio-x" method="get" onSubmit={enviar}>
            <label htmlFor="raio-url" className="visualmente-oculto">
              Endereço do site
            </label>
            <input
              id="raio-url"
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="suaempresa.com.br"
              value={campo}
              onChange={(e) => setCampo(e.target.value)}
              required
            />
            <button type="submit" className="botao" disabled={estado.tipo === "carregando"}>
              {estado.tipo === "carregando" ? "Analisando" : "Analisar"}
            </button>
          </form>
        </div>
      </header>

      <section className="secao" aria-live="polite">
        <div className="container">
          {estado.tipo === "vazio" && (
            <div className="duas-colunas">
              {GRUPOS.map((g) => (
                <div key={g.grupo}>
                  <h2 className="titulo-3">{g.titulo}</h2>
                  <p className="texto" style={{ marginTop: 8 }}>
                    {g.texto}
                  </p>
                </div>
              ))}
            </div>
          )}

          {estado.tipo === "carregando" && (
            <div className="raio-carregando" role="status">
              <span className="raio-carregando__barra" aria-hidden="true" />
              Lendo {estado.url} como um robô de busca lê
            </div>
          )}

          {estado.tipo === "erro" && <p className="raio-erro">{estado.mensagem}</p>}

          {r && (
            <div className="raio-resultado" ref={resultadoRef} tabIndex={-1}>
              <div className="raio-nota">
                <Anel nota={r.nota} />
                <div>
                  <p className="sobretitulo" style={{ marginBottom: 12 }}>
                    Resultado
                  </p>
                  <h2 className="titulo-2" style={{ overflowWrap: "anywhere" }}>
                    {new URL(r.urlFinal).hostname}
                  </h2>
                  <p className="texto" style={{ marginTop: 12 }}>
                    {r.resumo}
                  </p>
                  <p className="texto" style={{ marginTop: 8, fontSize: "0.88rem" }}>
                    Resposta em {r.tempoMs} ms · página com {r.tamanhoKb} KB
                  </p>
                  <div className="botoes" style={{ marginTop: 24 }}>
                    <a
                      className="botao botao--whatsapp"
                      href={whatsappUrl(mensagemZap)}
                      target="_blank"
                      rel="noopener"
                      data-origem="raio-x-resultado"
                    >
                      <IconeWhatsApp /> Quero ajuda para corrigir
                    </a>
                    <Link to="/servicos/$slug" params={{ slug: "seo-local-e-ia" }} className="botao botao--contorno">
                      Como resolvemos
                    </Link>
                  </div>
                </div>
              </div>

              {GRUPOS.map((g) => {
                const itens = r.verificacoes.filter((v) => v.grupo === g.grupo);
                if (itens.length === 0) return null;
                return (
                  <div key={g.grupo} className="raio-grupo">
                    <h3>{g.titulo}</h3>
                    <p className="texto" style={{ margin: "0 0 16px" }}>
                      {g.texto}
                    </p>
                    <ul className="raio-itens">
                      {itens.map((v) => (
                        <li key={v.id} className="raio-item">
                          <span className={`status status--${v.status}`}>{ROTULO[v.status]}</span>
                          <span className="raio-item__titulo">{v.titulo}</span>
                          <span className="raio-item__detalhe">{v.detalhe}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="secao secao--grafite">
        <div className="container">
          <Perguntas itens={PERGUNTAS_RAIO} />
        </div>
      </section>

      <ChamadaFinal
        titulo="Quer a análise completa?"
        texto="O Raio-X olha a página inicial. No diagnóstico gratuito olhamos o site inteiro, o Perfil da Empresa no Google, os anúncios e a medição, e você recebe as prioridades em ordem."
      />
    </main>
  );
}
