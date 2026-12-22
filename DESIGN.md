# Portfolio design system

## Direction

User-pinned reference direction: a centered, restrained engineering portfolio. The skill's direction seed ran in degraded mode; the explicit reference brief overrides random concept assignment. Build from the existing real assets and reference structure.

## Layout

One 48rem outer column, with 1.25rem mobile and 2rem desktop gutters. Navigation, introduction, sections, and footer share the same alignment. Section padding of 36px on mobile and 44px on desktop separates the main sections. Project cards form two columns at sm and one below it. Artwork fills the top of each card, followed by a title, a short summary, and a footer. The footer pairs a project highlight with icon links for GitHub and the live site. The links have accessible names and tooltips.

## Typography and color

Geist for interface and body text, with italic monospace for the closing quote. Neutral paper light theme and charcoal dark theme, with a restrained green accent for actionable links and contribution evidence. Colors use semantic CSS variables mapped through Tailwind's inline theme.

## Interaction

Buttons move one pixel on press, focus rings remain visible, and link arrows translate subtly on hover. Experience details use Radix accordion semantics. Theme change uses a short circular reveal originating at the pressed button when supported, and immediate switching under reduced motion. A quiet 180ms synthesized droplet plays only on theme interaction. A footer sound control persists mute preference; audio failure never blocks the theme. No scroll gates, artificial loader, or hidden-on-load content.

## Content

Identity and contact, work experience, selected projects, articles, open source, grouped stack, contact invitation, then an attributed quote. Content and destinations belong to src/lib/data.ts; the technology logo registry lives in src/lib/technologies.ts. Keep factual details and project screenshots; remove the original hero banner from presentation only. Article cards use local banners at their full aspect ratio and match a single project column on desktop, expanding to the available width on mobile.
