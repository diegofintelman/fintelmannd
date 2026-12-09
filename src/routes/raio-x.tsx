import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { Grupo, ResultadoRaioX, Status, Verificacao } from "@/lib/raio-x";
import { SITE_URL, whatsappUrl } from "@/data/empresa";
import { faqJsonLd, paginaHead } from "@/lib/seo";
import { CHAVE_CONSENTIMENTO } from "@/lib/scripts";
import { dadosDoUsuario, origemDaVisita, rastrear } from "@/lib/rastreamento";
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
    p: "Por que o relatório completo pede os meus dados?",
    r: "A nota e a lista de pontos saem na hora, sem cadastro. O relatório explicado, com o que cada ponto significa para o seu negócio, fica liberado depois de nome, e-mail e WhatsApp. É assim que conseguimos falar com você se quiser ajuda.",
  },
  {
    p: "O que vocês fazem com os meus dados?",
    r: "Usamos para falar com você sobre o resultado e, se fizer sentido, sobre o diagnóstico completo. Não vendemos nem repassamos. Os detalhes estão na política de privacidade.",
  },
  {
    p: "O meu site tirou nota baixa. E agora?",
    r: "Os pontos em vermelho são os que mais custam visitas e contatos. Se quiser, mande o resultado pelo WhatsApp e respondemos com as prioridades para o seu caso.",
  },
] as const;

const GRUPOS: { grupo: Grupo; titulo: string; texto: string; itens: string[] }[] = [
  {
    grupo: "Google",
    titulo: "Google",
    texto: "O que o buscador precisa para entender e mostrar a página.",
    itens: ["Título e descrição", "Título principal (H1)", "Endereço canônico", "Liberação para indexar", "Sitemap", "Página de erro 404"],
  },
  {
    grupo: "IAs",
    titulo: "IAs",
    texto: "O que ChatGPT, Perplexity, Gemini e Claude encontram quando leem o site.",
    itens: ["Conteúdo sem JavaScript", "Robôs das IAs liberados", "Dados estruturados", "Arquivo llms.txt", "Idioma declarado"],
  },
  {
    grupo: "Conversão",
    titulo: "Conversão",
    texto: "Se quem chega tem um caminho claro até falar com você.",
    itens: ["Caminho de contato", "Prévia no WhatsApp e nas redes", "Versão para celular"],
  },
  {
    grupo: "Técnico",
    titulo: "Técnico",
    texto: "Segurança, velocidade de resposta e imagens.",
    itens: ["HTTPS", "Tempo de resposta", "Texto alternativo nas imagens"],
  },
];

const ETAPAS = [
  "Lendo o HTML como um robô de busca",
  "Conferindo título, descrição e H1",
  "Procurando dados estruturados",
  "Lendo robots.txt, sitemap e llms.txt",
  "Testando uma página que não existe",
  "Calculando a nota",
];

const ROTULO: Record<Status, string> = { ok: "OK", alerta: "Atenção", falha: "Falha" };
const CHAVE_LIBERADO = "fn_raio_liberado";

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
      "Cole o endereço e veja em segundos se o Google, o ChatGPT e outras IAs conseguem ler o seu site: título, conteúdo sem JavaScript, dados estruturados, robôs, sitemap e contato. Nota de 0 a 100.",
      {
        trilha: [["Raio-X", "/raio-x"]],
        extras: [
          {
            "@type": "WebApplication",
            name: "Raio-X de site da Fintelman",
            url: `${SITE_URL}/raio-x`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "pt-BR",
            description:
              "Free tool that checks whether a website is readable by Google and AI assistants (server-rendered content, title, structured data, robots.txt rules for AI crawlers, sitemap, llms.txt, contact path).",
            isAccessibleForFree: true,
            provider: { "@id": `${SITE_URL}/#organizacao` },
          },
          faqJsonLd(PERGUNTAS_RAIO, "/raio-x"),
        ],
      },
    ),
  component: RaioX,
});

const faixaDaNota = (n: number) => (n >= 85 ? "bom" : n >= 60 ? "medio" : "ruim");

function Anel({ nota }: { nota: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const [desenhado, setDesenhado] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDesenhado(nota));
    return () => cancelAnimationFrame(id);
  }, [nota]);
  return (
    <div className={`anel anel--${faixaDaNota(nota)}`} role="img" aria-label={`Nota ${nota} de 100`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="anel__fundo" cx="60" cy="60" r={r} fill="none" strokeWidth="7" />
        <circle
          className="anel__valor"
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="7"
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

/** Prévia ilustrativa do relatório, ao lado do título (dados de exemplo). */
function Amostra() {
  return (
    <div className="raio-amostra" aria-hidden="true">
      <span className="raio-amostra__rotulo">Exemplo</span>
      <div className="raio-amostra__topo">
        <Anel nota={64} />
        <div>
          <p className="raio-amostra__site" translate="no">
            suaempresa.com.br
          </p>
          <p className="raio-amostra__legenda">18 verificações em 4 segundos</p>
        </div>
      </div>
      <ul className="raio-amostra__linhas">
        <li>
          Conteúdo visível sem JavaScript <span className="status status--falha">Falha</span>
        </li>
        <li>
          Robôs das IAs <span className="status status--ok">OK</span>
        </li>
        <li>
          Dados estruturados <span className="status status--alerta">Atenção</span>
        </li>
        <li>
          Caminho de contato <span className="status status--ok">OK</span>
        </li>
      </ul>
    </div>
  );
}

function notaDoGrupo(itens: Verificacao[]) {
  const total = itens.reduce((s, x) => s + x.peso, 0);
  const pontos = itens.reduce((s, x) => s + x.peso * (x.status === "ok" ? 1 : x.status === "alerta" ? 0.5 : 0), 0);
  return total ? Math.round((pontos / total) * 100) : 0;
}

function contar(itens: Verificacao[]) {
  return {
    ok: itens.filter((v) => v.status === "ok").length,
    alerta: itens.filter((v) => v.status === "alerta").length,
    falha: itens.filter((v) => v.status === "falha").length,
  };
}

function Carregando({ url }: { url: string }) {
  const [passo, setPasso] = useState(0);
  useEffect(() => {
    setPasso(0);
    const id = window.setInterval(() => setPasso((p) => Math.min(p + 1, ETAPAS.length - 1)), 900);
    return () => window.clearInterval(id);
  }, [url]);
  return (
    <div className="raio-progresso" role="status">
      <p className="sobretitulo" style={{ marginBottom: 10 }}>
        Analisando
      </p>
      <p className="raio-progresso__titulo" translate="no">
        {url}
      </p>
      <div className="raio-progresso__barra" aria-hidden="true" />
      <ol>
        {ETAPAS.map((e, i) => (
          <li key={e} data-estado={i < passo ? "feito" : i === passo ? "agora" : "depois"}>
            {e}
          </li>
        ))}
      </ol>
    </div>
  );
}

type Envio = { tipo: "parado" } | { tipo: "enviando" } | { tipo: "erro"; mensagem: string };

function FormularioRelatorio({
  resultado,
  aoLiberar,
}: {
  resultado: ResultadoRaioX;
  aoLiberar: () => void;
}) {
  const [envio, setEnvio] = useState<Envio>({ tipo: "parado" });
  const iniciou = useRef(false);
  const dominio = new URL(resultado.urlFinal).hostname;

  const comecar = () => {
    if (iniciou.current) return;
    iniciou.current = true;
    rastrear("form_start", { formulario: "raio-x" });
  };

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const campo = (n: string) => String(dados.get(n) ?? "").trim();
    const nome = campo("nome");
    const email = campo("email");
    const whatsapp = campo("whatsapp");
    if (nome.length < 2 || !email || !whatsapp) {
      setEnvio({ tipo: "erro", mensagem: "Preencha nome, e-mail e WhatsApp." });
      return;
    }
    const eventId = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let consentimento = "pendente";
    try {
      consentimento = localStorage.getItem(CHAVE_CONSENTIMENTO) ?? "pendente";
    } catch {
      /* sem acesso */
    }
    setEnvio({ tipo: "enviando" });
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event_id: eventId,
          formulario: "raio-x",
          nome,
          email,
          whatsapp,
          empresa: campo("empresa"),
          website: campo("website"),
          site: resultado.urlFinal,
          nota: resultado.nota,
          falhas: resultado.verificacoes.filter((v) => v.status !== "ok").map((v) => ({ titulo: v.titulo, status: v.status })),
          origem: origemDaVisita(),
          pagina: window.location.pathname + window.location.search,
          consentimento,
        }),
      });
      const resposta = (await r.json().catch(() => ({}))) as { ok?: boolean; erro?: string; id?: string; telefone?: string };
      if (!r.ok || !resposta.ok) throw new Error(resposta.erro ?? "Não foi possível enviar agora. Tente de novo.");
      const id = resposta.id ?? eventId;
      rastrear("raio_x_lead", {
        event_id: id,
        nota: resultado.nota,
        dominio,
        user_data: dadosDoUsuario({ email, telefone: resposta.telefone ?? "", nome }),
      });
      rastrear("form_submit", { formulario: "raio-x", event_id: id });
      try {
        sessionStorage.setItem(CHAVE_LIBERADO, "1");
      } catch {
        /* navegação privada */
      }
      setEnvio({ tipo: "parado" });
      aoLiberar();
    } catch (erro) {
      setEnvio({ tipo: "erro", mensagem: (erro as Error).message });
    }
  };

  return (
    <div className="raio-relatorio" data-origem="raio-x-formulario">
      <p className="sobretitulo" style={{ marginBottom: 12 }}>
        Relatório completo
      </p>
      <h2 className="titulo-3">Veja o que cada ponto significa para o seu negócio</h2>
      <p>Libere as explicações de todos os itens. Leva 20 segundos.</p>
      <form className="formulario" onSubmit={enviar} onFocus={comecar} noValidate>
        <div className="campo">
          <label htmlFor="r-nome">Seu nome</label>
          <input id="r-nome" name="nome" autoComplete="name" required />
        </div>
        <div className="campo">
          <label htmlFor="r-email">E-mail</label>
          <input id="r-email" name="email" type="email" autoComplete="email" inputMode="email" required />
        </div>
        <div className="campo">
          <label htmlFor="r-whatsapp">WhatsApp com DDD</label>
          <input
            id="r-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(15) 99999-9999"
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="r-empresa">
            Empresa <span className="campo__opcional">(opcional)</span>
          </label>
          <input id="r-empresa" name="empresa" autoComplete="organization" />
        </div>
        <div className="campo-isca" aria-hidden="true">
          <label htmlFor="r-website">Não preencha</label>
          <input id="r-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {envio.tipo === "erro" && (
          <p className="form-erro" role="alert">
            {envio.mensagem}
          </p>
        )}
        <button type="submit" className="botao" disabled={envio.tipo === "enviando"}>
          {envio.tipo === "enviando" ? "Liberando" : "Liberar o relatório"}
        </button>
        <p className="formulario__nota">
          Usamos os dados só para falar com você sobre este resultado. Veja a{" "}
          <Link to="/politica-de-privacidade">política de privacidade</Link>.
        </p>
      </form>
    </div>
  );
}

function Liberado({ resultado }: { resultado: ResultadoRaioX }) {
  const pontos = resultado.verificacoes.filter((v) => v.status !== "ok").length;
  const mensagem = `Olá, Diego. Fiz o Raio-X do site ${resultado.urlFinal} e deu nota ${resultado.nota}, com ${pontos} pontos para corrigir. Quero entender as prioridades.`;
  return (
    <div className="raio-relatorio raio-relatorio--liberado" data-origem="raio-x-liberado">
      <p className="sobretitulo" style={{ marginBottom: 12 }}>
        Relatório liberado
      </p>
      <h2 className="titulo-3">Os detalhes de cada ponto estão abertos</h2>
      <p>
        {pontos === 0
          ? "Nenhum ponto técnico pendente. O próximo ganho está em conteúdo, autoridade e conversão."
          : `São ${pontos} pontos para olhar. Se quiser, mande o resultado e respondemos com a ordem certa de correção para o seu caso.`}
      </p>
      <div className="botoes">
        <a className="botao botao--whatsapp" href={whatsappUrl(mensagem)} target="_blank" rel="noopener">
          <IconeWhatsApp /> Mandar o resultado
        </a>
        <Link to="/contato" className="botao botao--contorno" data-evento="cta_diagnostico_click">
          Pedir o diagnóstico completo
        </Link>
      </div>
    </div>
  );
}

function Resultado({ r }: { r: ResultadoRaioX }) {
  const [liberado, setLiberado] = useState(false);
  const painelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      setLiberado(sessionStorage.getItem(CHAVE_LIBERADO) === "1");
    } catch {
      /* sem acesso */
    }
    requestAnimationFrame(() => painelRef.current?.focus({ preventScroll: false }));
  }, [r.urlFinal]);

  const total = contar(r.verificacoes);
  const ordenadas = GRUPOS.flatMap((g) => r.verificacoes.filter((v) => v.grupo === g.grupo));

  return (
    <>
      <div className="raio-painel" ref={painelRef} tabIndex={-1}>
        <Anel nota={r.nota} />
        <div>
          <p className="sobretitulo" style={{ marginBottom: 10 }}>
            Resultado
          </p>
          <h2 className="raio-painel__site" translate="no">
            {new URL(r.urlFinal).hostname}
          </h2>
          <p className="raio-painel__resumo">{r.resumo}</p>
          <p className="raio-contagem">
            <span className="status status--ok">{total.ok} OK</span>
            <span className="status status--alerta">{total.alerta} Atenção</span>
            <span className="status status--falha">{total.falha} Falha</span>
          </p>
          <div className="raio-segmentos" aria-hidden="true">
            {ordenadas.map((v) => (
              <span key={v.id} className={v.status} title={v.titulo} />
            ))}
          </div>
          <p className="raio-painel__medidas">
            Resposta em {r.tempoMs} ms · página com {r.tamanhoKb} KB de HTML
          </p>
        </div>
      </div>

      <div className="raio-placar">
        {GRUPOS.map((g) => {
          const itens = r.verificacoes.filter((v) => v.grupo === g.grupo);
          if (itens.length === 0) return null;
          const nota = notaDoGrupo(itens);
          const c = contar(itens);
          return (
            <div key={g.grupo} className="raio-placar__grupo">
              <p className="raio-placar__nome">{g.titulo}</p>
              <p className="raio-placar__nota">
                {nota} <small>de 100</small>
              </p>
              <div className="raio-placar__barra" aria-hidden="true">
                <span style={{ width: `${nota}%` }} />
              </div>
              <p className="raio-placar__resumo">
                {c.falha > 0 ? `${c.falha} ${c.falha === 1 ? "falha" : "falhas"}` : "Sem falhas"}
                {c.alerta > 0 ? ` · ${c.alerta} ${c.alerta === 1 ? "atenção" : "atenções"}` : ""}
              </p>
            </div>
          );
        })}
      </div>

      <div className="raio-corpo">
        <aside className="raio-corpo__lateral">
          {liberado ? <Liberado resultado={r} /> : <FormularioRelatorio resultado={r} aoLiberar={() => setLiberado(true)} />}
        </aside>
        <div className="raio-corpo__lista">
          {GRUPOS.map((g) => {
            const itens = r.verificacoes.filter((v) => v.grupo === g.grupo);
            if (itens.length === 0) return null;
            return (
              <div key={g.grupo} className="raio-lista-grupo">
                <h3>{g.titulo}</h3>
                <p>{g.texto}</p>
                <ul className="raio-itens">
                  {itens.map((v) => (
                    <li key={v.id} className="raio-item">
                      <span className={`status status--${v.status}`}>{ROTULO[v.status]}</span>
                      <span className="raio-item__titulo">{v.titulo}</span>
                      {liberado ? (
                        <span className="raio-item__detalhe">{v.detalhe}</span>
                      ) : (
                        <span className="raio-item__detalhe raio-item__detalhe--fechado" aria-hidden="true">
                          {v.detalhe}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function RaioX() {
  const { url: urlBusca } = Route.useSearch();
  const navegar = useNavigate({ from: "/raio-x" });
  const [campo, setCampo] = useState(urlBusca ?? "");
  const [estado, setEstado] = useState<Estado>({ tipo: "vazio" });
  const [tentativa, setTentativa] = useState(0);
  const resultadoRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!urlBusca) {
      setEstado({ tipo: "vazio" });
      return;
    }
    setCampo(urlBusca);
    const controle = new AbortController();
    setEstado({ tipo: "carregando", url: urlBusca });
    requestAnimationFrame(() => resultadoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    fetch(`/api/raio-x?url=${encodeURIComponent(urlBusca)}`, { signal: controle.signal })
      .then(async (r) => {
        const dados = (await r.json()) as ResultadoRaioX & { erro?: string };
        if (!r.ok || dados.erro) throw new Error(dados.erro ?? "Não foi possível analisar o site agora.");
        setEstado({ tipo: "pronto", resultado: dados });
        rastrear("raio_x_analise", { nota: dados.nota, dominio: new URL(dados.urlFinal).hostname });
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

  return (
    <main id="conteudo" data-origem="raio-x">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Raio-X", "/raio-x"]]} />
          <div className="raio-topo">
            <div>
              <p className="sobretitulo">Ferramenta gratuita</p>
              <h1 className="titulo-1">
                Veja o seu site <em>como o Google e as IAs veem</em>.
              </h1>
              <p className="texto-grande">
                Dezoito verificações em poucos segundos: o que o buscador lê, o que o ChatGPT encontra e se quem chega
                consegue falar com você.
              </p>
              <div className="raio-busca">
                <form className="raio-mini" action="/raio-x" method="get" onSubmit={enviar}>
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
                    {estado.tipo === "carregando" ? "Analisando" : "Analisar o site"}
                  </button>
                </form>
              </div>
              <p className="raio-garantias">Nota e lista de pontos na hora, sem cadastro.</p>
            </div>
            <Amostra />
          </div>
        </div>
      </header>

      <section className="secao" aria-live="polite" ref={resultadoRef} style={{ scrollMarginTop: 80 }}>
        <div className="container">
          {estado.tipo === "vazio" && (
            <>
              <div className="secao__cabeca">
                <p className="sobretitulo">O que entra na nota</p>
                <h2 className="titulo-2">Quatro frentes, dezoito verificações</h2>
              </div>
              <div className="raio-grupos">
                {GRUPOS.map((g) => (
                  <div key={g.grupo} className="raio-grupo-cartao">
                    <h3>{g.titulo}</h3>
                    <p>{g.texto}</p>
                    <ul>
                      {g.itens.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}

          {estado.tipo === "carregando" && <Carregando url={estado.url} />}

          {estado.tipo === "erro" && (
            <div className="raio-erro">
              <p className="form-erro" role="alert">
                {estado.mensagem}
              </p>
            </div>
          )}

          {estado.tipo === "pronto" && <Resultado r={estado.resultado} />}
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
