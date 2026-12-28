"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn("border-b border-border last:border-b-0", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between gap-4 rounded-lg my-2 py-5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        {...props}
      >
        {children}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M2 8H14" />
          <path
            d="M8 2V14"
            className="origin-center transition-transform duration-200 group-data-[state=open]:rotate-90 motion-reduce:transition-none"
          />
        </svg>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      forceMount
      className="group/panel text-sm"
      {...props}
    >
      {/* Keep the details in server HTML. Animate a child so Radix can measure the panel independently. */}
      <div className="grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-200 ease-out [@media(scripting:enabled)]:group-data-[state=closed]/panel:invisible [@media(scripting:enabled)]:group-data-[state=closed]/panel:grid-rows-[0fr] motion-reduce:transition-none">
        <div className="min-h-0 overflow-hidden">
          <div className={cn("pb-6", className)}>{children}</div>
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}
