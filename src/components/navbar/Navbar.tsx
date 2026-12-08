import { NAVIGATION } from "@/lib/data";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30">
      <div
        aria-hidden="true"
        className={`${styles.glass} pointer-events-none absolute inset-0 -z-10 bg-background/80 backdrop-blur-xl backdrop-saturate-150`}
      />
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-2 px-5 sm:px-8">
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 sm:gap-6"
        >
          {NAVIGATION.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-0 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
