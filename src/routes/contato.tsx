import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { EMPRESA, whatsappUrl } from "@/data/empresa";
import { SERVICOS } from "@/data/servicos";
import { paginaHead } from "@/lib/seo";
import { rastrear } from "@/lib/rastreamento";
import { useMoeda } from "@/lib/moeda";
import type { Moeda } from "@/data/precos";
import { Trilha } from "@/components/Trilha";
import { IconeWhatsApp } from "@/components/BotaoWhatsApp";

const PAISES = ["Brasil", "Estados Unidos", "Portugal", "Outro país da Europa", "Outro país"] as const;

// Faixas de verba na moeda de quem acessa (Brasil vê só reais).
const VERBAS: Record<Moeda, readonly string[]> = {
  BRL: ["Ainda não anuncio", "Até R$ 3 mil por mês", "De R$ 3 mil a R$ 10 mil por mês", "Acima de R$ 10 mil por mês"],
  USD: ["Ainda não anuncio", "Até US$ 1 mil por mês", "De US$ 1 mil a US$ 5 mil por mês", "Acima de US$ 5 mil por mês"],
  EUR: ["Ainda não anuncio", "Até € 1 mil por mês", "De € 1 mil a € 5 mil por mês", "Acima de € 5 mil por mês"],
};

export const Route = createFileRoute("/contato")({
  validateSearch: (s: Record<string, unknown>): { servico?: string } =>
    typeof s["servico"] === "string" && SERVICOS.some((x) => x.slug === s["servico"]) ? { servico: s["servico"] } : {},
  head: () =>
    paginaHead(
      "/contato",
      "Diagnóstico gratuito e contato | Fintelman Negócios Digitais",
      "Peça um diagnóstico gratuito da estrutura digital da sua empresa: site, Google, anúncios e medição. Conversa pelo Google Meet, com tradução simultânea para quem está fora do Brasil.",
      {
        trilha: [["Contato", "/contato"]],
        extras: [
          {
            "@type": "ContactPage",
            "@id": "https://www.fintelmannd.com.br/contato#pagina",
            about: { "@id": "https://www.fintelmannd.com.br/#organizacao" },
          },
        ],
      },
    ),
  component: Contato,
});

function Contato() {
  const { servico } = Route.useSearch();
  const { moeda } = useMoeda();
  const [enviado, setEnviado] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const iniciou = useRef(false);

  const comecar = () => {
    if (iniciou.current) return;
    iniciou.current = true;
    rastrear("form_start", { formulario: "diagnostico" });
  };

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const campo = (n: string) => String(dados.get(n) ?? "").trim();
    const nome = campo("nome");
    const empresa = campo("empresa");
    if (!nome || !empresa) {
      setErro("Preencha o seu nome e o nome da empresa.");
      return;
    }
    setErro(null);
    const interesses = dados.getAll("interesse").map(String);
    const extras = [
      campo("site") && `Site ou Instagram: ${campo("site")}`,
      `País: ${campo("pais")}`,
      interesses.length > 0 && `Interesse: ${interesses.join(", ")}`,
      campo("verba") && `Investimento em anúncios: ${campo("verba")}`,
    ].filter((l): l is string => Boolean(l));
    const linhas = [
      "Olá, Diego. Quero pedir o diagnóstico gratuito.",
      "",
      `Nome: ${nome}`,
      `Empresa: ${empresa}`,
      ...extras,
      ...(campo("mensagem") ? ["", campo("mensagem")] : []),
    ];
    const texto = linhas.join("\n");
    rastrear("diagnostico_submit", {
      pais: campo("pais"),
      interesse: interesses.join("|"),
      verba: campo("verba"),
    });
    rastrear("form_submit", { formulario: "diagnostico" });
    setEnviado(texto);
    window.open(whatsappUrl(texto), "_blank", "noopener");
  };

  return (
    <main id="conteudo" data-origem="contato">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Contato", "/contato"]]} />
          <p className="sobretitulo">Diagnóstico gratuito</p>
          <h1 className="titulo-1">
            Conte onde a sua empresa está. <em>A gente mostra o próximo passo.</em>
          </h1>
          <p className="texto-grande">
            Em uma conversa pelo Google Meet, olhamos o site, o Perfil da Empresa no Google, os anúncios e a medição
            que você já tem. Você sai com as prioridades em ordem, contratando ou não.
          </p>
        </div>
      </header>

      <section className="secao">
        <div className="container duas-colunas duas-colunas--estreita">
          <aside>
            <h2 className="titulo-3" style={{ marginBottom: 20 }}>
              Prefere falar direto?
            </h2>
            <div className="contato-canais">
              <a className="contato-canal" href={whatsappUrl()} target="_blank" rel="noopener">
                <span>WhatsApp</span>
                <strong translate="no">{EMPRESA.whatsappExibicao}</strong>
              </a>
              <a className="contato-canal" href={`mailto:${EMPRESA.email}`}>
                <span>E-mail</span>
                <strong translate="no">{EMPRESA.email}</strong>
              </a>
              <a className="contato-canal" href={EMPRESA.instagram} target="_blank" rel="noopener">
                <span>Instagram</span>
                <strong translate="no">{EMPRESA.instagramUsuario}</strong>
              </a>
              <div className="contato-canal">
                <span>Onde estamos</span>
                <strong>
                  {EMPRESA.cidade}, {EMPRESA.estado}, Brasil
                </strong>
                <span style={{ textTransform: "none", letterSpacing: 0 }}>Atendimento remoto no Brasil, nos EUA e na Europa</span>
              </div>
            </div>
            <p className="texto" style={{ marginTop: 24, fontSize: "0.95rem" }}>
              Está fora do Brasil e não fala português? Escreva no seu idioma. A reunião pelo Meet pode ter tradução
              simultânea de voz.
            </p>
          </aside>

          <div>
            {enviado ? (
              <div className="formulario__sucesso" role="status">
                <h2 className="titulo-3">Mensagem pronta no WhatsApp</h2>
                <p className="texto" style={{ marginTop: 12 }}>
                  Abrimos o WhatsApp com os seus dados. É só tocar em enviar. Se a janela não abriu, use um dos botões
                  abaixo.
                </p>
                <div className="botoes" style={{ marginTop: 20 }}>
                  <a className="botao botao--whatsapp" href={whatsappUrl(enviado)} target="_blank" rel="noopener">
                    <IconeWhatsApp /> Abrir o WhatsApp
                  </a>
                  <a
                    className="botao botao--contorno"
                    href={`mailto:${EMPRESA.email}?subject=${encodeURIComponent("Diagnóstico gratuito")}&body=${encodeURIComponent(enviado)}`}
                  >
                    Enviar por e-mail
                  </a>
                </div>
              </div>
            ) : (
              <form className="formulario" onSubmit={enviar} onFocus={comecar} onInput={comecar} noValidate>
                <div className="duas">
                  <div className="campo">
                    <label htmlFor="f-nome">Seu nome</label>
                    <input id="f-nome" name="nome" autoComplete="name" required />
                  </div>
                  <div className="campo">
                    <label htmlFor="f-empresa">Empresa</label>
                    <input id="f-empresa" name="empresa" autoComplete="organization" required />
                  </div>
                </div>
                <div className="duas">
                  <div className="campo">
                    <label htmlFor="f-site">Site ou Instagram</label>
                    <input id="f-site" name="site" inputMode="url" placeholder="suaempresa.com.br" />
                  </div>
                  <div className="campo">
                    <label htmlFor="f-pais">País da empresa</label>
                    <select id="f-pais" name="pais" defaultValue="Brasil">
                      {PAISES.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <fieldset className="campo">
                  <legend>O que você procura</legend>
                  <div className="opcoes">
                    {SERVICOS.map((s) => (
                      <label key={s.slug} className="opcao">
                        <input type="checkbox" name="interesse" value={s.nome} defaultChecked={s.slug === servico} />
                        <span>{s.nome}</span>
                      </label>
                    ))}
                    <label className="opcao">
                      <input type="checkbox" name="interesse" value="Ainda não sei" />
                      <span>Ainda não sei</span>
                    </label>
                  </div>
                </fieldset>
                <div className="campo">
                  <label htmlFor="f-verba">Quanto investe em anúncios hoje</label>
                  <select id="f-verba" name="verba" defaultValue="">
                    <option value="">Prefiro não dizer</option>
                    {VERBAS[moeda].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div className="campo">
                  <label htmlFor="f-mensagem">O que está travando hoje? (opcional)</label>
                  <textarea id="f-mensagem" name="mensagem" rows={4} />
                </div>
                {erro && (
                  <p className="raio-erro" role="alert" style={{ marginTop: 0 }}>
                    {erro}
                  </p>
                )}
                <div>
                  <button type="submit" className="botao" data-origem="formulario-diagnostico">
                    Pedir diagnóstico pelo WhatsApp
                  </button>
                </div>
                <p className="formulario__nota">
                  Os dados vão só para a mensagem do WhatsApp. Nada fica gravado no site.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
