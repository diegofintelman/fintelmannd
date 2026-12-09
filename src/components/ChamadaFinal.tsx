import { Link } from "@tanstack/react-router";
import { whatsappUrl } from "@/data/empresa";
import { IconeWhatsApp } from "./BotaoWhatsApp";

export function ChamadaFinal({
  titulo = "Comece pelo diagnóstico",
  texto = "Uma conversa pelo Google Meet e uma análise do que a sua empresa já tem: site, perfil no Google, anúncios e medição. Você sai com as prioridades em ordem, contratando ou não.",
  origem = "chamada-final",
}: {
  titulo?: string;
  texto?: string;
  origem?: string;
}) {
  return (
    <section className="chamada" data-origem={origem}>
      <div className="container chamada__caixa revelar">
        <p className="sobretitulo">Próximo passo</p>
        <h2 className="titulo-1">{titulo}</h2>
        <p className="chamada__texto">{texto}</p>
        <div className="botoes">
          <Link to="/contato" className="botao" data-evento="cta_diagnostico_click">
            Pedir diagnóstico gratuito
          </Link>
          <a className="botao botao--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener">
            <IconeWhatsApp /> Conversar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
