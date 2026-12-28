import Image from "next/image";
import { TECHNOLOGIES } from "@/lib/technologies";
import { ToolPreview } from "./tool-preview";
import { PROJECTS, EXPERIENCE } from "@/lib/data";
import { ExternalArrow } from "@/components/ui/action-icons";

const aliases: Record<string, string> = {
  "Next.js 15+": "Next.js",
  "React.js": "React",
  "Google Gemini API": "Gemini",
  "Google Gemini AI": "Gemini",
  "Gemini 1.5 Pro": "Gemini",
};
const colors: Record<string, string> = {
  "React.js": "#149eca",
  TypeScript: "#3178c6",
  "Tailwind CSS": "#078ab2",
  "Node.js": "#509a36",
  Python: "#3978a4",
  Go: "#00a4c4",
  "Google Gemini API": "#5784ef",
  "Sanity CMS": "#ef473c",
  Docker: "#2477ed",
  Postman: "#ff6c37",
  Redis: "#d6352a",
  "Git / GitHub": "#e55538",
  MongoDB: "#25a45a",
  PostgreSQL: "#487cb0",
  "Anthropic Claude API": "#c96c48",
};
const normalize = (name: string) => aliases[name] ?? name;
import { cn } from "@/lib/utils";

export function TechnologyList({
  items,
  label,
  compact = false,
}: {
  items: string[];
  label: string;
  compact?: boolean;
}) {
  return (
    <ul
      aria-label={label}
      className={cn("flex flex-wrap items-center", compact ? "gap-1" : "gap-2")}
    >
      {items.map((name) => {
        const technology = TECHNOLOGIES[name];
        const Icon = technology?.icon;
        const usesTool = ({ stack }: { stack: string[] }) =>
          stack.some((item) => normalize(item) === normalize(name));
        const projects = PROJECTS.filter(usesTool);
        const companies = EXPERIENCE.filter(usesTool).map(
          (item) => item.company,
        );
        const hasLogo = Icon || technology?.logoSrc;
        return (
          <li key={name}>
            <ToolPreview
              name={name}
              icon={
                <span
                  style={{ "--brand": colors[name] } as React.CSSProperties}
                  role="img"
                  aria-label={name}
                  className={cn(
                    "inline-flex items-center justify-center rounded-md text-foreground hover:text-[var(--brand)] outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
                    compact ? "min-h-8 min-w-8" : "min-h-10 min-w-10",
                    !hasLogo &&
                      "border border-border px-2 text-xs text-muted-foreground",
                  )}
                >
                  {technology?.logoSrc ? (
                    <Image
                      src={technology.logoSrc}
                      alt=""
                      width={20}
                      height={20}
                      className={cn(
                        "size-5 object-contain",
                        technology.invertOnDark && "dark:invert",
                      )}
                    />
                  ) : Icon ? (
                    <Icon
                      aria-hidden="true"
                      className={compact ? "size-4" : "size-5"}
                    />
                  ) : (
                    <span aria-hidden="true">{name}</span>
                  )}
                </span>
              }
            >
              {projects.map((item) => (
                <a
                  key={item.title}
                  className="mt-2 flex items-center gap-2 rounded-md p-1 hover:bg-muted"
                  href={item.live ?? item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt=""
                    width={60}
                    height={34}
                    src={item.image}
                    className="rounded"
                  />
                  <span className="flex-1">
                    <span className="block font-medium">{item.title}</span>
                    <span className="text-muted-foreground">
                      {item.category}
                    </span>
                  </span>
                  <ExternalArrow className="size-3.5" />
                </a>
              ))}
              {companies.length > 0 && (
                <p className="mt-2 text-muted-foreground">
                  Used at {companies.join(" and ")}
                </p>
              )}
            </ToolPreview>
          </li>
        );
      })}
    </ul>
  );
}
