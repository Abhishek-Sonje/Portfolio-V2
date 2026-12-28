import styles from "./covers.module.css";
import { VOICE_AI, BENCHMARKING } from "@/lib/data";

export function CoverMotion({ href }: { href: string }) {
  if (href !== VOICE_AI.href && href !== BENCHMARKING.href) return null;
  const voice = href === VOICE_AI.href;
  return (
    <svg
      aria-hidden="true"
      className={styles.motion}
      viewBox="0 0 340 58"
      preserveAspectRatio="none"
      fill="none"
    >
      {voice ? (
        <g stroke="#225d4e" strokeLinecap="round">
          <path d="M0 29H340" opacity=".28" />
          <path
            className={styles.trace}
            pathLength="1"
            strokeWidth="2"
            d="M0 29H15l4-5 3 10 5-16 5 26 4-20 4 5h10l4-12 5 30 5-39 5 31 5-20 3 10h16l4-5 4 11 4-19 4 27 4-39 5 47 4-37 6 22 4-7h14l5-7 4 12 5-17 4 20 5-8h27l4-8 4 14 6-25 5 36 5-25 5 8h12l4-6 4 10 4-6 4 2H340"
          />
          <path
            className={styles.cut}
            stroke="#a74925"
            strokeWidth="2"
            d="M196 5v48"
          />
          <g className={styles.cut} fill="#a74925" stroke="none">
            <circle cx="196" cy="29" r="3" />
            <text x="205" y="12" fontSize="8" letterSpacing="1.2">
              CANCEL
            </text>
          </g>
        </g>
      ) : (
        <g strokeWidth="2" strokeLinecap="round">
          {["M36 15h232", "M36 37h159"].map((d, i) => (
            <g key={d} stroke={i ? "#9c5934" : "#222"}>
              <text
                x="17"
                y={i ? 41 : 19}
                fontSize="11"
                fill="#222"
                stroke="none"
              >
                {i ? "B" : "A"}
              </text>
              <path
                d={i ? "M36 37H315" : "M36 15H315"}
                opacity=".32"
                strokeWidth="1"
                strokeDasharray="1 5"
              />
              <path
                d={d}
                className={styles.trace}
                pathLength="1"
                style={{ animationDuration: i ? "900ms" : "1100ms" }}
              />
              <circle
                className={styles.finish}
                style={{ animationDelay: i ? "995ms" : "1195ms" }}
                cx={i ? 195 : 268}
                cy={i ? 37 : 15}
                r="3"
                fill="currentColor"
                strokeWidth="3"
              />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
