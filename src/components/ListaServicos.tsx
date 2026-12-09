import { Link } from "@tanstack/react-router";
import { SERVICOS } from "@/data/servicos";

/** Lista dos serviços, sem preço. Cada linha leva para a página do serviço. */
export function ListaServicos({ excluir }: { excluir?: string }) {
  const lista = excluir ? SERVICOS.filter((s) => s.slug !== excluir) : SERVICOS;
  return (
    <ul className="servicos-lista">
      {lista.map((s, i) => (
        <li key={s.slug} className="servico-linha revelar">
          <Link to="/servicos/$slug" params={{ slug: s.slug }}>
            <span className="servico-linha__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="servico-linha__nome">{s.nome}</span>
            <p className="servico-linha__resumo">{s.resumo}</p>
            <span className="servico-linha__ver">Ver o serviço</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
