import { Link } from "@tanstack/react-router";

/** Emblema do xadrez + nome em texto (traduzível só no que deve: o nome não se traduz). */
export function Marca({ compacta = false }: { compacta?: boolean }) {
  return (
    <Link to="/" className="marca" aria-label="Fintelman Negócios Digitais, página inicial">
      <img src="/img/emblema-160.webp" alt="" width={36} height={37} className="marca__emblema" />
      <span className="marca__texto" translate="no">
        <span className="marca__nome">Fintelman</span>
        {!compacta && <span className="marca__sub">Negócios Digitais</span>}
      </span>
    </Link>
  );
}
