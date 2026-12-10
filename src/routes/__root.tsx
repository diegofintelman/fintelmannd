import { HeadContent, Link, Outlet, Scripts, createRootRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { Consentimento } from "@/components/Consentimento";
import { guardarOrigemDaVisita, iniciarRastreamentoDeCliques, observarTraducao, rastrear } from "@/lib/rastreamento";
import { GTM_NOSCRIPT, SCRIPT_CONSENTIMENTO, SCRIPT_GTM, SCRIPT_JS, SCRIPT_TRADUCAO } from "@/lib/scripts";
import { webMcpScript } from "@/lib/webmcp";

function NaoEncontrada() {
  return (
    <main id="conteudo" className="erro-pagina">
      <title>Página não encontrada | Fintelman</title>
      <meta name="robots" content="noindex" />
      <div className="container erro-pagina__caixa">
        <p className="erro-pagina__codigo" translate="no">404</p>
        <h1 className="titulo-1">Esta jogada não existe no tabuleiro</h1>
        <p className="texto-grande">A página que você procurou mudou de endereço ou nunca existiu.</p>
        <div className="botoes botoes--centro">
          <Link to="/" className="botao">
            Voltar ao início
          </Link>
          <Link to="/servicos" className="botao botao--contorno">
            Ver serviços
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErroPagina({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <main id="conteudo" className="erro-pagina">
      <div className="container erro-pagina__caixa">
        <h1 className="titulo-1">Esta página não carregou</h1>
        <p className="texto-grande">Algo deu errado do nosso lado. Tente de novo ou volte ao início.</p>
        <div className="botoes botoes--centro">
          <button
            type="button"
            className="botao"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Tentar de novo
          </button>
          <a href="/" className="botao botao--contorno">
            Voltar ao início
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#000000" },
      { name: "color-scheme", content: "dark" },
      { name: "author", content: "Diego Fintelman" },
      { name: "format-detection", content: "telephone=no" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Fintelman Negócios Digitais" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "facebook-domain-verification", content: "jz5upzn3rbtc6te46lkfrd1ps9cv7v" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://ss.fintelmannd.com.br" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "describedby", type: "text/plain", href: "/llms.txt" },
    ],
    scripts: [
      { children: SCRIPT_TRADUCAO },
      { children: SCRIPT_JS },
      { children: SCRIPT_CONSENTIMENTO },
      { children: SCRIPT_GTM },
      { children: webMcpScript() },
    ],
  }),
  shellComponent: Casca,
  component: Raiz,
  notFoundComponent: NaoEncontrada,
  errorComponent: ErroPagina,
});

function Casca({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" dir="ltr" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe src={GTM_NOSCRIPT} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="GTM" />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Raiz() {
  const router = useRouter();
  useEffect(() => {
    guardarOrigemDaVisita();
    const parar = iniciarRastreamentoDeCliques();
    const pararTraducao = observarTraducao();
    // Troca de página sem recarregar: o GTM só vê o primeiro carregamento sozinho.
    // Espera um quadro para o <title> da página nova já estar no lugar.
    const pararNavegacao = router.subscribe("onRendered", (evt) => {
      if (!evt.fromLocation || !evt.pathChanged) return;
      requestAnimationFrame(() => rastrear("virtual_page_view"));
    });
    return () => {
      parar();
      pararTraducao();
      pararNavegacao();
    };
  }, [router]);
  return (
    <>
      <Cabecalho />
      <Outlet />
      <Rodape />
      <BotaoWhatsApp />
      <Consentimento />
    </>
  );
}
