"use client";

import { useId, useState } from "react";
import { AudioLines, Check, Unplug, X } from "lucide-react";

function Comparison({
  title,
  fixed,
  onChange,
}: {
  title: string;
  fixed: boolean;
  onChange: (value: boolean) => void;
}) {
  const name = useId();
  return (
    <figcaption className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-base font-semibold tracking-tight">{title}</span>
      <fieldset className="flex rounded-lg bg-muted p-1">
        <legend className="sr-only">{title} version</legend>
        {["Before fix", "After fix"].map((label, index) => (
          <label
            key={label}
            className="cursor-pointer rounded-md px-3 py-2 font-medium text-muted-foreground has-checked:bg-card has-checked:text-foreground has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input
              className="sr-only"
              type="radio"
              name={name}
              checked={fixed === Boolean(index)}
              onChange={() => onChange(Boolean(index))}
            />
            {label}
          </label>
        ))}
      </fieldset>
    </figcaption>
  );
}

const panel = "my-8 rounded-xl border bg-card p-4 text-sm leading-5 sm:p-6";
const warning = "text-amber-900 dark:text-amber-300";

export function BolnaRace() {
  const [fixed, setFixed] = useState(false);
  const steps = [
    ["A", "Original reply", "Text for A waits for the voice socket."],
    [
      <Unplug key="interrupt" size={16} />,
      "Caller interrupts",
      "Request a playback clear. Ignore context A.",
    ],
    ["B", "Next reply", "A new context B becomes current."],
    [
      fixed ? <X key="drop" size={18} /> : "A",
      "Socket connects",
      fixed
        ? "The old sender checks A and stops. Only B sends text."
        : "The old sender reads B and sends A’s text under B.",
    ],
    [
      <AudioLines key="audio" size={18} />,
      "First audio out",
      fixed ? "Reply B’s audio · sequence 2" : "Reply A’s audio · sequence 2",
    ],
  ] as const;
  return (
    <figure className={panel}>
      <Comparison
        title="Bolna · Reply ownership"
        fixed={fixed}
        onChange={setFixed}
      />
      <ol className="mt-6">
        {steps.map(([icon, title, detail], i) => (
          <li
            key={title}
            className="relative flex items-start gap-3 pb-5 last:pb-0 before:absolute before:top-8 before:bottom-0 before:left-4 before:border-l before:border-border last:before:hidden"
          >
            <span
              aria-hidden="true"
              className={`grid size-8 shrink-0 place-items-center rounded-full bg-muted font-mono font-semibold ${i >= 3 && !fixed ? warning : i >= 2 ? "text-link" : ""}`}
            >
              {icon}
            </span>
            <div className="grid flex-1 gap-1 sm:grid-cols-[9rem_1fr] sm:pt-1.5">
              <span className="font-medium">{title}</span>
              <span
                className={
                  i >= 3
                    ? `font-medium ${fixed ? "text-link" : warning}`
                    : "text-muted-foreground"
                }
              >
                {detail}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <p
        role="status"
        className={`mt-5 flex gap-2 border-t pt-4 font-medium ${fixed ? "text-link" : warning}`}
      >
        {fixed ? (
          <Check className="size-5 shrink-0" aria-hidden="true" />
        ) : (
          <X className="size-5 shrink-0" aria-hidden="true" />
        )}
        {fixed
          ? "The audio and its checkpoint both belong to B."
          : "Wrong reply. The checkpoint is logged under B, but the audio came from A."}
      </p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        Illustrated sequence with a delayed connection. The second view uses the
        proposed patch.
      </p>
    </figure>
  );
}

const cases = [
  {
    label: "Node returns None",
    consumed: 0,
    event: "Node exits before reading",
  },
  {
    label: "Cancel the pump",
    consumed: 0,
    event: "Pump cancelled with one frame waiting",
  },
  {
    label: "Node raises ValueError",
    consumed: 0,
    event: "Node fails before reading",
  },
  {
    label: "Exit after one frame",
    consumed: 1,
    event: "Node reads one frame and exits",
  },
  { label: "Healthy stream", consumed: 301, event: "Pump keeps reading" },
  {
    label: "Reconnect and resume",
    consumed: 301,
    event: "Pump retries and resumes reading",
  },
];

export function LiveKitQueue() {
  const [fixed, setFixed] = useState(false);
  const [index, setIndex] = useState(0);
  const { consumed, event } = cases[index];
  const running = consumed === 301;
  const retained = (sent: number) => (fixed || running ? 0 : sent - consumed);
  return (
    <figure className={panel}>
      <Comparison
        title="LiveKit · STT input"
        fixed={fixed}
        onChange={setFixed}
      />
      <label className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="font-medium">Scenario</span>
        <select
          className="min-w-0 flex-1 max-sm:basis-full rounded-md border bg-background px-2 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {cases.map(({ label }, i) => (
            <option key={label} value={i}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-4 text-muted-foreground">
        One frame queued → {event.toLowerCase()} → 300 more frames arrive.
      </p>
      <div className="my-5 grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 font-mono tabular-nums">
        <span className="col-span-2 font-sans text-xs text-muted-foreground">
          Frames sent
        </span>
        <span className="text-right font-sans text-xs text-muted-foreground">
          Queued
        </span>
        {[101, 201, 301].map((sent) => (
          <div key={sent} className="contents">
            <span>{sent}</span>
            <span
              aria-hidden="true"
              className="h-3 overflow-hidden rounded-sm bg-muted"
            >
              <span
                className="block h-full bg-amber-700 dark:bg-amber-400"
                style={{ width: `${(100 * retained(sent)) / 301}%` }}
              />
            </span>
            <span className="text-right font-semibold">{retained(sent)}</span>
          </div>
        ))}
      </div>
      <p
        role="status"
        className={`border-t pt-4 font-medium ${fixed || running ? "text-link" : warning}`}
      >
        {retained(301)} queued · {consumed} consumed.{" "}
        {running
          ? "All frames read in order."
          : fixed
            ? "Input closed, backlog drained, later writes skipped."
            : "Input still open with no reader."}
      </p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        Local session measurements with simulated input. The cancellation case
        explicitly stops the pump while keeping the pipeline attached.
      </p>
    </figure>
  );
}
