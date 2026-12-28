import type { MetadataRoute } from "next";
import { ARTICLES, HERO, PROJECTS } from "@/lib/data";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      images: [
        absoluteUrl(HERO.avatarSrc),
        ...PROJECTS.map((project) => absoluteUrl(project.image)),
        ...ARTICLES.map((article) => absoluteUrl(article.image)),
      ],
    },
    ...ARTICLES.filter((article) => article.kind === "internal").map(
      (article) => ({
        url: absoluteUrl(article.href),
        images: [absoluteUrl(article.image), absoluteUrl(article.socialImage)],
      }),
    ),
  ];
}
