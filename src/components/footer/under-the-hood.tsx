"use client";

import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { CodeXml, Pause, Play, RotateCcw, X } from "lucide-react";
import { previewDuration, previewDelay } from "../projects/preview-timing";
import { drawStrokes } from "./monogram";
import styles from "./inspector.module.css";

const samples = [
  ...[
    [
      "chalk",
      "ChalkAI",
      "The cursor follows the same SVG path that draws the bulb.",
    ],
    [
      "peek",
      "Peek",
      "Six spoken words divide the timeline into six equal beats.",
    ],
    ["archie", "Archie CLI", "Three sheets separate along one vertical axis."],
    [
      "octo",
      "Octo",
      "The second terminal echoes each character one beat later.",
    ],
  ].map(([name, label, note]) => ({
    selector: '[data-scene="' + name + '"]',
    label,
    note,
    duration: previewDuration,
  })),
  {
    selector: '[data-brand="livekit"]',
    label: "Project mark",
    note: "Perspective turns a flat logo into a raised key. The top edge catches the light.",
    duration: 230,
  },
  {
    selector: "#contact > svg",
    label: "Monogram",
    note: "Four overlapping pen strokes trace the initials. Each path has a normalized length of one.",
    duration: 1260,
  },
];

function inspect(node: HTMLElement, duration: number) {
  const animations: Animation[] = [];
  const project = node.hasAttribute("data-scene");
  if (node.hasAttribute("data-brand")) {
    const transform = getComputedStyle(node).getPropertyValue("--lift").trim();
    animations.push(
      node.animate([{ transform: "none" }, { transform }], {
        duration,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "both",
      }),
    );
  } else if (!project) {
    animations.push(...drawStrokes(node));
  }
  for (const animation of animations) animation.pause();
  function seek(detail: number | null) {
    if (project)
      node.dispatchEvent(new CustomEvent("portfolio:seek", { detail }));
    for (const animation of animations) {
      if (detail === null) animation.cancel();
      else animation.currentTime = detail * duration;
    }
  }
  return seek;
}

export function UnderTheHood() {
  return usePathname() === "/" ? <InspectorTrigger /> : null;
}
function InspectorTrigger() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
    trigger.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="p-2 hover:text-foreground"
        aria-label="Under the hood"
        aria-expanded={open}
        title="Under the hood"
        onClick={() => setOpen(!open)}
      >
        <CodeXml size={16} />
      </button>
      {open && <Inspector close={close} />}
    </>
  );
}

function Inspector({ close }: { close: () => void }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState(0.72);
  const [playing, setPlaying] = useState(false);
  const sample = samples[index];
  const dock = useRef<HTMLDivElement>(null);
  const seek = useRef<((p: number | null) => void) | null>(null);
  const start = useRef(0);

  useEffect(() => {
    dock.current?.focus({ preventScroll: true });
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [close]);

  useEffect(() => {
    const node = document.querySelector<HTMLElement>(sample.selector);
    if (!node) return;
    const frame = node.hasAttribute("data-scene")
      ? (node.closest("article") ?? node)
      : node;
    const rect = frame.getBoundingClientRect();
    const top =
      window.scrollY +
      rect.top -
      (window.innerHeight - (dock.current?.offsetHeight ?? 0) - rect.height) /
        2;
    const heading = node.closest("section")?.getBoundingClientRect();
    const alignHeading =
      heading &&
      rect.bottom - heading.top + 90 + (dock.current?.offsetHeight ?? 0) <
        window.innerHeight;
    window.scrollTo({
      top: alignHeading ? window.scrollY + heading.top - 60 : top - 16,
      behavior: "instant",
    });
    frame.setAttribute("data-inspected", "");
    frame.classList.add(styles.target);
    seek.current = inspect(node, sample.duration);
    return () => {
      frame.removeAttribute("data-inspected");
      frame.classList.remove(styles.target);
      seek.current?.(null);
    };
  }, [sample]);
  useEffect(() => {
    seek.current?.(value);
  }, [sample, value]);

  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const from = start.current;
    const then = performance.now();
    function tick(time: number) {
      const next = Math.min(
        1,
        from + Math.max(0, time - then) / sample.duration,
      );
      setValue(next);
      if (next === 1) setPlaying(false);
      else id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, sample]);

  const Icon = playing ? Pause : value === 1 ? RotateCcw : Play;
  const isKey = sample.selector.includes("data-brand");
  const isPen = sample.label === "Monogram";
  return (
    <div
      ref={dock}
      className={styles.dock}
      role="region"
      aria-label="Motion inspector"
      tabIndex={-1}
    >
      <div className="flex items-center gap-2">
        <span className="font-semibold tracking-tight">Under the hood</span>
        <select
          className="ml-auto min-w-0 rounded-md bg-muted px-2 py-1.5"
          aria-label="Interaction"
          value={index}
          onChange={(e) => {
            setPlaying(false);
            setValue(0.72);
            setIndex(Number(e.target.value));
          }}
        >
          {samples.map((s, i) => (
            <option key={s.label} value={i}>
              {s.label}
            </option>
          ))}
        </select>
        <button aria-label="Close inspector" onClick={close}>
          <X size={16} />
        </button>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        {sample.note}
      </p>
      <div className="mt-2 flex items-center gap-3">
        <button
          aria-label={playing ? "Pause" : value === 1 ? "Replay" : "Play"}
          onClick={() => {
            start.current = value === 1 ? 0 : value;
            setPlaying(!playing);
          }}
        >
          <Icon size={15} />
        </button>
        <input
          className="min-w-0 flex-1 cursor-ew-resize accent-link"
          type="range"
          min="0"
          max="1000"
          value={Math.round(value * 1000)}
          aria-label="Animation progress"
          aria-valuetext={Math.round(value * 100) + "%"}
          onChange={(e) => {
            setPlaying(false);
            setValue(Number(e.target.value) / 1000);
          }}
        />
        <span className="w-24 text-right font-mono text-[11px] tabular-nums">
          {Math.round(value * sample.duration)} / {sample.duration} ms
        </span>
      </div>
      <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-link">
        <svg
          width="36"
          height="18"
          viewBox="0 0 36 18"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            d={
              isKey
                ? "M1 17C8 4 8 14 35 1"
                : isPen
                  ? "M1 17C14 16 11 3 35 1"
                  : "M1 17L35 1"
            }
          />
          <path opacity=".6" d={`M${1 + 34 * value} 0v18`} />
        </svg>
        {isKey
          ? "cubic-bezier(.2, .8, .2, 1)"
          : isPen
            ? "cubic-bezier(.38, .05, .28, 1)"
            : "Linear playback · " + previewDelay + " ms hover delay"}
      </div>
    </div>
  );
}
