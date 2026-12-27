import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const base = new URL(process.argv[2] ?? "http://localhost:3100");
const response = await fetch(base);
assert.equal(response.status, 200, "Home route must succeed");
const html = await response.text();
const { document } = new JSDOM(html).window;

assert.equal(document.querySelectorAll("h1").length, 1);
assert.equal(document.querySelector("h1")?.textContent, "Abhishek Sonje");
for (const id of [
  "intro",
  "projects",
  "experience",
  "open-source",
  "stack",
  "contact",
]) {
  assert.ok(document.getElementById(id), `Missing section: ${id}`);
}
const cards = Array.from(document.querySelectorAll("#projects article"));
assert.deepEqual(
  cards.map((card) => card.querySelector("h3")?.textContent),
  ["Peek", "ChalkAI", "Archie CLI", "Octo"],
);
const [peekCard] = cards;
assert.ok(peekCard?.querySelector('button[aria-label="Play demo for Peek"]'));
assert.ok(peekCard?.querySelector('img[src*="peek.png"]'));
assert.ok(
  document
    .getElementById("experience")
    .compareDocumentPosition(document.getElementById("projects")) & 4,
  "Work must appear before projects",
);
assert.equal(document.querySelectorAll("#projects article details").length, 0);
assert.equal(
  document.querySelectorAll('#projects article [aria-label$=" technologies"]')
    .length,
  0,
);
for (const label of ["Source code for Peek", "Live site for Peek"]) {
  const link = peekCard?.querySelector(`a[aria-label="${label}"]`);
  assert.ok(link?.querySelector('svg[aria-hidden="true"]'));
  assert.equal(link.textContent.trim(), "");
}
assert.equal(
  document.querySelectorAll(
    '#projects a[aria-label^="Live site for "] svg.lucide-arrow-up-right',
  ).length,
  3,
);
assert.ok(
  document.querySelectorAll('#stack [role="img"][aria-label]').length > 20,
);
assert.ok(document.querySelector('button[aria-label="Interface sounds"]'));
assert.ok(
  document.querySelector('button[aria-label="Toggle light and dark theme"]'),
);
const quote = document.querySelector("footer figure");
assert.equal(
  quote?.querySelector("blockquote")?.textContent.trim(),
  "“Do so much work it would be unreasonable for you not to succeed.”",
);
assert.equal(
  quote?.querySelector("figcaption")?.textContent.trim(),
  "Alex Hormozi",
);
assert.ok(document.querySelector('meta[property="og:image"]'));
assert.ok(
  !document.querySelector('img[src*="banner1"]'),
  "Banner should be omitted",
);

assert.equal(
  document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
  "https://www.abhisheksonje.online",
);
assert.ok(
  document.querySelector(
    'link[rel="alternate"][href="https://www.abhisheksonje.online/llms.txt"]',
  ),
);
assert.ok(
  document.querySelector(
    'link[rel="alternate"][href="https://www.abhisheksonje.online/portfolio.md"]',
  ),
);
assert.equal(document.querySelectorAll('link[rel="me"]').length, 3);
const jsonLd = JSON.parse(
  document.querySelector('script[type="application/ld+json"]')?.textContent ??
    "null",
);
assert.equal(jsonLd["@context"], "https://schema.org");
assert.ok(jsonLd["@graph"].some((item) => item["@type"] === "Person"));
assert.ok(jsonLd["@graph"].some((item) => item["@type"] === "ProfilePage"));

for (const anchor of document.querySelectorAll('a[href^="#"]')) {
  assert.ok(
    document.getElementById(anchor.hash.slice(1)),
    `Broken anchor: ${anchor.hash}`,
  );
}
for (const anchor of document.querySelectorAll('a[target="_blank"]')) {
  assert.ok(
    anchor.rel.includes("noopener"),
    "External links need safe window isolation",
  );
}

const resources = new Set([
  "/projects/peek.png",
  ...Array.from(document.querySelectorAll("img[src]"), (image) =>
    image.getAttribute("src"),
  ),
  ...Array.from(document.querySelectorAll('link[rel="stylesheet"]'), (link) =>
    link.getAttribute("href"),
  ),
]);
await Promise.all(
  Array.from(resources, async (resource) => {
    const result = await fetch(new URL(resource, base));
    assert.equal(result.status, 200, `Asset failed: ${resource}`);
  }),
);

// Next.js temporarily disables smooth scrolling on route changes when this is set.
assert.equal(document.documentElement.dataset.scrollBehavior, "smooth");
const articlePath = "/blog/cancelling-a-voice-ai-response";
const articleUrl = `https://www.abhisheksonje.online${articlePath}`;
const blog = document.getElementById("articles");
assert.ok(blog.querySelector(`a[href="${articlePath}"]:not([target])`));
assert.ok(
  blog.querySelector(
    'a[href="https://medium.com/@code.abhishek03/how-benchmarking-works-47a39c9d325e"][target="_blank"]',
  ),
);
const articleResponse = await fetch(new URL(articlePath, base));
assert.equal(articleResponse.status, 200);
const article = new JSDOM(await articleResponse.text()).window.document;
assert.equal(
  article.querySelector("h1")?.textContent,
  "Why Cancelling a Voice AI Response Is Harder Than It Looks",
);
assert.equal(article.querySelector('link[rel="canonical"]')?.href, articleUrl);
assert.equal(
  article.querySelector('meta[property="og:url"]')?.content,
  articleUrl,
);
assert.equal(
  article.querySelector('meta[property="og:type"]')?.content,
  "article",
);
assert.equal(article.querySelectorAll("main figure fieldset").length, 2);
assert.ok(article.querySelector('main a[href="/#articles"]'));
const preview = new URL(
  article.querySelector('meta[property="og:image"]').content,
);
assert.equal(preview.pathname, "/blog/voice-ai-social.png");
assert.equal((await fetch(new URL(preview.pathname, base))).status, 200);

const discoveryRoutes = [
  ["/sitemap.xml", articleUrl],
  ["/llms.txt", articleUrl],
  ["/portfolio.md", articleUrl],
  ["/robots.txt", "Sitemap: https://www.abhisheksonje.online/sitemap.xml"],
  ["/sitemap.xml", "https://www.abhisheksonje.online/portfolio.md"],
  ["/llms.txt", "Complete portfolio profile"],
  ["/portfolio.md", "## Work experience"],
];
for (const [route, expected] of discoveryRoutes) {
  const result = await fetch(new URL(route, base));
  assert.equal(result.status, 200, `${route} must succeed`);
  assert.ok(
    (await result.text()).includes(expected),
    `${route} is missing expected content`,
  );
}

assert.equal((await fetch(new URL("/missing-smoke-route", base))).status, 404);
console.log(
  `Production smoke passed: portfolio UI, article, structured data, discovery routes, ${resources.size} assets, and 404 response.`,
);
