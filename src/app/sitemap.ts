import type { MetadataRoute } from "next";
import { ARTICLES, HERO, PROJECTS } from "@/lib/data";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        absoluteUrl(HERO.avatarSrc),
        ...PROJECTS.map((project) => absoluteUrl(project.image)),
      ],
    },
    ...ARTICLES.filter((article) => article.kind === "internal").map(
      (article) => ({
        url: absoluteUrl(article.href),
        images: [absoluteUrl(article.socialImage)],
      }),
    ),
    {
      url: `${SITE_URL}/portfolio.md`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
