import { ARTICLES } from "@/lib/data";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function xml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function GET() {
  const items = ARTICLES.filter((article) => article.kind === "internal")
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((article) => {
      const url = xml(absoluteUrl(article.href));
      return `    <item>
      <title>${xml(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${xml(article.subtitle)}</description>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
    </item>`;
    });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(SITE_NAME)} — Engineering notes</title>
    <link>${SITE_URL}/#articles</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Articles on voice AI, developer tools and open source by ${xml(SITE_NAME)}.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>`;
  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
