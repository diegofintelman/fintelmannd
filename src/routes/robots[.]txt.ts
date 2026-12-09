import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/data/empresa";

// Buscadores e IAs liberados de forma explícita (GEO). Content Signals: busca, resposta de IA e treino permitidos.
const ROBOS = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
];

const CORPO = [
  "# Fintelman Negócios Digitais. Guia para agentes: /llms.txt · servidor MCP: /mcp",
  "User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\nDisallow: /api/",
  ...ROBOS.map((r) => `User-agent: ${r}\nAllow: /\nDisallow: /api/`),
  `Sitemap: ${SITE_URL}/sitemap.xml`,
].join("\n\n");

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(`${CORPO}\n`, {
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
        }),
    },
  },
});
