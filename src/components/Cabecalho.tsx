import { Link } from "@tanstack/react-router";
import { Marca } from "./Marca";

export const MENU = [
  ["Serviços", "/servicos"],
  ["Preços", "/precos"],
  ["Cases", "/cases"],
  ["Raio-X", "/raio-x"],
  ["Internacional", "/internacional"],
  ["Sobre", "/sobre"],
  ["Blog", "/blog"],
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
            <Link key={url} to={url} className="cabecalho__link" activeProps={{ "aria-current": "page" }}>
              {nome}
            </Link>
          ))}
        </nav>
        <div className="cabecalho__acoes">
          <Link to="/contato" className="botao botao--pequeno" data-evento="cta_diagnostico_click" data-origem="cabecalho">
            Diagnóstico gratuito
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
              <Link to={url} onClick={fecharMenu}>
                {nome}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/portfolio" onClick={fecharMenu}>
              Portfólio
            </Link>
          </li>
        </ul>
        <div className="menu-movel__rodape">
          <Link to="/contato" className="botao" onClick={fecharMenu} data-evento="cta_diagnostico_click" data-origem="menu-movel">
            Pedir diagnóstico gratuito
          </Link>
        </div>
      </nav>
    </header>
  );
}
