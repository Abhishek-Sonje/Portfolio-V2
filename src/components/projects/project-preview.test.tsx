import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProjectPreview } from "./project-preview";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function preview(enabled = true) {
  vi.useFakeTimers();
  const media = Object.assign(new EventTarget(), { matches: enabled });
  vi.stubGlobal("matchMedia", () => media);
  render(
    <article>
      <ProjectPreview name="octo" action="View source" />
    </article>,
  );
  const card = screen.getByRole("article");
  vi.spyOn(card, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 340, 320),
  );
  return card;
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

it("ignores a quick pass and cancels playback when leaving the card", () => {
  const card = preview();
  fireEvent.pointerEnter(card, { pointerType: "mouse" });
  advance(45);
  fireEvent.pointerLeave(card);
  advance(200);
  expect(screen.queryByText("local")).not.toBeInTheDocument();
  fireEvent.pointerEnter(card, { pointerType: "mouse" });
  advance(240);
  expect(screen.getByText("local")).toBeInTheDocument();
  fireEvent.pointerLeave(card);
  expect(vi.getTimerCount()).toBe(0);
});

it("plays once, then supports seeking in both directions", () => {
  const card = preview();
  fireEvent.pointerEnter(card, { pointerType: "mouse", clientX: 160 });
  advance(2400);
  expect(screen.getAllByText("hello")).toHaveLength(2);
  expect(vi.getTimerCount()).toBe(0);
  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 10 });
  advance(500);
  expect(screen.queryByText("hello")).not.toBeInTheDocument();
  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 338 });
  advance(500);
  expect(screen.getAllByText("hello")).toHaveLength(2);
});

it.each([
  [false, "mouse"],
  [true, "touch"],
] as const)(
  "keeps static artwork with motion enabled=%s and input=%s",
  (enabled, pointerType) => {
    const card = preview(enabled);
    fireEvent.pointerEnter(card, { pointerType });
    advance(400);
    expect(screen.queryByText("local")).not.toBeInTheDocument();
  },
);
