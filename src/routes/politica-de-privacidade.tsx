import { createFileRoute } from "@tanstack/react-router";
import { ATUALIZADO_EM, EMPRESA } from "@/data/empresa";
import { paginaHead } from "@/lib/seo";
import { dataPorExtenso } from "@/lib/datas";
import { Trilha } from "@/components/Trilha";

const BLOCOS: { t: string; p: string[]; lista?: string[] }[] = [
  {
    t: "Quem cuida dos seus dados",
    p: [
      `${EMPRESA.nome}, CNPJ ${EMPRESA.cnpj}, com sede em ${EMPRESA.cidade} (${EMPRESA.estado}), Brasil. Contato para qualquer assunto de privacidade: ${EMPRESA.email}.`,
    ],
  },
  {
    t: "O que este site coleta",
    p: [
      "O site não tem cadastro nem área de login. O formulário de diagnóstico não grava nada no servidor: ele só monta uma mensagem e abre o WhatsApp no seu aparelho. A conversa só começa se você decidir enviar.",
      "O que você mandar pelo WhatsApp ou por e-mail é usado para responder, preparar o diagnóstico e, se você contratar, executar o serviço.",
      "Para mostrar os valores certos, o site usa o país de onde vem o acesso, informado pela rede da Cloudflare. Esse dado não é gravado nem associado a você.",
    ],
  },
  {
    t: "Raio-X de site",
    p: [
      "Quando você usa o Raio-X, o endereço informado é enviado ao nosso servidor, que visita a página pública daquele site e devolve o resultado. Não gravamos o endereço nem o resultado em banco de dados. Para evitar análises repetidas, a resposta fica em cache por 15 minutos.",
    ],
  },
  {
    t: "Cookies e medição",
    p: [
      "Usamos o Google Tag Manager para medir visitas e o desempenho dos anúncios no Google Analytics, no Google Ads e na Meta. Por padrão, tudo começa negado: nenhuma ferramenta de marketing grava cookies antes da sua escolha no aviso de cookies. Se você recusar, o Google recebe apenas sinais sem identificação, como prevê o modo de consentimento.",
      "Parte da medição passa por um servidor nosso (subdomínio ss.fintelmannd.com.br) antes de chegar às plataformas, o que reduz o envio de dados do seu navegador direto para terceiros.",
    ],
    lista: [
      "fn_consentimento (armazenamento local do navegador): guarda a sua escolha no aviso de cookies.",
      "Cookies do Google Analytics, do Google Ads e da Meta: só depois do seu aceite.",
    ],
  },
  {
    t: "Agentes de IA",
    p: [
      "O site oferece versões em Markdown das páginas, o arquivo /llms.txt e um servidor MCP de leitura em /mcp, para que assistentes de IA consultem serviços, preços e contato. Esses recursos só leem informação pública e não recebem dados pessoais.",
    ],
  },
  {
    t: "Com quem compartilhamos",
    p: [
      "Com as plataformas citadas acima (Google e Meta), conforme a sua escolha de cookies, e com o WhatsApp, quando você decide nos escrever por lá. Não vendemos dados. Essas empresas podem tratar dados fora do Brasil, de acordo com as políticas delas.",
    ],
  },
  {
    t: "Seus direitos",
    p: [
      "Pela LGPD (Brasil) e pelo GDPR (União Europeia), você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados, saber com quem foram compartilhados e retirar o consentimento a qualquer momento. Para mudar a escolha de cookies, use o link “Preferências de cookies” no rodapé. Para os demais pedidos, escreva para o e-mail acima.",
    ],
  },
  {
    t: "Por quanto tempo guardamos",
    p: [
      "Conversas e documentos de clientes ficam guardados enquanto durar o contrato e pelo prazo exigido pela legislação fiscal. Conversas de quem não contratou podem ser apagadas a pedido.",
    ],
  },
];

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () =>
    paginaHead(
      "/politica-de-privacidade",
      "Política de privacidade e cookies | Fintelman Negócios Digitais",
      "Como o site da Fintelman trata dados pessoais e cookies: formulário sem gravação, consentimento antes de qualquer medição de marketing e direitos pela LGPD e pelo GDPR.",
      { trilha: [["Privacidade", "/politica-de-privacidade"]] },
    ),
  component: Politica,
});

function Politica() {
  return (
    <main id="conteudo">
      <header className="cabeca-pagina">
        <div className="container">
          <Trilha itens={[["Privacidade", "/politica-de-privacidade"]]} />
          <h1 className="titulo-1">Política de privacidade e cookies</h1>
          <p className="texto-grande">Atualizada em {dataPorExtenso(ATUALIZADO_EM)}.</p>
        </div>
      </header>
      <section className="secao" style={{ paddingTop: 48 }}>
        <div className="container leitura politica">
          {BLOCOS.map((b) => (
            <section key={b.t}>
              <h2>{b.t}</h2>
              {b.p.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {b.lista && (
                <ul>
                  {b.lista.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p style={{ marginTop: 48 }}>
            <button type="button" className="botao botao--contorno" data-abrir-consentimento>
              Rever a minha escolha de cookies
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
