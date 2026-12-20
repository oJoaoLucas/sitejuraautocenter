import type { MetadataRoute } from "next";

// Export estático (Cloudflare Pages) exige rota estática explícita aqui.
export const dynamic = "force-static";

/* 20/12/2026: o robots gerenciado do Cloudflare ("Bot Preference Sync") foi desligado porque
   deixava o arquivo inválido pro Google. Os robôs que só coletam texto pra TREINAR IA continuam
   barrados aqui. Os de busca e de resposta (Google, Bing, ChatGPT Search, Perplexity, Claude Search,
   Gemini) podem ler: ajudam o Jura a aparecer quando alguém pergunta por oficina em Araras. */
const soTreino = [
  "GPTBot", "CCBot", "ClaudeBot", "anthropic-ai", "Bytespider", "meta-externalagent",
  "Applebot-Extended", "Amazonbot", "cohere-ai", "Diffbot", "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: soTreino, disallow: "/" },
    ],
    sitemap: "https://juraautocenter.com.br/sitemap.xml",
  };
}
