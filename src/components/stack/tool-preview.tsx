"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const Tools = createContext<{
  active: string | null;
  setActive: React.Dispatch<React.SetStateAction<string | null>>;
} | null>(null);

export function ToolGroup({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Tools.Provider value={{ active, setActive }}>{children}</Tools.Provider>
  );
}

export function ToolPreview({
  name,
  icon,
  children,
}: {
  name: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const { active, setActive } = useContext(Tools)!;
  const open = active === name;
  function setOpen(next: boolean) {
    setActive((previous) =>
      next ? name : previous === name ? null : previous,
    );
  }
  const keyboard = useRef(false);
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
          if (e.pointerType === "mouse" && !open)
            timer.current = setTimeout(() => {
              pinned.current = false;
              setOpen(true);
            }, 160);
        }}
        onPointerLeave={leave}
        onPointerDown={() => {
          keyboard.current = false;
        }}
        onKeyDown={(e) => {
          keyboard.current = e.key === "Enter" || e.key === " ";
        }}
      >
        {icon}
      </PopoverTrigger>
      <PopoverContent
        aria-label={name}
        side="top"
        sideOffset={6}
        className="w-fit max-w-[min(17rem,90vw)] p-3 text-xs shadow-lg"
        onOpenAutoFocus={(e) => {
          if (!keyboard.current) e.preventDefault();
        }}
        onCloseAutoFocus={(e) => {
          if (!keyboard.current) e.preventDefault();
          keyboard.current = false;
        }}
        onPointerEnter={cancel}
        onPointerLeave={leave}
      >
        <p className="font-semibold">{name}</p>
        {children}
      </PopoverContent>
    </Popover>
  );
}
