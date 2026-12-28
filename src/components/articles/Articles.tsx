import styles from "./covers.module.css";
import Image from "next/image";
import Link from "next/link";
import { ExternalArrow } from "@/components/ui/action-icons";
import { ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import { ARTICLES } from "@/lib/data";
import type { Article } from "@/types";

function ArticleCard({ article }: { article: Article }) {
  const external = article.kind === "external";
  const Arrow = external ? ExternalArrow : ArrowRight;
  return (
    <article className="min-w-0">
      <Link
        href={article.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={
          external
            ? `Read ${article.title} on ${article.publication} (opens in a new tab)`
            : `Read ${article.title}`
        }
        className={styles.page + " group/article block h-full rounded-xl"}
      >
        <div
          className={
            styles.sheet +
            " flex h-full flex-col overflow-hidden rounded-xl border bg-card"
          }
        >
          <Image
            src={article.image}
            quality={85}
            alt={article.imageAlt}
            width={1280}
            height={720}
            sizes="(min-width: 768px) 340px, (min-width: 640px) 45vw, 90vw"
            className="aspect-video w-full object-contain"
          />
          <div className="flex flex-1 flex-col p-4">
            <h3 className="font-semibold tracking-tight">{article.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {article.summary}
            </p>
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-link">
              <span className={styles.read}>
                {external ? `Read on ${article.publication}` : "Read article"}
              </span>
              <Arrow
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover/article:translate-x-0.5 group-focus-visible/article:translate-x-0.5 motion-reduce:transition-none"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function Articles() {
  return (
    <Section id="articles" title="Blog">
      <div className="grid gap-5 sm:grid-cols-2">
        {ARTICLES.map((article) => (
          <ArticleCard key={article.href} article={article} />
        ))}
      </div>
    </Section>
  );
}
