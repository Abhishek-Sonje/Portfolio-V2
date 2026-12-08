import { NAVIGATION } from "@/lib/data";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-3xl items-center justify-end border-b px-5 sm:px-8">
        <nav
          aria-label="Main navigation"
          className="flex items-center sm:gap-3"
        >
          {NAVIGATION.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-md px-1 py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-2 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 border-l sm:block"
          />
          <ThemeToggle />
        </nav>
        <ScrollProgress />
      </div>
    </header>
  );
}
