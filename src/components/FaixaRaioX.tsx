import { RaioXMini } from "./RaioXMini";

/** Chamada para o Raio-X gratuito: campo de endereço que leva para /raio-x já analisando. */
export function FaixaRaioX({
  titulo = "Como o Google e as IAs enxergam o seu site?",
  texto = "Cole o endereço e veja a nota de 0 a 100 em poucos segundos, com os pontos que estão custando visitas e contatos. Gratuito.",
}: {
  titulo?: string;
  texto?: string;
}) {
  return (
    <div className="faixa-raio revelar" data-origem="faixa-raio-x">
      <div>
        <p className="sobretitulo">Raio-X gratuito</p>
        <h2 className="titulo-2">{titulo}</h2>
        <p>{texto}</p>
      </div>
      <RaioXMini />
    </div>
  );
}
