"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAVIGATION } from "@/lib/data";
import { ResumePreview } from "@/components/ui/resume-preview";
import styles from "./Navbar.module.css";

export function NavLinks() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>();
  const [preview, setPreview] = useState<string>();
  const selected = preview ?? active;

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("#intro,main section[id]"),
    );
    function track() {
      if (path.startsWith("/blog/")) {
        setActive("/#articles");
        return;
      }
      const section = sections.findLast(
        (item) => item.getBoundingClientRect().top <= 128,
      );
      setActive(section ? "/#" + section.id : undefined);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [path]);

  useEffect(() => {
    const root = nav.current;
    if (!root) return;
    const link = Array.from(root.querySelectorAll("a")).find(
      (a) => a.getAttribute("href") === selected,
    );
    if (!link) return;
    function align() {
      if (!root || !link) return;
      const center = link.offsetLeft + link.offsetWidth / 2;
      if (root.style.getPropertyValue("--center") === center + "px") return;
      root.dataset.direction =
        center > parseFloat(root.style.getPropertyValue("--center"))
          ? "right"
          : "left";
      root.style.setProperty("--center", center + "px");
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(root);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <nav
      ref={nav}
      aria-label="Main navigation"
      className={styles.links + " relative flex items-center gap-1 sm:gap-6"}
      onBlur={() => setPreview(undefined)}
      onPointerLeave={() => setPreview(undefined)}
    >
      {NAVIGATION.map((item) => {
        const link = (
          <a
            key={item.href}
            href={item.href}
            aria-current={active === item.href ? "location" : undefined}
            className="rounded-md px-1 py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:text-foreground sm:px-0 sm:text-sm"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setPreview(item.href);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible"))
                setPreview(item.href);
            }}
          >
            {item.label}
          </a>
        );
        return item.href.startsWith("/#") ? (
          link
        ) : (
          <ResumePreview key={item.href}>{link}</ResumePreview>
        );
      })}
      <span
        aria-hidden="true"
        className={styles.marker}
        data-visible={NAVIGATION.some((item) => item.href === selected)}
      />
    </nav>
  );
}
