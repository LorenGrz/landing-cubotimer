# AGENTS.md

Single source of truth for humans and AI agents working on this repo. If this file and the code
disagree, the code wins: fix this file.

## Purpose

Static portfolio landing for **CuboTimer** (separate repo, `LorenGrz/CuboTimer`): a minimalist
Rubik's cube timer from 2x2 to 7x7 (hold half a second, release to start; scramble, the scrambled
cube's faces, ao5/ao12/ao100). This repo has **no logic of its own**: it shows real screenshots of
the live app and links to the app (https://lorengrz.github.io/CuboTimer/) and its repo. The page is
in Spanish (rioplatense). Live: https://lorengrz.github.io/landing-cubotimer/

Sibling repos of the same pattern: `landing-anotadortruco`, `landing-humandetector` and the other
`landing-*` repos.

## Map

| Path | What it holds |
|---|---|
| `app/layout.tsx` | Fonts (Martian Mono, Instrument Sans via `next/font`), head tags (title, description, Open Graph, Twitter, icon, theme-color, `page-type`/`site-kind` metas), the motion layer's CSS and head scripts |
| `app/page.tsx` | The page: header, hero (`idle`), three steps (`ready`), features as a text list (`light`), screenshots (`times`, `notation`, `big`), closing footer (`running`). Each split is 6+6 columns with the screenshot on a `Stage` panel |
| `app/globals.css` | The app's Oscuro and Claro palettes as CSS tokens (`--font-display` for the headings), the section box (one section per screen), buttons |
| `tailwind.config.ts` | The same palette as Tailwind colours, kept in sync by hand with the app's `app/globals.css`; only the tokens the page uses |
| `components/PhoneShot.tsx` | A screenshot in a phone frame |
| `components/KitMotion.tsx` | Loads `motion.js` after hydration |
| `lib/base.ts` | `BASE` (the basePath for `public/` files) and the outside URLs |
| `public/capturas/` | Real 390x844 screenshots of the live app (https://lorengrz.github.io/CuboTimer/), WebP at 520px wide (460 for `running`, shown smaller), sized for the perf check; every picture of the app on the page is one of these |
| `public/assets/` | Unchanged copies of the taste kit: `motion/` (hero entrance, hover, press) |
| `public/og.jpg`, `public/icon.svg`, `public/icon-192.png` | Share image (three screenshots on the app's ground) and the app's own icons |

## Stack and decisions

- Next.js 16 App Router with `output: 'export'`, `images.unoptimized`, `trailingSlash`, and
  `basePath: '/landing-cubotimer'` only under GitHub Actions. `next/image` and plain tags do not
  prefix the basePath for `public/` files: use `BASE` from `lib/base.ts`.
- Tailwind CSS 3, TypeScript strict, npm with `package-lock.json`.
- The look is the app's own: palette and type come from CuboTimer.
- The layout departs from `landing-anotadortruco` where the taste gate asked for it: every split is
  6+6 columns with the screenshot on a `Stage` panel, features are a list (a card row of four copies
  failed `card-layout`). The page has no dealt moment: the `word-highlight` statement (`#foco`) was
  removed on 2026-12-22 at Loren's request (it said nothing the page needed), so the taste gate's
  `moment-none` is Loren's decision, not a defect to fix.
- The app appears only in real screenshots: no HTML drawings or mocks of its UI, and every claim
  on the page is checked against the app repo.
- The taste kit files in `public/assets/` stay unchanged copies (its gate compares them with the
  skill). They change the DOM, so `KitMotion` loads them after React hydrates.
- Next 16 has no `next lint`: `npm run lint` runs ESLint with `eslint-config-next`.

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies (Node 22) |
| `npm run dev` | Dev server at `localhost:3000` |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |

## Deploy

`.github/workflows/deploy.yml` runs on every push to `master` (and by hand): Node 22, `npm ci`,
`npm run build`, then deploys `./out` to GitHub Pages.

## Workflow

- Base branch `master`; work on a branch and merge into `master` (merging deploys).
- Conventional Commits.
- Screenshots of the live app: capture at 390x844 (2x) with a few solves stored, save as WebP in
  `public/capturas/`, real `alt` text and no captions.
- `.taste-skill/` and `shots/` are local tool output and stay out of git.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
