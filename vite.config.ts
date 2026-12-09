// @lovable.dev/vite-tanstack-config já inclui TanStack Start, React, Tailwind, tsconfig paths,
// nitro (build para Cloudflare) e o alias @. Não adicionar esses plugins de novo.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // src/server.ts envolve o servidor: agentes de IA, Raio-X, redirecionamentos e erros.
    server: { entry: "server" },
  },
  vite: {
    define: {
      // Data do build: lastmod do sitemap, dateModified do JSON-LD e Markdown para agentes.
      __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
    },
  },
});
