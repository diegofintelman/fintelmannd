import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

/** Campo da home que leva para /raio-x já com o endereço. Sem JS, o form faz GET normal. */
export function RaioXMini() {
  const navegar = useNavigate();
  const [url, setUrl] = useState("");
  return (
    <form
      className="raio-mini"
      action="/raio-x"
      method="get"
      onSubmit={(e) => {
        e.preventDefault();
        if (!url.trim()) return;
        void navegar({ to: "/raio-x", search: { url: url.trim() } });
      }}
    >
      <label htmlFor="raio-mini-url" className="visualmente-oculto">
        Endereço do seu site
      </label>
      <input
        id="raio-mini-url"
        name="url"
        type="text"
        inputMode="url"
        autoComplete="url"
        placeholder="suaempresa.com.br"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      <button type="submit" className="botao">
        Analisar meu site
      </button>
    </form>
  );
}
