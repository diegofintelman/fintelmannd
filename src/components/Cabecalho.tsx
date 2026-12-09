import { Link } from "@tanstack/react-router";
import { Marca } from "./Marca";

/** As seis rotas do site institucional, na ordem do menu. */
export const MENU = [
  ["Início", "/"],
  ["Quem somos", "/quem-somos"],
  ["Problema que resolvemos", "/problema-que-resolvemos"],
  ["Serviços", "/servicos"],
  ["Portfólio de sites", "/portfolio-de-sites"],
  ["Portfólio de tráfego", "/portfolio-de-trafego"],
] as const;

function fecharMenu() {
  const menu = document.getElementById("menu-movel") as (HTMLElement & { hidePopover?: () => void }) | null;
  try {
    menu?.hidePopover?.();
  } catch {
    /* já fechado */
  }
}

export function Cabecalho() {
  return (
    <header className="cabecalho">
      <a href="#conteudo" className="pular">
        Pular para o conteúdo
      </a>
      <div className="cabecalho__barra container">
        <Marca />
        <nav className="cabecalho__nav" aria-label="Principal">
          {MENU.map(([nome, url]) => (
            <Link
              key={url}
              to={url}
              className="cabecalho__link"
              activeOptions={{ exact: url === "/" }}
              activeProps={{ "aria-current": "page" }}
            >
              {nome}
            </Link>
          ))}
        </nav>
        <div className="cabecalho__acoes">
          <Link to="/contato" className="botao botao--pequeno" data-evento="cta_diagnostico_click" data-origem="cabecalho">
            Fale conosco
          </Link>
          <button type="button" className="cabecalho__menu" popoverTarget="menu-movel" aria-label="Abrir menu">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav id="menu-movel" className="menu-movel" popover="auto" aria-label="Menu">
        <div className="menu-movel__topo">
          <Marca />
          <button type="button" className="menu-movel__fechar" popoverTarget="menu-movel" popoverTargetAction="hide">
            Fechar
          </button>
        </div>
        <ul>
          {MENU.map(([nome, url]) => (
            <li key={url}>
              <Link
                to={url}
                onClick={fecharMenu}
                activeOptions={{ exact: url === "/" }}
                activeProps={{ "aria-current": "page" }}
              >
                {nome}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-movel__rodape">
          <Link to="/contato" className="botao" onClick={fecharMenu} data-evento="cta_diagnostico_click" data-origem="menu-movel">
            Fale conosco
          </Link>
        </div>
      </nav>
    </header>
  );
}
