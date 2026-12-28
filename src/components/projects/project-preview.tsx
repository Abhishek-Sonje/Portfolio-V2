"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { paper, scenes, type SceneName } from "./project-scenes";
import {
  previewDuration as duration,
  previewDelay as hoverDelay,
} from "./preview-timing";
import styles from "./project-preview.module.css";

const motionQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function ProjectPreview({
  name,
  action,
}: {
  name: SceneName;
  action?: string;
}) {
  const layer = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [active, setActive] = useState(false);
  const [inspection, setInspection] = useState<number | null>(null);
  const value = inspection ?? progress;
  const visible = active || inspection !== null;
  useEffect(() => {
    const node = layer.current;
    if (!node) return;
    function seek(event: Event) {
      setInspection((event as CustomEvent<number | null>).detail);
    }
    node.addEventListener("portfolio:seek", seek);
    return () => node.removeEventListener("portfolio:seek", seek);
  }, []);

  useEffect(() => {
    // Listen on the whole card, including the text below the artwork.
    const surface = layer.current?.closest("article");
    if (!surface || !window.matchMedia) return;

    const motion = window.matchMedia(motionQuery);
    let frame = 0;
    let start = 0;
    let previous = 0;
    let position = 0;
    let target: number | null = null;
    let origin = 0;
    let inside = false;

    function advance(time: number) {
      frame = 0;
      if (!inside) return;
      const elapsed = time - start;
      if (elapsed < 0) {
        frame = requestAnimationFrame(advance);
        return;
      }
      // Play once until the visitor takes control. Smooth the seek independently of refresh rate.
      if (target === null) {
        position = Math.min(1, elapsed / duration);
      } else {
        position +=
          (target - position) *
          (1 - Math.exp(-Math.max(0, time - previous) / 55));
        if (Math.abs(target - position) < 0.001) position = target;
      }
      setActive(true);
      previous = time;
      setProgress(position);
      if (position !== (target ?? 1)) frame = requestAnimationFrame(advance);
    }

    function enter(event: PointerEvent) {
      if (inside || !motion.matches || event.pointerType === "touch") return;
      inside = true;
      origin = event.clientX;
      target = null;
      start = performance.now() + hoverDelay;
      previous = start;
      position = 0;
      frame = requestAnimationFrame(advance);
    }

    function seek(event: PointerEvent) {
      if (!inside || event.pointerType === "touch") return;
      if (performance.now() < start) {
        origin = event.clientX;
        return;
      }
      if (target === null && Math.abs(event.clientX - origin) < 12) return;
      const { left, width } = (
        event.currentTarget as HTMLElement
      ).getBoundingClientRect();
      if (!width) return;
      target = Math.max(
        0,
        Math.min(1, ((event.clientX - left) / width - 0.06) / 0.88),
      );
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(advance);
      }
    }

    function leave() {
      inside = false;
      cancelAnimationFrame(frame);
      frame = 0;
      setActive(false);
      if (!motion.matches) setProgress(null);
    }
    surface.addEventListener("pointerenter", enter);
    surface.addEventListener("pointermove", seek);
    surface.addEventListener("pointerleave", leave);
    surface.addEventListener("pointercancel", leave);
    motion.addEventListener("change", leave);
    return () => {
      cancelAnimationFrame(frame);
      surface.removeEventListener("pointerenter", enter);
      surface.removeEventListener("pointermove", seek);
      surface.removeEventListener("pointerleave", leave);
      surface.removeEventListener("pointercancel", leave);
      motion.removeEventListener("change", leave);
    };
  }, []);

  const Scene = scenes[name];
  return (
    <span
      ref={layer}
      aria-hidden="true"
      className={styles.preview}
      data-scene={name}
      data-active={visible}
      data-inspecting={inspection !== null}
      onTransitionEnd={(event) => {
        if (
          !visible &&
          event.target === event.currentTarget &&
          event.propertyName === "opacity"
        )
          setProgress(null);
      }}
      style={{ backgroundColor: paper[name] }}
    >
      {value !== null && (
        <>
          <svg className={styles.art} viewBox="0 0 480 270">
            <g transform="translate(240 114)">
              <Scene progress={value} />
            </g>
          </svg>
          <span className={styles.track}>
            <span className={styles.ticks} />
            <span className={styles.head} style={{ left: `${value * 100}%` }} />
          </span>
          {action && (
            <span className={styles.action}>
              {action}
              <ArrowUpRight size={15} />
            </span>
          )}
        </>
      )}
    </span>
  );
}
