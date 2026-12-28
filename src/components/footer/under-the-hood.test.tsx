import { it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { UnderTheHood } from "./under-the-hood";
import { ProjectPreview } from "../projects/project-preview";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
afterEach(() => vi.unstubAllGlobals());

it("seeks on touch without hover and releases the preview on Escape", () => {
  vi.stubGlobal("scrollTo", vi.fn());
  vi.stubGlobal("matchMedia", () =>
    Object.assign(new EventTarget(), { matches: false }),
  );
  render(
    <>
      <article>
        <ProjectPreview name="chalk" />
      </article>
      <article>
        <ProjectPreview name="octo" />
      </article>
      <UnderTheHood />
    </>,
  );
  const trigger = screen.getByRole("button", { name: "Under the hood" });
  trigger.scrollIntoView = vi.fn();
  fireEvent.click(trigger);
  expect(
    screen.getByRole("region", { name: "Motion inspector" }),
  ).toHaveFocus();
  fireEvent.change(screen.getByLabelText("Interaction"), {
    target: { value: "3" },
  });
  const slider = screen.getByRole("slider");
  fireEvent.change(slider, { target: { value: "1000" } });
  expect(screen.getAllByText("hello")).toHaveLength(2);
  fireEvent.change(slider, { target: { value: "0" } });
  expect(screen.queryByText("hello")).toBeNull();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.queryByRole("slider")).toBeNull();
  expect(screen.queryByText("local")).toBeNull();
  expect(trigger).toHaveFocus();
});
