# Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deliver a working local portfolio in the user's chosen editorial style and identity.

**Architecture:** A static React application with content in `src/content.ts`.
Native HTML dialogs hold case studies; CSS handles responsive layout and motion.

**Tech Stack:** React, Vite, TypeScript, plain CSS, self-hosted Fontsource fonts.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-design.md`

## Global constraints

- Work in the user-selected checkout; preserve the supplied identity assets.
- Use only the real Pixel Forge AI project and the supplied personal identity.
- No portrait is available. Use the X_ composition.
- Contact uses the supplied LinkedIn URL; no fabricated personal details.
- Build a static local site, without publishing.

## Review focus

- At 360–390px, large headings and project covers must not overflow.
- Modal Escape and close actions restore focus to their opening buttons.
- Reduced-motion visitors see all content without animation.
- All project assets and self-hosted fonts load without external services.
- Empty/future project fields must not produce dead CTAs.

## Task 1: Page and real project content

**Files:** `index.html`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`,
`src/App.tsx`, `src/content.ts`, `src/styles.css`, `src/components/*`, `public/images/*`.

- [ ] Install React/Vite/TypeScript and the two font families.
- [ ] Copy original identity SVG and banner; obtain a real Pixel Forge screenshot.
- [ ] Implement the cobalt editorial page and typed project data.
- [ ] Implement native project dialogs and accessible navigation.
- [ ] Run `npm run build`; expected zero TypeScript errors and a production `dist/`.

## Task 2: Browser verification and delivery

**Files:** `README.md`, `DESIGN.md`, `.local/` QA screenshots.

- [ ] Start a local preview and inspect the first rendered version.
- [ ] Verify both project dialogs, Escape, focus return and external destinations.
- [ ] Verify mobile width, content visibility and reduced-motion behavior.
- [ ] Correct observed defects and rerun the build.
- [ ] Capture desktop/mobile evidence and document start/edit commands.

## Execution notes

Use direct implementation in this checkout. It is an empty, unborn repository;
there is no existing production code to isolate or baseline test suite to run.
Visual styling is verified in-browser; do not add implementation-mirroring tests
for static copy and CSS. Review native modal behavior through actual browser interaction.
