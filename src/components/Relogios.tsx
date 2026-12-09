import { useEffect, useState } from "react";

const CIDADES = [
  { nome: "Tatuí (SP)", fuso: "America/Sao_Paulo" },
  { nome: "Nova York · Miami", fuso: "America/New_York" },
  { nome: "Lisboa", fuso: "Europe/Lisbon" },
] as const;

function hora(fuso: string) {
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: fuso }).format(new Date());
}

/** Horário agora em cada praça. No servidor sai "--:--"; o navegador preenche (sem erro de hidratação). */
export function Relogios() {
  const [agora, setAgora] = useState<string[] | null>(null);
  useEffect(() => {
    const atualizar = () => setAgora(CIDADES.map((c) => hora(c.fuso)));
    atualizar();
    const id = window.setInterval(atualizar, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="fusos">
      {CIDADES.map((c, i) => (
        <div key={c.fuso} className="fuso">
          <span className="fuso__cidade">{c.nome}</span>
          <time className="fuso__hora" translate="no">
            {agora?.[i] ?? "--:--"}
          </time>
        </div>
      ))}
    </div>
  );
}
