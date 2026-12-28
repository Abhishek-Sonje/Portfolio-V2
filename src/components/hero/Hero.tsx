import { ResumePreview } from "@/components/ui/resume-preview";
import Image from "next/image";
import { Envelope, ExternalArrow } from "@/components/ui/action-icons";
import { ArrowDown } from "lucide-react";
import { BIO, HERO, PROFILE, RESUME_URL } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/hero/social-links";

export default function Hero() {
  return (
    <header id="intro" className="scroll-mt-24 pt-12 pb-8 sm:pt-14">
      <div className="flex items-center gap-5">
        <Image
          src={HERO.avatarSrc}
          alt={HERO.name}
          width={80}
          height={80}
          preload
          className="size-20 shrink-0 rounded-2xl bg-muted object-cover"
        />
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {HERO.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {HERO.tagline}
          </p>
        </div>
      </div>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
        {BIO}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button asChild>
          <a href={`mailto:${PROFILE.email}`}>
            <Envelope />
            Email me
          </a>
        </Button>
        <ResumePreview>
          <Button asChild variant="outline">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              Resume
              <ExternalArrow />
            </a>
          </Button>
        </ResumePreview>
        <SocialLinks />
      </div>
      <a
        href="#projects"
        className="mt-8 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowDown className="size-3.5" />
        Browse projects
      </a>
    </header>
  );
}
