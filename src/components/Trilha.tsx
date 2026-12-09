import { Link } from "@tanstack/react-router";

export function Trilha({ itens }: { itens: ReadonlyArray<readonly [string, string]> }) {
  return (
    <nav className="trilha" aria-label="Você está em">
      <ol>
        <li>
          <Link to="/">Início</Link>
        </li>
        {itens.map(([nome, url], i) => (
          <li key={url}>
            {i === itens.length - 1 ? (
              <span aria-current="page">{nome}</span>
            ) : (
              <a href={url}>{nome}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
