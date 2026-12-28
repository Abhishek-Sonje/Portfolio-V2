"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { GithubMark } from "@/components/ui/github-mark";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HERO, SOCIAL_LINKS } from "@/lib/data";
import {
  SocialProfilePreview,
  useGitHubContributions,
} from "@/components/hero/social-profile-preview";
import { buttonVariants } from "@/components/ui/button";

const icons = { github: GithubMark, linkedin: FaLinkedinIn, x: FaXTwitter };
const EASE = [0.22, 1, 0.36, 1] as const;
type Selection = {
  index: number;
  x: number;
  origin: number;
  direction: number;
  input: "pointer" | "keyboard";
};

export function SocialLinks() {
  const previewId = useId();
  const groupRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<(HTMLAnchorElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [selection, setSelection] = useState<Selection | null>(null);
  const reducedMotion = useReducedMotion();
  const social = selection ? SOCIAL_LINKS[selection.index] : null;
  const githubActivity = useGitHubContributions(social?.icon === "github");
  const animate = !reducedMotion && selection?.input === "pointer";
  const cancelTimer = useCallback(() => clearTimeout(timer.current), []);
  const close = useCallback(() => {
    clearTimeout(timer.current);
    setSelection(null);
  }, []);

  const placement = useCallback((index: number) => {
    const group = groupRef.current?.getBoundingClientRect();
    const trigger = triggers.current[index]?.getBoundingClientRect();
    if (!group || !trigger) return { x: 0, origin: 50 };
    const width = Math.min(
      SOCIAL_LINKS[index].icon === "github" ? 384 : 320,
      window.innerWidth - 32,
    );
    const center = trigger.left + trigger.width / 2;
    const left = Math.max(
      16,
      Math.min(center - width / 2, window.innerWidth - width - 16),
    );
    return { x: left - group.left, origin: ((center - left) / width) * 100 };
  }, []);

  function show(index: number, input: Selection["input"]) {
    cancelTimer();
    const position = placement(index);
    setSelection((current) => ({
      index,
      ...position,
      input,
      direction: current
        ? Math.sign(index - current.index) || current.direction
        : 1,
    }));
  }

  function hover(index: number, pointerType: string) {
    if (pointerType !== "mouse") return;
    cancelTimer();
    if (selection) show(index, "pointer");
    else timer.current = setTimeout(() => show(index, "pointer"), 160);
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!groupRef.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    function resize() {
      setSelection((current) =>
        current ? { ...current, ...placement(current.index) } : null,
      );
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      cancelTimer();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [cancelTimer, close, placement]);

  return (
    <div
      ref={groupRef}
      className="relative flex items-center gap-0.5"
      onPointerEnter={cancelTimer}
      onPointerLeave={() => {
        cancelTimer();
        timer.current = setTimeout(close, 180);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) close();
      }}
    >
      {SOCIAL_LINKS.map((item, index) => {
        const Icon = icons[item.icon];
        return (
          <a
            key={item.icon}
            ref={(node) => {
              triggers.current[index] = node;
            }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.label} profile`}
            aria-haspopup="dialog"
            aria-expanded={selection?.index === index}
            aria-controls={selection?.index === index ? previewId : undefined}
            className={buttonVariants({ variant: "ghost", size: "icon" })}
            onPointerEnter={(event) => hover(index, event.pointerType)}
            onFocus={(event) =>
              show(
                index,
                event.currentTarget.matches(":focus-visible")
                  ? "keyboard"
                  : "pointer",
              )
            }
          >
            <Icon />
          </a>
        );
      })}
      <AnimatePresence>
        {selection && social && (
          <motion.div
            key="social-preview"
            className={`absolute bottom-full left-0 z-50 mb-2.5 max-w-[calc(100vw-2rem)] ${social.icon === "github" ? "w-96" : "w-80"}`}
            initial={{ x: selection.x }}
            animate={{ x: selection.x }}
            exit={{ opacity: 0, transition: { duration: animate ? 0.1 : 0 } }}
            transition={{
              type: "spring",
              duration: animate ? 0.28 : 0,
              bounce: 0,
            }}
            onPointerEnter={cancelTimer}
          >
            <motion.div
              id={previewId}
              role="dialog"
              aria-label={`${HERO.name} on ${social.label}`}
              layout={animate}
              className="relative overflow-hidden border bg-card text-foreground outline-none"
              style={{
                borderRadius: 12,
                transformOrigin: `${selection.origin}% 100%`,
              }}
              initial={animate ? { opacity: 0, scale: 0.96, y: 8 } : false}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: animate ? 0.2 : 0,
                ease: EASE,
                layout: {
                  type: "spring",
                  duration: animate ? 0.28 : 0,
                  bounce: 0,
                },
              }}
            >
              <AnimatePresence
                initial={false}
                mode="popLayout"
                custom={selection.direction}
              >
                <motion.div
                  key={social.icon}
                  layout={animate ? "position" : false}
                  custom={selection.direction}
                  variants={{
                    enter: (direction: number) => ({
                      x: animate ? direction * 64 : 0,
                      opacity: 0,
                    }),
                    center: { x: 0, opacity: 1 },
                    exit: (direction: number) => ({
                      x: animate ? direction * -64 : 0,
                      opacity: 0,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: animate ? 0.22 : 0, ease: EASE }}
                >
                  <SocialProfilePreview
                    social={social}
                    githubActivity={githubActivity}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
