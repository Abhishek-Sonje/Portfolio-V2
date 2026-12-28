import { ReturnArrow } from "@/components/ui/action-icons";
import { FOOTER_QUOTE, HERO, PROFILE } from "@/lib/data";
import { SoundToggle } from "@/components/ui/sound-toggle";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-5 pb-14 sm:px-8">
      <figure
        className={`${styles.quote} overflow-hidden rounded-lg border px-5 py-8 font-mono italic sm:px-6 sm:py-10`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-3 -z-10 font-serif text-[9rem] leading-none font-bold text-muted-foreground/15 not-italic select-none sm:text-[12rem]"
        >
          “
        </span>
        <blockquote className="text-sm leading-relaxed font-medium sm:text-lg">
          “{FOOTER_QUOTE.text}”
        </blockquote>
        <figcaption className="mt-2 text-right text-xs text-muted-foreground sm:text-sm">
          {FOOTER_QUOTE.author}
        </figcaption>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {HERO.name}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <SoundToggle />
          <a
            href={PROFILE.source}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 hover:text-foreground"
          >
            View source
          </a>
          <a
            href="#intro"
            className="inline-flex items-center gap-1.5 py-2 hover:text-foreground"
          >
            Back to top
            <ReturnArrow />
          </a>
        </div>
      </div>
    </footer>
  );
}
