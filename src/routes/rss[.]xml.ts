import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/data/empresa";
import { ARTIGOS } from "@/data/blog";

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () => {
        const artigos = [...ARTIGOS].sort((a, b) => b.publicado.localeCompare(a.publicado));
        const itens = artigos
          .map((a) => {
            const url = `${SITE_URL}/blog/${a.slug}`;
            return `    <item>\n      <title>${esc(a.titulo)}</title>\n      <link>${url}</link>\n      <guid isPermaLink="true">${url}</guid>\n      <description>${esc(a.descricao)}</description>\n      <pubDate>${new Date(`${a.publicado}T12:00:00Z`).toUTCString()}</pubDate>\n      <author>contato@fintelmannd.com.br (Diego Fintelman)</author>\n    </item>`;
          })
          .join("\n");
        const ultima = artigos[0]?.atualizado ?? "2026-12-08";
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Blog da Fintelman</title>\n    <link>${SITE_URL}/blog</link>\n    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n    <description>Google, IAs, sites e anúncios explicados sem enrolação.</description>\n    <language>pt-BR</language>\n    <lastBuildDate>${new Date(`${ultima}T12:00:00Z`).toUTCString()}</lastBuildDate>\n${itens}\n  </channel>\n</rss>\n`;
        return new Response(xml, {
          headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
