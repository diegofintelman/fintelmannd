import { createFileRoute } from "@tanstack/react-router";
import { ATUALIZADO_EM, SITE_URL } from "@/data/empresa";
import { SERVICOS } from "@/data/servicos";
import { ARTIGOS } from "@/data/blog";

type Pagina = { caminho: string; prioridade: string; data?: string; imagens?: ReadonlyArray<readonly [string, string]> };

const PAGINAS: Pagina[] = [
  {
    caminho: "/",
    prioridade: "1.0",
    imagens: [
      ["/og/fintelman-2026-12.jpg", "Fintelman Negócios Digitais: estrutura digital para aquisição, autoridade e crescimento"],
      ["/img/diego-recorte-940.webp", "Diego Fintelman, fundador da Fintelman Negócios Digitais"],
      ["/img/gabriela-fintelman.webp", "Gabriela Fintelman, sócia da Fintelman Negócios Digitais"],
    ],
  },
  { caminho: "/quem-somos", prioridade: "0.8" },
  { caminho: "/problema-que-resolvemos", prioridade: "0.8" },
  { caminho: "/servicos", prioridade: "0.9" },
  ...SERVICOS.map((s): Pagina => ({ caminho: `/servicos/${s.slug}`, prioridade: "0.9" })),
  { caminho: "/portfolio-de-sites", prioridade: "0.8" },
  { caminho: "/portfolio-de-trafego", prioridade: "0.8" },
  { caminho: "/raio-x", prioridade: "0.7" },
  { caminho: "/internacional", prioridade: "0.7" },
  { caminho: "/blog", prioridade: "0.6" },
  ...ARTIGOS.map((a): Pagina => ({ caminho: `/blog/${a.slug}`, prioridade: "0.6", data: a.atualizado })),
  { caminho: "/contato", prioridade: "0.7" },
  { caminho: "/politica-de-privacidade", prioridade: "0.2" },
];

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = PAGINAS.map((p) => {
          const imagens = (p.imagens ?? [])
            .map(
              ([src, titulo]) =>
                `    <image:image>\n      <image:loc>${SITE_URL}${src}</image:loc>\n      <image:title>${esc(titulo)}</image:title>\n    </image:image>\n`,
            )
            .join("");
          return `  <url>\n    <loc>${SITE_URL}${p.caminho}</loc>\n    <lastmod>${p.data ?? ATUALIZADO_EM}</lastmod>\n    <priority>${p.prioridade}</priority>\n${imagens}  </url>`;
        }).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
