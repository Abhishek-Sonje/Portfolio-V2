import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContentColumn from "@/components/layout/ContentColumn";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, SITE_NAME, SITE_URL, SEO_IDS } from "@/lib/seo";
import type { InternalArticle } from "@/types";
import styles from "./ArticlePage.module.css";

export default function ArticlePage({
  article,
  children,
}: {
  article: InternalArticle;
  children: ReactNode;
}) {
  const date = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <ContentColumn
      as="article"
      className="max-w-[46rem] pt-7 pb-14 sm:pt-10 sm:pb-20"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": absoluteUrl(article.href) + "#post",
          url: absoluteUrl(article.href),
          isPartOf: {
            "@type": "WebSite",
            "@id": SEO_IDS.website,
            url: SITE_URL,
            name: SITE_NAME,
          },
          inLanguage: "en",
          headline: article.title,
          description: article.subtitle,
          datePublished: article.date,
          mainEntityOfPage: absoluteUrl(article.href),
          image: [absoluteUrl(article.image), absoluteUrl(article.socialImage)],
          publisher: { "@id": SEO_IDS.person },
          author: {
            "@type": "Person",
            "@id": SEO_IDS.person,
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
      <header id="intro" className="scroll-mt-28">
        <Link
          href="/#articles"
          className="inline-flex items-center gap-2 py-2 text-sm font-medium text-link hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to blog
        </Link>
        <h1 className="mt-6 text-[clamp(1.75rem,8.4vw,2rem)] leading-[1.13] font-semibold tracking-[-0.04em] sm:text-[2.6rem]">
          {article.title}
        </h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground">
          {article.subtitle}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-b pb-7 text-sm max-[370px]:gap-x-2 max-[370px]:text-xs text-muted-foreground">
          <Link
            href="/"
            rel="author"
            className="font-medium text-foreground hover:underline"
          >
            {SITE_NAME}
          </Link>
          <time dateTime={article.date}>{date}</time>
          <span>{article.minutes} min read</span>
        </div>
      </header>
      <div className={styles.body}>{children}</div>
    </ContentColumn>
  );
}
