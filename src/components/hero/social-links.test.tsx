import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SocialLinks } from "./social-links";

describe("social profile previews", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          totalContributions: 849,
          weeks: [
            {
              contributionDays: [
                {
                  date: "2026-11-15",
                  weekday: 0,
                  contributionCount: 0,
                  contributionLevel: "NONE",
                },
                {
                  date: "2026-11-16",
                  weekday: 1,
                  contributionCount: 7,
                  contributionLevel: "SECOND_QUARTILE",
                },
              ],
            },
          ],
        }),
      }),
    );
  });

  it("opens a GitHub-style banner-free card on hover", async () => {
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.hover(screen.getByRole("link", { name: "Open GitHub profile" }));
    const card = await screen.findByRole("dialog");
    expect(card).toHaveAccessibleName("Abhishek Sonje on GitHub");
    expect(
      document.querySelector('img[src*="banner1"]'),
    ).not.toBeInTheDocument();
    await waitFor(() =>
      expect(
        within(card).getByText("849 contributions in the last year"),
      ).toBeVisible(),
    );
    expect(
      within(card).getByRole("img", {
        name: "849 GitHub contributions in the last year",
      }),
    ).toBeVisible();
    expect(
      within(card).getByText("Abhishek-Sonje", { exact: false }),
    ).toBeVisible();
    expect(
      within(card).getByTitle("7 contributions on 2026-11-16"),
    ).toHaveClass("dark:bg-[#006d32]");
    expect(
      within(card).queryByText(/public repositories/),
    ).not.toBeInTheDocument();
  });

  it("shows an unavailable state instead of inventing contribution activity", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error("GitHub unavailable"));
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.hover(screen.getByRole("link", { name: "Open GitHub profile" }));
    const card = await screen.findByRole("dialog", {
      name: "Abhishek Sonje on GitHub",
    });
    await waitFor(() =>
      expect(
        within(card).getByText("Contribution activity unavailable"),
      ).toBeVisible(),
    );
    expect(
      within(card).queryByRole("img", { name: /GitHub contributions/ }),
    ).not.toBeInTheDocument();
    expect(
      within(card).queryByText(/contributions in the last year/),
    ).not.toBeInTheDocument();
  });

  it("keeps the popup read-only and dismisses it with Escape", async () => {
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.hover(screen.getByRole("link", { name: "Open GitHub profile" }));
    const card = await screen.findByRole("dialog");
    await user.hover(card);
    expect(within(card).queryByRole("link")).not.toBeInTheDocument();
    expect(within(card).queryByRole("button")).not.toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });

  it("makes every icon the direct outbound profile link", () => {
    render(<SocialLinks />);
    expect(
      screen.getByRole("link", { name: "Open GitHub profile" }),
    ).toHaveAttribute("href", "https://github.com/Abhishek-Sonje");
    expect(
      screen.getByRole("link", { name: "Open LinkedIn profile" }),
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/abhishek-sonje-83a333209",
    );
    expect(
      screen.getByRole("link", { name: "Open X profile" }),
    ).toHaveAttribute("href", "https://x.com/Abhi_SDev");
  });

  it("only shows one hover preview at a time", async () => {
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.hover(screen.getByRole("link", { name: "Open X profile" }));
    const xCard = await screen.findByRole("dialog", {
      name: "Abhishek Sonje on X",
    });
    await waitFor(() => expect(xCard).toBeVisible());
    expect(xCard.querySelector('img[src*="profile.webp"]')).toBeTruthy();
    expect(xCard.querySelector('img[src*="xBanner"]')).toBeTruthy();
    await user.hover(
      screen.getByRole("link", { name: "Open LinkedIn profile" }),
    );
    // Adjacent previews switch immediately once a card is already open.
    expect(
      screen.getByRole("dialog", { name: "Abhishek Sonje on LinkedIn" }),
    ).toBeVisible();
    const card = await screen.findByRole("dialog", {
      name: "Abhishek Sonje on LinkedIn",
    });
    expect(card).toBe(xCard);
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(within(card).queryByText(/view profile/i)).not.toBeInTheDocument();
  });

  it("opens from keyboard focus while preserving link behavior", async () => {
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.tab();
    const trigger = screen.getByRole("link", {
      name: "Open GitHub profile",
    });
    expect(trigger).toHaveFocus();
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("target", "_blank");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("keeps the latest card open through rapid hover direction changes", async () => {
    const user = userEvent.setup();
    render(<SocialLinks />);
    await user.hover(screen.getByRole("link", { name: "Open GitHub profile" }));
    const githubCard = await screen.findByRole("dialog", {
      name: "Abhishek Sonje on GitHub",
    });
    await waitFor(() => expect(githubCard).toBeVisible());

    for (const label of ["LinkedIn", "X", "LinkedIn", "GitHub", "X"]) {
      await user.hover(
        screen.getByRole("link", { name: `Open ${label} profile` }),
      );
      expect(
        screen.getByRole("dialog", { name: `Abhishek Sonje on ${label}` }),
      ).toBeVisible();
      expect(screen.getAllByRole("dialog")).toHaveLength(1);
    }

    const card = screen.getByRole("dialog", { name: "Abhishek Sonje on X" });
    await user.hover(card);
    // Let the previous icons' leave timers expire while the pointer stays in the card.
    await new Promise((resolve) => setTimeout(resolve, 220));
    expect(card).toBeVisible();
    await user.unhover(card);
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });
});
