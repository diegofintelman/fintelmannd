import type { Pergunta } from "@/data/servicos";

/** Perguntas frequentes com <details>: abre sem JavaScript e o texto fica no HTML. */
export function Perguntas({ itens, titulo = "Perguntas frequentes" }: { itens: readonly Pergunta[]; titulo?: string }) {
  return (
    <div className="perguntas">
      <h2 className="titulo-2 revelar">{titulo}</h2>
      <div className="perguntas__lista">
        {itens.map((q) => (
          <details key={q.p} className="pergunta revelar" name="perguntas">
            <summary className="pergunta__titulo">
              <span>{q.p}</span>
              <span className="pergunta__sinal" aria-hidden="true" />
            </summary>
            <p className="pergunta__resposta">{q.r}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
