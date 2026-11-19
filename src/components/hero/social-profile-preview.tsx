"use client";

import Image from "next/image";
import { useIsPresent } from "framer-motion";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HERO, SOCIAL_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

type Social = (typeof SOCIAL_LINKS)[number];
type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";
type GitHubCalendar = {
  totalContributions: number;
  weeks: {
    contributionDays: {
      date: string;
      weekday: number;
      contributionCount: number;
      contributionLevel: ContributionLevel;
    }[];
  }[];
};
type GitHubActivity =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; calendar: GitHubCalendar };
const icons = { github: FaGithub, linkedin: FaLinkedinIn, x: FaXTwitter };
const contributionColors: Record<ContributionLevel, string> = {
  NONE: "bg-[#ebedf0] dark:bg-[#2d333b]",
  FIRST_QUARTILE: "bg-[#9be9a8] dark:bg-[#0e4429]",
  SECOND_QUARTILE: "bg-[#40c463] dark:bg-[#006d32]",
  THIRD_QUARTILE: "bg-[#30a14e] dark:bg-[#26a641]",
  FOURTH_QUARTILE: "bg-[#216e39] dark:bg-[#39d353]",
};

export function useGitHubContributions(active: boolean) {
  const [activity, setActivity] = useState<GitHubActivity>({
    status: "loading",
  });
  useEffect(() => {
    if (!active || activity.status !== "loading") return;
    const controller = new AbortController();
    fetch("/api/github", { signal: controller.signal })
      .then((response) => {
        if (!response.ok)
          throw new Error("GitHub contributions request failed");
        return response.json() as Promise<GitHubCalendar>;
      })
      .then((calendar) => setActivity({ status: "ready", calendar }))
      .catch(() => {
        if (!controller.signal.aborted) setActivity({ status: "error" });
      });
    return () => controller.abort();
  }, [active, activity.status]);
  return activity;
}

export function SocialProfilePreview({
  social,
  githubActivity,
}: {
  social: Social;
  githubActivity: GitHubActivity;
}) {
  const isPresent = useIsPresent();
  const Icon = icons[social.icon];
  const isLinkedIn = social.icon === "linkedin";
  const isGitHub = social.icon === "github";
  return (
    <div aria-hidden={!isPresent} inert={!isPresent}>
      {isGitHub ? (
        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <Image
                src={social.preview.avatarSrc}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full bg-muted object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full border-2 border-card bg-muted text-muted-foreground">
                <FaGithub className="size-3" aria-hidden="true" />
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold leading-6">
                {social.handle}
                <span className="sr-only"> on GitHub</span>
              </h3>
              {githubActivity.status === "ready" ? (
                <p className="text-sm leading-6 text-muted-foreground">
                  {githubActivity.calendar.totalContributions.toLocaleString(
                    "en-US",
                  )}{" "}
                  contributions in the last year
                </p>
              ) : githubActivity.status === "error" ? (
                <p className="text-sm leading-6 text-muted-foreground">
                  Contribution activity unavailable
                </p>
              ) : (
                <div
                  role="status"
                  aria-label="Loading GitHub contributions"
                  className="mt-1 h-4 w-48 max-w-full animate-pulse rounded bg-muted motion-reduce:animate-none"
                />
              )}
            </div>
          </div>
          {githubActivity.status === "ready" ? (
            <div
              role="img"
              aria-label={`${githubActivity.calendar.totalContributions.toLocaleString("en-US")} GitHub contributions in the last year`}
              className="mt-4 grid grid-flow-col auto-cols-fr gap-px"
            >
              {githubActivity.calendar.weeks.map((week) => (
                <div
                  key={week.contributionDays[0].date}
                  className="grid grid-rows-7 gap-px"
                >
                  {week.contributionDays.map((day) => (
                    <span
                      key={day.date}
                      title={`${day.contributionCount} ${day.contributionCount === 1 ? "contribution" : "contributions"} on ${day.date}`}
                      style={{ gridRow: day.weekday + 1 }}
                      className={cn(
                        "block aspect-square rounded-[1px]",
                        contributionColors[day.contributionLevel],
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : githubActivity.status === "loading" ? (
            <div
              className="mt-4 grid grid-flow-col auto-cols-fr gap-px animate-pulse motion-reduce:animate-none"
              aria-hidden="true"
            >
              {Array.from({ length: 53 }, (_, week) => (
                <div key={week} className="grid grid-rows-7 gap-px">
                  {Array.from({ length: 7 }, (_, day) => (
                    <span
                      key={day}
                      className="block aspect-square rounded-[1px] bg-muted"
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          <div
            className={cn(
              "relative flex h-24 items-start justify-end overflow-hidden p-4",
              isLinkedIn
                ? "bg-social-linkedin-cover text-social-on-brand"
                : "bg-foreground text-background",
            )}
          >
            {social.preview.bannerSrc && (
              <Image
                src={social.preview.bannerSrc}
                alt={social.preview.bannerAlt}
                fill
                sizes="320px"
                className="object-cover"
                style={{ objectPosition: social.preview.bannerPosition }}
              />
            )}
            <span className="relative rounded-md bg-background/80 p-1.5 text-foreground shadow-sm backdrop-blur-sm">
              <Icon className="size-4" />
            </span>
          </div>
          <div className="p-4">
            <div className="-mt-11 flex items-start">
              <Image
                src={social.preview.avatarSrc}
                alt=""
                width={64}
                height={64}
                className="relative size-16 rounded-full border-4 border-card bg-card object-cover"
              />
            </div>
            <h3 className="mt-3 text-base font-semibold tracking-tight">
              {HERO.name} <span className="sr-only">on {social.label}</span>
            </h3>
            <p
              className={cn(
                "mt-0.5 text-sm",
                isLinkedIn ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {social.handle}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {social.description}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
