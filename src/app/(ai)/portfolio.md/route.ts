import { getPortfolioMarkdown, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(getPortfolioMarkdown(), {
    headers: {
      Link: `<${SITE_URL}/>; rel="canonical"`,
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
