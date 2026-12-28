import { describe, expect, it } from "vitest";
import {
  HERO,
  PROJECTS,
  STACK_GROUPS,
  OPEN_SOURCE,
  RESUME_URL,
  VOICE_AI,
} from "@/lib/data";
import {
  getLlmsText,
  getPortfolioJsonLd,
  getPortfolioMarkdown,
  SEO_IDS,
  SITE_URL,
} from "@/lib/seo";

describe("portfolio discovery data", () => {
  it("connects the website, person, profile page, and projects in one graph", () => {
    const data = getPortfolioJsonLd();
    const serialized = JSON.stringify(data);

    expect(data["@context"]).toBe("https://schema.org");
    expect(serialized).toContain(SEO_IDS.website);
    expect(serialized).toContain(SEO_IDS.person);
    expect(serialized).toContain(SEO_IDS.profilePage);
    expect(serialized).toContain(SEO_IDS.projects);
    expect(serialized).toContain("https://github.com/Abhishek-Sonje");
  });

  it("links the profile to the work that appears on the page", () => {
    const graph = getPortfolioJsonLd()["@graph"];
    expect(graph.find((node) => node["@id"] === SEO_IDS.person)).toMatchObject({
      jobTitle: HERO.role,
      knowsAbout: STACK_GROUPS.flatMap((group) => group.items),
    });
    expect(
      graph.find((node) => node["@id"] === SEO_IDS.profilePage),
    ).toMatchObject({
      mainEntity: { "@id": SEO_IDS.person },
      mentions: expect.arrayContaining([
        { "@id": SEO_IDS.projects },
        expect.objectContaining({ url: SITE_URL + VOICE_AI.href }),
      ]),
    });
    const projects = graph.find((node) => node["@id"] === SEO_IDS.projects);
    expect(
      projects?.itemListElement?.map((entry) => entry.item.programmingLanguage),
    ).toEqual(PROJECTS.map((project) => project.languages));
  });

  it("keeps the résumé, contributions, and skills in sync with the page", () => {
    for (const source of [getLlmsText(), getPortfolioMarkdown()]) {
      expect(source).toContain(RESUME_URL);
      for (const contribution of OPEN_SOURCE)
        expect(source).toContain(contribution.prUrl);
    }
    for (const group of STACK_GROUPS)
      expect(getPortfolioMarkdown()).toContain(group.items.join(", "));
  });

  it("generates AI-readable files from every selected project", () => {
    const index = getLlmsText();
    const profile = getPortfolioMarkdown();

    expect(index).toContain(`${SITE_URL}/portfolio.md`);
    expect(profile).toContain("## Work experience");
    expect(profile).toContain("## Open source");

    for (const project of PROJECTS) {
      expect(index).toContain(project.title);
      expect(profile).toContain(project.title);
    }
  });
});
