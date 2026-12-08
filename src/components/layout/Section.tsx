import type { ReactNode } from "react";

export default function Section({
  id,
  title,
  description,
  action,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-12 py-9 sm:py-11"
    >
      <div
        className={`flex flex-wrap items-start justify-between gap-3 ${description ? "mb-6" : "mb-4 sm:mb-5"}`}
      >
        <div>
          <h2
            id={`${id}-heading`}
            className="text-xl font-semibold tracking-tight"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
