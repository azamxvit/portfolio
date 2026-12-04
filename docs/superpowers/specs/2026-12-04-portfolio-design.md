# Azamat Omirtay — portfolio direction

## Intent and source

Build the user's personal portfolio in `/Users/azamatomirtaj/portfolio`.
The user selected Sam Designer's Creative Portfolio Designer Landing Page:
https://dribbble.com/shots/25739435-Creative-Portfolio-Designer-Landing-Page
and requested the same visual direction with their existing personal colors.
Identity source: `/Users/azamatomirtaj/Documents/personal-linkedin/DESIGN.md`.

## Visual direction

- Full cobalt canvas `#145BFF`, off-white `#F8F8FB`, pink `#EA4C89`, navy `#162044`.
- Oversized high-contrast serif headlines, asymmetric text, staggered project images,
  fine orbit lines and generous negative space, following the chosen reference.
- Syne for the name and supporting interface; Cormorant Garamond for editorial headings.
- Use the original X_ SVG, preserving its transparent star and pink underline.
- No portrait is available (confirmed by the user). Use an original typographic
  identity composition in the portrait position, not a photograph of someone else.
- Responsive layout keeps project access and text readable on narrow screens.

## Content and interaction

- Hero: Building with code. Thinking in design.; Azamat Omirtay;
  Software Engineer / Creative Thinker; handle azamxvit_.
- About: a short first-person introduction, without invented employers or achievements.
- Work: Pixel Forge AI and the supplied personal identity, each with a real cover,
  a project detail dialog, and meaningful descriptions. New projects are data entries.
- Contact: the supplied LinkedIn URL. Do not invent an email address or other accounts.
- Smooth anchor navigation, progressive entry motion and hover states.
- Native modal dialogs, Escape dismissal, focus return, visible focus states,
  reduced-motion support and no horizontal overflow at 360px.

## Approaches and stack decision

1. React + Vite + TypeScript + CSS: selected for a small locally maintained portfolio.
   Content lives in a typed file; the build is static and can be hosted later.
2. Next.js: considered; server features and framework-specific routing are unnecessary
   for the first version and can be introduced if separate indexed case pages are needed.
3. Static HTML: viable, but the user prefers React and repeatable project components.

No hosting registration, deployment, account creation or changes outside this project.
No invented case studies, testimonials, client logos or performance figures.

## Verification

Run the TypeScript check and production build. Inspect desktop and 390px layouts
in the browser; exercise anchor links and both dialogs, including Escape and focus return.
Capture final desktop/mobile screenshots. Document how to run and add projects.
