# Thenuka Gunasekara Portfolio

## Purpose

This repository contains an original, recruiter-facing portfolio for Thenuka Gunasekara, a Software Engineer. It uses cinematic scrolling and editorial typography without copying reference-site branding, assets, copy, or layouts.

## Stack and structure

- Next.js App Router, TypeScript strict mode, Tailwind CSS, Motion, Lucide React, and `next/font`.
- `src/app` owns routes, metadata, robots, and sitemap.
- `src/components/ui` contains reusable presentational primitives.
- `src/components/layout` contains navigation and footer.
- `src/components/sections` contains one focused component per page section.
- `src/components/motion` isolates browser-only motion.
- `src/data` holds typed portfolio content; `src/types` holds shared types.
- `src/lib` contains utilities and constants; `scripts` contains validation tooling.

## Non-negotiable implementation rules

1. No source file may exceed 150 lines. Run `npm run check:lines` before handoff.
2. Keep Server Components as the default. Do not convert the page or layout into Client Components.
3. Use Client Components only for browser APIs, state, forms, menus, or Motion hooks.
4. Never use `any`, `@ts-ignore`, or TypeScript-error suppression.
5. Never suppress ESLint errors without a documented, local reason.
6. Do not use `div` or `span` as a button. Use native semantic controls.
7. Keep visible focus indicators. Never remove them without an accessible replacement.
8. Every non-essential animation needs a reduced-motion path.
9. Do not add fake skill percentages or decorative progress bars.
10. Do not add dependencies without a clear, documented need.
11. Never copy reference-video assets, brands, logos, photographs, or copy.
12. Do not sacrifice usability, native scrolling, or keyboard access for animation.
13. Keep large static arrays out of section components; place them in typed data files.
14. Do not merge unrelated sections into one large component.
15. Do not leave Lorem Ipsum or misleading placeholder copy in the UI.

## Coding conventions

- Use strict, descriptive TypeScript names and explicit prop types.
- Prefer named exports for reusable components and `@/*` imports.
- Use semantic landmarks and a logical heading hierarchy. There must be only one `h1`.
- Keep components focused: render, data transformation, and animation logic should be separated where practical.
- Use CSS variables and Tailwind utilities; avoid broad inline component styles and `!important`.
- Use stable keys, readonly data, and plain early-return control flow.

## Accessibility and interaction

- Target WCAG 2.2 AA: keyboard access, 44px practical targets, sufficient contrast, persistent form labels, useful error association, and clear states.
- Include and preserve the skip link, Escape-close mobile menu, focus restoration, and no-scroll menu behaviour.
- Prefer native semantics to ARIA. Icon-only controls require accessible names.
- Support 200% zoom, safe-area mobile spacing, and reduced motion. Never autoplay sound or flash.

## Motion, responsive, and performance rules

- Motion must clarify hierarchy, feedback, orientation, or storytelling. Favor transform and opacity over layout properties.
- Keep scroll transforms in isolated motion components and simplify them for narrow or reduced-motion contexts.
- Build mobile-first and check 320px through 1920px for overflow, wrapping, and usable controls.
- Use `next/font`, responsive media, lazy below-fold assets, and avoid unnecessary Client Components or effects.
- Project visuals must be original and lightweight. Use `next/image` when adding meaningful raster assets.

## SEO and validation

- Maintain Metadata API fields, canonical placeholder, Open Graph/Twitter metadata, Person JSON-LD, sitemap, and robots.
- Validate with `npm run lint`, `npm run typecheck`, `npm run check:lines`, `npm run build`, and `npm run check`.
- Definition of done: all commands pass, all sections are complete and responsive, navigation/form states work, no broken intentional links exist, and no source file exceeds 150 lines.
