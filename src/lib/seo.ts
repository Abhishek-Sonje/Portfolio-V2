import type { Metadata } from "next";
import type { InternalArticle } from "@/types";
import {
  ARTICLES,
  EXPERIENCE,
  HERO,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  RESUME_URL,
  SOCIAL_LINKS,
  STACK_GROUPS,
} from "@/lib/data";

export const SITE_URL = "https://www.abhisheksonje.online";
export const SITE_NAME = HERO.name;
export const SITE_TITLE = `${SITE_NAME} — ${HERO.role}`;
export const SITE_DESCRIPTION =
  "Abhishek Sonje is a software engineer building voice AI apps and developer tools in TypeScript, Python and Go. His projects include Peek and Archie CLI.";

export const FEED_ALTERNATE = {
  "application/rss+xml": [
    { url: "/feed.xml", title: `${SITE_NAME} — Engineering notes` },
  ],
};

export const PROFILE_CARD = {
  url: absoluteUrl("/og-image.png?v=3"),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${SITE_NAME}, ${HERO.role}, with a white line drawing of a pavilion on black`,
};

export const SEO_IDS = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
  profilePage: `${SITE_URL}/#profile-page`,
  projects: `${SITE_URL}/#projects`,
} as const;

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function getPortfolioJsonLd() {
  const sameAs = SOCIAL_LINKS.map((social) => social.href);
  const knowsAbout = STACK_GROUPS.flatMap((group) => group.items);
  const writing = ARTICLES.map((article) => ({
    "@type": "BlogPosting",
    "@id": absoluteUrl(article.href) + "#post",
    url: absoluteUrl(article.href),
    headline: article.title,
    author: { "@id": SEO_IDS.person },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SEO_IDS.website,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        author: { "@id": SEO_IDS.person },
      },
      {
        "@type": "Person",
        "@id": SEO_IDS.person,
        name: HERO.name,
        alternateName: "Abhishek-Sonje",
        url: SITE_URL,
        image: absoluteUrl(HERO.avatarSrc),
        description: SITE_DESCRIPTION,
        jobTitle: HERO.role,
        mainEntityOfPage: { "@id": SEO_IDS.profilePage },
        email: `mailto:${PROFILE.email}`,
        sameAs,
        knowsAbout,
        hasOccupation: {
          "@type": "Occupation",
          name: HERO.role,
          skills: knowsAbout.join(", "),
        },
      },
      {
        "@type": "ProfilePage",
        "@id": SEO_IDS.profilePage,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": SEO_IDS.website },
        mainEntity: { "@id": SEO_IDS.person },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl(HERO.avatarSrc),
        },
        mentions: [{ "@id": SEO_IDS.projects }, ...writing],
        relatedLink: OPEN_SOURCE.map(({ prUrl }) => prUrl),
      },
      {
        "@type": "ItemList",
        "@id": SEO_IDS.projects,
        name: "Selected projects by Abhishek Sonje",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.summary,
            codeRepository: project.github,
            url: project.live ?? project.github,
            image: absoluteUrl(project.image),
            programmingLanguage: project.languages,
            keywords: project.stack,
            author: { "@id": SEO_IDS.person },
          },
        })),
      },
    ],
  };
}

function markdownLink(label: string, href: string) {
  return `[${label}](${href})`;
}

function writingLinks() {
  return ARTICLES.map(
    ({ title, href, summary }) =>
      `- ${markdownLink(title, absoluteUrl(href))} — ${summary}`,
  ).join("\n");
}

export function articleMetadata({
  title,
  subtitle: description,
  href,
  date,
  socialImage,
}: InternalArticle): Metadata {
  const images = [
    {
      url: absoluteUrl(socialImage),
      width: 1200,
      height: 630,
      type: "image/png",
      alt: title,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: href, types: FEED_ALTERNATE },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      authors: [SITE_URL],
      title,
      description,
      url: href,
      publishedTime: date,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: "@Abhi_SDev",
      creator: "@Abhi_SDev",
      title,
      description,
      images,
    },
  };
}

export function getLlmsText() {
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

This is the official portfolio of ${HERO.name}.

## Primary resources

- ${markdownLink("Complete portfolio profile", `${SITE_URL}/portfolio.md`)}: Work experience, selected projects, open-source work, skills, and contact details in Markdown.
- ${markdownLink("Portfolio website", SITE_URL)}: Projects, work experience and contact information.
- ${markdownLink("Résumé", RESUME_URL)}: Résumé on Google Drive.
- ${markdownLink("Source code", PROFILE.source)}: Source repository for this portfolio.

## Writing

${writingLinks()}

## Selected projects

${PROJECTS.map((project) => `- ${markdownLink(project.title, project.live ?? project.github)}: ${project.summary}`).join("\n")}

## Open source

${OPEN_SOURCE.map((item) => `- ${markdownLink(item.org, item.prUrl)}: ${item.summary}`).join("\n")}

## Contact

- Email: ${PROFILE.email}
${SOCIAL_LINKS.map((social) => `- ${social.label}: ${social.href}`).join("\n")}
`;
}

export function getPortfolioMarkdown() {
  return `# ${HERO.name}

${SITE_DESCRIPTION}

Canonical website: ${SITE_URL}

## Work experience

${EXPERIENCE.map(
  (item) => `### ${item.role} — ${item.company}

- Period: ${item.period}
- Work arrangement: ${item.type}
- Technologies: ${item.stack.join(", ")}

${item.points.map((point) => `- ${point}`).join("\n")}`,
).join("\n\n")}

## Writing

${writingLinks()}

## Selected projects

${PROJECTS.map(
  (project) => `### ${project.title}

${project.summary}

${project.description}

- Category: ${project.category ?? "Software project"}
- Technologies: ${project.stack.join(", ")}
- Source: ${project.github}${project.live ? `\n- Live site: ${project.live}` : ""}${project.video ? `\n- Demo: ${project.video}` : ""}`,
).join("\n\n")}

## Open source

${OPEN_SOURCE.map(
  (item) => `### ${item.org}

${item.summary}

- Repository: https://github.com/${item.repo}
- Contribution: ${item.prUrl}`,
).join("\n\n")}

## Skills

${STACK_GROUPS.map((group) => `- ${group.label}: ${group.items.join(", ")}`).join("\n")}

## Contact and profiles

- Email: ${PROFILE.email}
${SOCIAL_LINKS.map((social) => `- ${social.label}: ${social.href}`).join("\n")}
- Résumé: ${RESUME_URL}
- Portfolio source: ${PROFILE.source}
`;
}
