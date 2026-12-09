// Moeda do visitante, decidida só pela localização: o servidor lê o país (Cloudflare) em
// src/server.ts e manda no cabeçalho x-fn-moeda. Brasil vê reais, Europa vê euro, o resto do
// mundo vê dólar. Não existe seletor na tela: quem acessa do Brasil nunca vê outra moeda.
// As três moedas ficam no código para as IAs (JSON-LD, llms.txt, Markdown e MCP).
import { createContext, useContext, type ReactNode } from "react";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { COOKIE_MOEDA, ehMoeda, type Moeda } from "@/data/precos";

export const moedaInicial = createIsomorphicFn()
  .server((): Moeda => {
    const h = getRequestHeader("x-fn-moeda");
    return ehMoeda(h) ? h : "BRL";
  })
  .client((): Moeda => {
    // O loader da raiz roda no servidor; isto só vale se ele rodar de novo no navegador.
    const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_MOEDA}=([A-Z]{3})`))?.[1];
    return ehMoeda(m) ? m : "BRL";
  });

const MoedaContexto = createContext<Moeda>("BRL");

export function MoedaProvider({ inicial, children }: { inicial: Moeda; children: ReactNode }) {
  return <MoedaContexto.Provider value={inicial}>{children}</MoedaContexto.Provider>;
}

export function useMoeda(): { moeda: Moeda } {
  return { moeda: useContext(MoedaContexto) };
}
