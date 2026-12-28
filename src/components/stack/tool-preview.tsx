"use client";
import { useRef, useState, useEffect, type ReactNode } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function ToolPreview({
  name,
  icon,
  children,
}: {
  name: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pinned = useRef(false);
  function cancel() {
    clearTimeout(timer.current);
  }
  function change(next: boolean) {
    cancel();
    pinned.current = next;
    setOpen(next);
  }
  function leave() {
    cancel();
    if (!pinned.current) timer.current = setTimeout(() => setOpen(false), 150);
  }
  useEffect(() => cancel, []);
  return (
    <Popover open={open} onOpenChange={change}>
      <PopoverTrigger
        aria-label={name}
        className="rounded-md hover:bg-accent data-[state=open]:bg-accent"
        onPointerEnter={(e) => {
          cancel();
          if (e.pointerType === "mouse")
            timer.current = setTimeout(() => setOpen(true), 160);
        }}
        onPointerLeave={leave}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
      >
        {icon}
      </PopoverTrigger>
      <PopoverContent
        aria-label={name}
        side="top"
        sideOffset={6}
        className="w-fit max-w-[min(17rem,90vw)] p-3 text-xs shadow-lg"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onPointerEnter={cancel}
        onPointerLeave={leave}
      >
        <p className="font-semibold">{name}</p>
        {children}
      </PopoverContent>
    </Popover>
  );
}
