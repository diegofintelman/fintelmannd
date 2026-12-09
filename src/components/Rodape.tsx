import { Link } from "@tanstack/react-router";
import { EMPRESA, whatsappUrl } from "@/data/empresa";
import { SERVICOS } from "@/data/servicos";
import { Marca } from "./Marca";
import { MENU } from "./Cabecalho";

export function Rodape() {
  return (
    <footer className="rodape" data-origem="rodape">
      <div className="container rodape__grade">
        <div className="rodape__marca">
          <Marca />
          <p className="rodape__slogan">Estrutura digital para aquisição, autoridade e crescimento.</p>
          <p className="rodape__frase">
            “Eu não entrego apenas anúncios. Eu ajudo a construir a estrutura que transforma atenção em oportunidade
            de negócio.”
          </p>
        </div>
        <div>
          <h2 className="rodape__titulo">Fintelman</h2>
          <ul>
            {MENU.map(([nome, url]) => (
              <li key={url}>
                <Link to={url}>{nome}</Link>
              </li>
            ))}
            <li>
              <Link to="/raio-x">Raio-X de site</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li>
              <Link to="/internacional">Internacional</Link>
            </li>
            <li>
              <Link to="/contato">Contato</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="rodape__titulo">Serviços</h2>
          <ul>
            {SERVICOS.map((s) => (
              <li key={s.slug}>
                <Link to="/servicos/$slug" params={{ slug: s.slug }}>
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="rodape__titulo">Contato</h2>
          <ul>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener">
                WhatsApp <span translate="no">{EMPRESA.whatsappExibicao}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMPRESA.email}`} translate="no">
                {EMPRESA.email}
              </a>
            </li>
            <li>
              <a href={EMPRESA.instagram} target="_blank" rel="noopener me">
                Instagram <span translate="no">{EMPRESA.instagramUsuario}</span>
              </a>
            </li>
            <li>
              <a href={EMPRESA.google.url} target="_blank" rel="noopener">
                Avaliações no Google
              </a>
            </li>
            <li className="rodape__local">
              {EMPRESA.cidade}, {EMPRESA.estado}, Brasil. Atendimento remoto.
            </li>
          </ul>
        </div>
      </div>
      <div className="container rodape__base">
        <p>
          © {new Date().getFullYear()} <span translate="no">{EMPRESA.nome}</span> · CNPJ{" "}
          <span translate="no">{EMPRESA.cnpj}</span>
        </p>
        <p className="rodape__legal">
          <Link to="/politica-de-privacidade">Privacidade e cookies</Link>
          <button type="button" className="rodape__cookies" data-abrir-consentimento>
            Preferências de cookies
          </button>
        </p>
      </div>
    </footer>
  );
}
