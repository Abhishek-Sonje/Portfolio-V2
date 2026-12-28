"use client";

import { useId, useRef, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import styles from "./eclipse.module.css";
import { useSoundPreference } from "@/hooks/use-sound-preference";
import { playThemeDrop } from "@/lib/theme-sound";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const THEME_REVEAL_DURATION = 420;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: soundEnabled } = useSoundPreference();
  const mask = useId();
  const transitioning = useRef(false);

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    if (transitioning.current) return;
    if (soundEnabled) void playThemeDrop();
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const change = () => setTheme(nextTheme);
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      change();
      return;
    }
    const { x, y, width, height } = event.currentTarget.getBoundingClientRect();
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.hypot(
      Math.max(centerX, innerWidth - centerX),
      Math.max(centerY, innerHeight - centerY),
    );
    transitioning.current = true;
    try {
      const transition = document.startViewTransition(() => flushSync(change));
      await transition.ready;
      await document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${centerX}px ${centerY}px)`,
            `circle(${radius}px at ${centerX}px ${centerY}px)`,
          ],
        },
        {
          duration: THEME_REVEAL_DURATION,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ).finished;
    } catch {
      change();
    } finally {
      transitioning.current = false;
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          data-sound="off"
          onClick={toggleTheme}
          aria-label="Toggle light and dark theme"
          className={styles.eclipse}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          >
            <mask id={mask} stroke="none">
              <rect width="24" height="24" fill="white" />
              <circle
                className={styles.shadow}
                cx="12"
                cy="12"
                r="8.5"
                fill="black"
              />
            </mask>
            <g mask={`url(#${mask})`}>
              <circle
                className={styles.disc}
                cx="12"
                cy="12"
                r="9"
                fill="currentColor"
                stroke="none"
              />
            </g>
            <path
              className={styles.rays}
              d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"
            />
          </svg>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Switch theme</TooltipContent>
    </Tooltip>
  );
}
