"use client";
import Image from "next/image";
import { useState } from "react";
import { HERO } from "@/lib/data";
import styles from "./portraits.module.css";

const photos = [HERO.avatarSrc, "/avatar1.webp", "/xProfile.webp"];
export function Portraits() {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState<number>();
  const current = hover ?? index;
  return (
    <button
      type="button"
      className={styles.stack}
      aria-label={
        "Next portrait of " +
        HERO.name +
        ", " +
        (current + 1) +
        " of " +
        photos.length
      }
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        const position = (event.clientX - box.left) / box.width;
        setHover(
          (index + (position < 0.33 ? 2 : position > 0.67 ? 1 : 0)) %
            photos.length,
        );
      }}
      onPointerLeave={() => setHover(undefined)}
      onClick={() => {
        setIndex((current + 1) % photos.length);
        setHover(undefined);
      }}
    >
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          quality={85}
          alt={i === current ? HERO.name : ""}
          width={80}
          height={80}
          preload={i === 0}
          data-depth={(i - current + 3) % 3}
          draggable={false}
        />
      ))}
    </button>
  );
}
