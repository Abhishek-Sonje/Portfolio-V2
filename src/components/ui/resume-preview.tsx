import type { ReactElement } from "react";
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";
import styles from "./resume-preview.module.css";

export function ResumePreview({ children }: { children: ReactElement }) {
  return (
    <Tooltip delayDuration={260}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side="bottom"
        collisionPadding={16}
        sideOffset={12}
        className="bg-transparent p-0"
      >
        <Image
          src="/resume-preview.webp"
          alt="Résumé preview"
          width={317}
          height={410}
          unoptimized
          className={styles.sheet}
        />
      </TooltipContent>
    </Tooltip>
  );
}
