import { useId } from "react";
import styles from "./action-icons.module.css";

// The tail has its own pivot inside the circular cutout.
export function GithubMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
      <mask id={id}>
        <circle cx="12" cy="12" r="11.75" fill="white" />
        <path
          d="M8.8 24v-5q0-1.7 1-2.4C4 16 3.5 11 6 8q-.5-1.8.2-3.5 1.5-.1 3.6 1.3a12 12 0 0 1 4.5 0Q16 4.6 18 4.5q.6 2 .1 3.6c2.6 3 1.7 8-3.9 8.5q1 1 1 2.4v5"
          fill="black"
        />
        <path
          className={styles.tail}
          d="M10 19C5 21 6 17 3.5 16.5"
          fill="none"
          stroke="black"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </mask>
      <rect width="24" height="24" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}
