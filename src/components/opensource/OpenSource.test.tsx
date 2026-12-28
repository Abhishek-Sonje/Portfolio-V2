import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import OpenSource from "./OpenSource";

it("links each raised badge to contribution evidence without displaying counts", () => {
  render(<OpenSource />);
  const list = screen.getByRole("list");
  const entries = within(list).getAllByRole("link");
  expect(entries.length).toBeGreaterThanOrEqual(5);
  expect(list).not.toHaveTextContent(/merged|pull requests/i);
  for (const link of entries) {
    expect(link).toHaveAttribute(
      "href",
      expect.stringMatching(
        /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull(s\?|\/\d+)/,
      ),
    );
    expect(link).toHaveAccessibleName();
  }
});
