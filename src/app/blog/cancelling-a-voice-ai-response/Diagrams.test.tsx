import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { BolnaRace, LiveKitQueue } from "./Diagrams";

it("switches context ownership by keyboard independently of the queue", async () => {
  const user = userEvent.setup();
  render(
    <>
      <BolnaRace />
      <LiveKitQueue />
    </>,
  );
  const [race, queue] = screen.getAllByRole("figure");
  expect(within(race).getByRole("status")).toHaveTextContent("Wrong reply");
  await user.tab();
  await user.keyboard("{ArrowRight}");
  expect(within(race).getByRole("status")).toHaveTextContent(
    "both belong to B",
  );
  expect(within(queue).getByRole("status")).toHaveTextContent("301 queued");
});

it("distinguishes discarded frames from successful reads and recovery", async () => {
  const user = userEvent.setup();
  render(<LiveKitQueue />);
  const scenario = screen.getByRole("combobox", { name: "Scenario" });
  for (const [name, count] of [
    ["Node returns None", 301],
    ["Cancel the pump", 301],
    ["Node raises ValueError", 301],
    ["Exit after one frame", 300],
    ["Healthy stream", 0],
    ["Reconnect and resume", 0],
  ] as const) {
    await user.selectOptions(scenario, name);
    await user.click(screen.getByLabelText("Before fix"));
    expect(screen.getByRole("status")).toHaveTextContent(
      `${count} queued · ${301 - count} consumed`,
    );
    await user.click(screen.getByLabelText("After fix"));
    expect(screen.getByRole("status")).toHaveTextContent(
      `0 queued · ${301 - count} consumed`,
    );
  }
});
