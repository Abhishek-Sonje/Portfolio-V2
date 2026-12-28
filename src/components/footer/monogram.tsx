"use client";
import { useRef, useEffect } from "react";
import styles from "./Footer.module.css";

export function drawStrokes(node: Element) {
  return Array.from(node.querySelectorAll("path"), (path, i) => {
    path.getAnimations().forEach((animation) => animation.cancel());
    return path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: [530, 230, 580, 260][i],
      delay: [0, 460, 565, 1000][i],
      easing: "cubic-bezier(.38,.05,.28,1)",
      fill: "backwards",
    });
  });
}
export function Monogram() {
  const mark = useRef<SVGSVGElement>(null);
  function draw() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (mark.current && !mark.current.hasAttribute("data-inspected"))
      drawStrokes(mark.current);
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          draw();
          observer.disconnect();
        }
      },
      { threshold: 0.75 },
    );
    if (mark.current) observer.observe(mark.current);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={mark}
      aria-hidden="true"
      viewBox="0 0 146 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={styles.monogram}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") draw();
      }}
    >
      <path
        pathLength="1"
        d="M7 58 C2 68 17 59 33 38 S65 -1 58 15 C52 31 37 73 56 52 L68 39"
      />
      <path pathLength="1" d="M15 46 Q30 42 69 35" />
      <path
        pathLength="1"
        d="M101 20 C128 1 87 13 74 26 C60 41 126 32 102 49 C83 62 52 64 65 55 Q84 42 131 37"
      />
      <path pathLength="1" strokeWidth="1.65" d="M30 68 Q71 58 139 53" />
    </svg>
  );
}
