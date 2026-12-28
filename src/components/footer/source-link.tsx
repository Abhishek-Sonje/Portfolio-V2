import { PROFILE } from "@/lib/data";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import styles from "./Footer.module.css";

export function SourceLink() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={PROFILE.source}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 hover:text-foreground"
        >
          View source
        </a>
      </TooltipTrigger>
      <TooltipContent
        collisionPadding={16}
        sideOffset={10}
        className="overflow-hidden rounded-xl border bg-card p-0 text-foreground shadow-lg"
      >
        <svg aria-hidden="true" width="222" height="146" viewBox="0 0 222 146">
          {["Layout", "Type", "Motion"].map((label, i) => (
            <g key={label} transform={`translate(76 ${109 - i * 36})`}>
              <g
                className={styles.plane}
                style={
                  { "--offset": (i - 1) * 30 + "px" } as React.CSSProperties
                }
              >
                <g
                  transform="matrix(1 .5 -1 .5 0 0)"
                  fill="var(--card)"
                  stroke="var(--link)"
                >
                  <rect x="-35" y="-24" width="70" height="48" rx="4" />
                  {i === 0 ? (
                    <g fill="var(--muted)">
                      <rect x="-28" y="-16" width="25" height="32" rx="2" />
                      <rect x="3" y="-16" width="25" height="32" rx="2" />
                    </g>
                  ) : i === 1 ? (
                    <text
                      x="-20"
                      y="10"
                      fontFamily="Georgia,serif"
                      fontSize="32"
                      stroke="none"
                      fill="var(--foreground)"
                    >
                      Aa
                    </text>
                  ) : (
                    <>
                      <path d="M-24 14C-15-10-22-14 25-14" />
                      <circle cx="-9" cy="-8" r="4" fill="var(--link)" />
                    </>
                  )}
                </g>
                <path
                  d="M56 0h14"
                  stroke="var(--muted-foreground)"
                  strokeDasharray="2 3"
                />
                <text x="79" y="4" fill="currentColor" fontSize="11">
                  {label}
                </text>
              </g>
            </g>
          ))}
        </svg>
        <span className="sr-only">Portfolio source on GitHub</span>
      </TooltipContent>
    </Tooltip>
  );
}
