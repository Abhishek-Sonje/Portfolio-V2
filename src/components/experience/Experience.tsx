import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./Experience.module.css";
import { EXPERIENCE } from "@/lib/data";
import Section from "@/components/layout/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Accordion type="single" collapsible>
        {EXPERIENCE.map((item) => (
          <AccordionItem key={item.company} value={item.company}>
            <AccordionTrigger className="my-1 px-2 py-3">
              <span className="flex min-w-0 flex-1 items-center gap-4">
                {item.logo ? (
                  <Image
                    src={item.logo}
                    alt=""
                    width={36}
                    height={36}
                    className="mx-1 shrink-0 dark:invert"
                  />
                ) : (
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <span
                      className="text-base font-semibold"
                      aria-hidden="true"
                    >
                      {item.company[0]}
                    </span>
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span>
                    <span className="block text-sm font-semibold">
                      {item.company}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {item.role}
                    </span>
                  </span>
                  <span className="text-xs leading-6 text-muted-foreground sm:text-right">
                    <span className="block font-mono tabular-nums">
                      {item.period}
                    </span>
                    <span className="hidden sm:block">{item.type}</span>
                  </span>
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-2 sm:pl-17">
              <ul
                className={
                  styles.points +
                  " list-disc space-y-2 pl-4 leading-6 text-muted-foreground"
                }
              >
                {item.points.map((point, i) => (
                  <li key={point} style={{ "--line": i } as CSSProperties}>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-6 text-muted-foreground">
                {item.stack.join(" · ")}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
