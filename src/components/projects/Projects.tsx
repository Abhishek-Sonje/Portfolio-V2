import { ExternalArrow } from "@/components/ui/action-icons";
import { GithubMark } from "@/components/ui/github-mark";
import { PROJECTS, PROFILE } from "@/lib/data";
import Section from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Project } from "@/types";
import { ProjectMedia } from "@/components/projects/project-media";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    {
      href: project.github,
      label: `Source code for ${project.title}`,
      icon: GithubMark,
    },
    {
      href: project.live,
      label: `Live site for ${project.title}`,
      icon: ExternalArrow,
    },
  ];

  return (
    <div className="flex items-center gap-1">
      {links.map(
        ({ href, label, icon: Icon }) =>
          href && (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "icon",
                    className:
                      "group focus-visible:bg-accent focus-visible:text-foreground",
                  })}
                >
                  <Icon
                    aria-hidden="true"
                    className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:pointer-fine:group-hover:-translate-y-px motion-safe:group-active:scale-95"
                  />
                </a>
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ),
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
      <ProjectMedia project={project} />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-1 text-sm leading-5 text-muted-foreground">
          {project.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2">
          <p className="text-xs leading-5 text-link">{project.highlight}</p>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Selected projects"
      action={
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 py-1 text-xs text-muted-foreground hover:text-foreground"
        >
          All repositories
          <ExternalArrow className="size-3.5" />
        </a>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
