# Azamat Omirtay — portfolio

A personal portfolio with an editorial layout, electric blue, pink accents and
the original X_ identity. Built with React, Vite, TypeScript and plain CSS.

## Run locally

Use Node.js 22.12+ (developed with Node 24).

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite, normally `http://127.0.0.1:5173`.

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. The build also checks TypeScript.
The site is static and requires no database, server secrets or API keys.

## Edit content

- `src/content.ts`: profile, LinkedIn URL, project descriptions and case images.
- `src/App.tsx`: page sections and their copy.
- `src/styles.css`: color tokens, typography, responsive layout and motion.
- `src/components/ProjectCover.tsx`: custom project cover compositions.
- `public/images/`: original identity assets and real project screenshots.
- `DESIGN.md`: the supplied identity and the portfolio's visual rules.

To add a project, add an entry to `projects` in `src/content.ts`, put its images
in `public/images/`, and add a cover treatment if needed. Omitting `liveUrl`
hides the external project action.

Native project dialogs support keyboard focus, Escape and background dismissal.
Scroll/reveal transitions respect reduced-motion preferences. Fonts are self-hosted.

## Current content

- Pixel Forge AI: the existing application and actual screenshots of its home screen.
- A mark of my own: the supplied personal identity, labeled as a visual study.

There are no invented clients, testimonials or project metrics. A composition
with X_ occupies the portrait position because a portrait is not yet available.

## References

Visual direction: [Sam Designer's portfolio concept](https://dribbble.com/shots/25739435-Creative-Portfolio-Designer-Landing-Page).
The reference's photographs, branding projects, signature and text are not used
as portfolio work. The user's existing identity is documented in `DESIGN.md`;
its original relative asset paths refer to `Documents/personal-linkedin/`.
