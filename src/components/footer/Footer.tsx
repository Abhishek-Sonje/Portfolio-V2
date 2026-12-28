import { ReturnArrow } from "@/components/ui/action-icons";
import { HERO, PROFILE } from "@/lib/data";
import { SoundToggle } from "@/components/ui/sound-toggle";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-5 pb-14 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4 text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {HERO.name}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <SoundToggle />
          <a
            href={PROFILE.source}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 hover:text-foreground"
          >
            View source
          </a>
          <a
            href="#intro"
            className="inline-flex items-center gap-1.5 py-2 hover:text-foreground"
          >
            Back to top
            <ReturnArrow />
          </a>
        </div>
      </div>
    </footer>
  );
}
