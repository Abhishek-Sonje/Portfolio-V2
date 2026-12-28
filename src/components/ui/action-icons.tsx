import { useId } from "react";
import styles from "./action-icons.module.css";

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function Envelope() {
  const pocket = useId();
  return (
    <svg {...stroke} className={styles.mail}>
      <defs>
        <clipPath id={pocket}>
          <path d="M2 0H22V5L13.5 11Q12 12 10.5 11L2 5Z" />
        </clipPath>
      </defs>
      <g className={styles.envelope}>
        <path className={styles.seam} d="M2 7Q2 5 4 5H20Q22 5 22 7" />
        <path className={styles.flap} d="M2 7L10.5 13Q12 14 13.5 13L22 7" />
        <g clipPath={`url(#${pocket})`}>
          <g className={styles.letter} stroke="none">
            <rect
              x="5"
              y="4.5"
              width="14"
              height="13"
              rx="1.5"
              fill="currentColor"
            />
            <path
              d="M8.5 8H15.5M8.5 11H13"
              stroke="var(--primary)"
              strokeWidth="1.4"
            />
          </g>
        </g>
        <path d="M2 7V18Q2 20 4 20H20Q22 20 22 18V7L13.5 13Q12 14 10.5 13Z" />
      </g>
    </svg>
  );
}

export function ExternalArrow({ className = "" }: { className?: string }) {
  return (
    <svg {...stroke} className={styles.external + " " + className}>
      <g>
        <path d="M5 19 19 5M5 5h14v14" />
        <path transform="translate(-22 22)" d="M5 19 19 5M5 5h14v14" />
      </g>
    </svg>
  );
}

export function Sheets({ copied }: { copied: boolean }) {
  return (
    <svg {...stroke} className={styles.sheets} data-copied={copied}>
      <g>
        <path d="M15 6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />
        <rect x="9" y="9" width="13" height="13" rx="2" />
      </g>
      <path pathLength="1" d="m4 12 5 5L20 6" />
    </svg>
  );
}
export function ReturnArrow() {
  return (
    <svg {...stroke} className={styles.back}>
      <path d="M12 21V4M4 12l8-8 8 8" />
    </svg>
  );
}
