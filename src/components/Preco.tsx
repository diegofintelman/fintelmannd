import { formatarPreco, UNIDADE_TEXTO, type Oferta } from "@/data/precos";
import { useMoeda } from "@/lib/moeda";

/** "a partir de R$ 797/mês" na moeda do visitante. O número não passa pelo tradutor. */
export function Preco({ oferta, grande = false }: { oferta: Oferta; grande?: boolean }) {
  const { moeda } = useMoeda();
  const valor = oferta.valores[moeda];
  if (valor == null) {
    return (
      <span className={grande ? "preco preco--grande" : "preco"}>
        <span className="preco__valor preco__valor--consulta">Sob consulta</span>
      </span>
    );
  }
  return (
    <span className={grande ? "preco preco--grande" : "preco"}>
      <span className="preco__de">a partir de</span>{" "}
      <data className="preco__valor" value={valor} translate="no">
        {formatarPreco(valor, moeda)}
      </data>
      {oferta.unidade === "mes" ? "" : " "}
      <span className="preco__unidade">{UNIDADE_TEXTO[oferta.unidade]}</span>
    </span>
  );
}
