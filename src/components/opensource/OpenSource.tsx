import Image from "next/image";
import { ExternalArrow } from "@/components/ui/action-icons";
import { OPEN_SOURCE } from "@/lib/data";
import Section from "@/components/layout/Section";
import styles from "./contributions.module.css";

export default function OpenSource() {
  return (
    <Section
      id="open-source"
      title="Open source"
      action={
        <a
          href="https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAbhishek-Sonje+is%3Apublic+-user%3AAbhishek-Sonje"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 py-1 text-xs text-muted-foreground hover:text-foreground"
        >
          All contributions
          <ExternalArrow className="size-3.5" />
        </a>
      }
    >
      <ul className="divide-y">
        {OPEN_SOURCE.map((item) => (
          <li key={item.repo}>
            <a
              href={item.prUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.row}
            >
              <span
                aria-hidden="true"
                className={styles.key}
                data-brand={item.brand}
              >
                {item.logo ? (
                  <Image
                    src={item.logo}
                    width={40}
                    height={40}
                    alt=""
                    unoptimized
                  />
                ) : (
                  <svg viewBox="0 0 24 24" className="size-6">
                    <path
                      d="M12 2 22 12 12 22 2 12Z"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </span>
              <span className="text-sm font-semibold">{item.org}</span>
              <span className={styles.description}>{item.summary}</span>
              <ExternalArrow className="size-4 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
