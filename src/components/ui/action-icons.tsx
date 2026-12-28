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
  return (
    <svg {...stroke} className={styles.mail}>
      <rect x="2" y="5" width="20" height="15" rx="3" />
      <path d="M3 7 11 13 Q12 13.7 13 13 L21 7" />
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
