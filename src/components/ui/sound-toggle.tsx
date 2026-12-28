"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useSoundPreference } from "@/hooks/use-sound-preference";
import { playInteractionClick } from "@/lib/interaction-sound";

export function SoundToggle() {
  const { enabled, setEnabled } = useSoundPreference();
  const bars = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const pulse = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      bars.current?.querySelectorAll("path").forEach((bar, i) => {
        bar.getAnimations().forEach((animation) => animation.cancel());
        bar.animate(
          {
            transform: [
              "scaleY(1)",
              "scaleY(" + (i === 1 ? 1.2 : 1.9) + ")",
              "scaleY(1)",
            ],
          },
          { duration: 240, delay: i * 34, easing: "ease-out" },
        );
      });
    };
    window.addEventListener("portfolio:sound", pulse);
    return () => window.removeEventListener("portfolio:sound", pulse);
  }, []);
  return (
    <Button
      variant="ghost"
      size="sm"
      data-sound="off"
      aria-label="Interface sounds"
      aria-pressed={enabled}
      onClick={() => {
        void playInteractionClick();
        setEnabled(!enabled);
      }}
      className="gap-1.5 px-2 text-xs"
    >
      <svg
        ref={bars}
        aria-hidden="true"
        viewBox="0 0 20 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        {[4, 7, 3].map((height, i) => (
          <path
            key={i}
            style={{ transformOrigin: "center" }}
            d={`M${4 + i * 6} ${10 - (enabled ? height : 1)}v${enabled ? 2 * height : 2}`}
          />
        ))}
        {!enabled && <line x1="4" y1="16" x2="16" y2="4" strokeWidth="1.6" />}
      </svg>
      <span className="hidden sm:inline">Interface sounds</span>
    </Button>
  );
}
