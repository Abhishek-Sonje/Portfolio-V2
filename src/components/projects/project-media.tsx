"use client";

import Image from "next/image";
import { ProjectPreview } from "./project-preview";
import { Play, X } from "lucide-react";
import { useId } from "react";
import type { Project } from "@/types";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type ProjectMediaData = Pick<
  Project,
  "title" | "image" | "imageAlt" | "live" | "github" | "video" | "preview"
>;

const imageSizes = "(min-width: 768px) 340px, (min-width: 640px) 45vw, 90vw";
const youtubeHosts = new Set([
  "youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
]);
const youtubeVideoIdPattern = /^[a-zA-Z0-9_-]{6,15}$/;

function getStartTime(value: string | null) {
  if (!value) return null;
  if (/^\d+$/.test(value)) return value;

  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!match) return null;

  const seconds =
    Number(match[1] ?? 0) * 3600 +
    Number(match[2] ?? 0) * 60 +
    Number(match[3] ?? 0);

  return seconds > 0 ? String(seconds) : null;
}

export function getYouTubeEmbedUrl(value?: string) {
  if (!value) return null;

  try {
    const url = new URL(value);
    const hostname = url.hostname.replace(/^www\./, "");
    const path = url.pathname.split("/").filter(Boolean);
    let videoId: string | null = null;

    if (hostname === "youtu.be") {
      videoId = path[0] ?? null;
    } else if (youtubeHosts.has(hostname)) {
      if (path[0] === "watch") {
        videoId = url.searchParams.get("v");
      } else if (["embed", "shorts", "live"].includes(path[0])) {
        videoId = path[1] ?? null;
      }
    }

    if (!videoId || !youtubeVideoIdPattern.test(videoId)) return null;

    const params = new URLSearchParams({
      autoplay: "1",
      playsinline: "1",
      rel: "0",
    });
    const start = getStartTime(
      url.searchParams.get("start") ?? url.searchParams.get("t"),
    );
    if (start) params.set("start", start);

    return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
  } catch {
    return null;
  }
}

function Artwork({
  project,
  hasVideo,
}: {
  project: ProjectMediaData;
  hasVideo: boolean;
}) {
  return (
    <>
      <Image
        src={project.image}
        quality={85}
        alt={project.imageAlt}
        fill
        sizes={imageSizes}
        className="object-cover"
      />
      {project.preview && (
        <ProjectPreview
          name={project.preview}
          action={
            hasVideo ? undefined : project.live ? "Visit site" : "View source"
          }
        />
      )}
      {hasVideo && (
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md bg-background px-2.5 py-1.5 text-xs font-medium text-foreground">
          <Play aria-hidden="true" className="size-3.5" />
          Play demo
        </span>
      )}
    </>
  );
}

const mediaClassName =
  "relative block aspect-video w-full cursor-pointer overflow-hidden bg-muted text-left outline-none after:pointer-events-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring";

export function ProjectMedia({ project }: { project: ProjectMediaData }) {
  const videoTitleId = useId();
  const youtubeEmbedUrl = getYouTubeEmbedUrl(project.video);

  if (!youtubeEmbedUrl) {
    return (
      <a
        href={project.live ?? project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Explore ${project.title}`}
        className={mediaClassName}
        onPointerUp={(event) => event.currentTarget.blur()}
      >
        <Artwork project={project} hasVideo={false} />
      </a>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Play demo for ${project.title}`}
          className={mediaClassName}
        >
          <Artwork project={project} hasVideo />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        sideOffset={12}
        aria-labelledby={videoTitleId}
        className="w-[min(30rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl border-white/15 bg-black p-0 text-white shadow-2xl"
      >
        <h2 id={videoTitleId} className="sr-only">
          {project.title} demo
        </h2>
        <PopoverClose
          type="button"
          aria-label="Close video"
          className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X aria-hidden="true" className="size-4" />
        </PopoverClose>
        <iframe
          src={youtubeEmbedUrl}
          title={`${project.title} demo`}
          className="aspect-video w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </PopoverContent>
    </Popover>
  );
}
