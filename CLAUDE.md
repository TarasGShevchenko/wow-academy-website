@AGENTS.md

# WOW Academy

One-page lead site for the WOW Academy driving school in Kyiv (Instagram @wow.academy.kyiv, linked
from the profile header). All user-facing copy is Ukrainian and addresses the reader informally
("ти"), like the school's Instagram. Leads go to the owner's Telegram; there is no database.
Architecture follows `../driving-website` (the owner's earlier driving-school site).

## Current stage: design 4 chosen

- The client chose variant 4: `/` (`app/page.tsx`) renders `DesignLicense` with the real metadata.
- The drafts stay for reference under `/drafts` (picker) and `/drafts/v1`–`/drafts/v6`
  (`DesignCream`, `DesignWine`, `DesignRoad`, `DesignLicense`, `DesignStories`, `DesignTicket`, plus
  the floating `DesignSwitcher`). `app/drafts/layout.tsx` makes them noindex and 404 in production
  (`VERCEL_ENV === 'production'`), so they open only on staging, previews and locally.
- Later: delete `app/drafts`, the other `components/Design*`, `DesignSwitcher` and `designs` in
  `constants`, and split `DesignLicense` into `Section*` components (one folder each, like
  driving-website).
- Content is placeholder: hours `ХХ` and prices `Х ХХХ` (only БАЗА = 10 hours is real), contacts
  in `data/index.ts`, photos (`PhotoPlaceholder`), advantages 3–4. Course codes and descriptions
  come from the old Google Site/Form and are real.

## Stack

- Next.js 16 (App Router) + React 19, TypeScript strict, pnpm
- Tailwind CSS v4 via `@tailwindcss/postcss`, no `tailwind.config.*`: brand tokens are `@theme`
  in `app/globals.css` (`cream`, `cream-50/100`, `sun`, `wine`, `wine-700/900`, `sky`,
  `sky-100`, `cocoa`) and fonts (`font-sans` Montserrat, `font-display` Comfortaa,
  `font-latin` Sora)
- framer-motion, lucide-react, libphonenumber-js
- Next 16 has breaking changes: check `node_modules/next/dist/docs/` before using an unfamiliar API

## Architecture

- SSG: every page is static (`dynamic = 'force-static'`); the only server code is
  `app/api/telegram/route.ts`: POST `{ name, phone, course }` → Telegram Bot API (HTML, escaped).
- `components/<Name>/<Name>.tsx` + `index.ts`, named exports, re-exported from
  `components/index.ts`; shared pieces in `components/common/`.
- `components/common/LeadForm` is the one form (name, phone with fixed +380 mask, course). Designs
  pass a `LeadFormTheme` of classes; logic is in `utils/useLeadForm.ts`. Success shows a message in
  place of the form (no thank-you page).
- `context/LeadContext`: the selected course; `chooseCourse(code)` preselects it and scrolls to
  `#form` (used by course cards and the course finder).
- `data/index.ts` courses/advantages/steps/contacts, `types/index.ts`, `constants/index.ts`
  (also imported by `next.config.ts`, so no `@/` imports there).
- Logo: `components/common/Logo` (`Logo`, `LogoMark`, `currentColor`), paths traced from the brand
  PNGs in `paths.ts`; the road is a hole, keep `fillRule="evenodd"`. Files: `public/logo/*.svg`,
  `app/icon.png`, `app/apple-icon.png`, `public/img/og.png`.
- SEO: `utils/seo.ts` (`getPageMetadata`, JSON-LD `DrivingSchool`), `app/sitemap.ts`, `app/robots.ts`.
- Analytics: `components/Analytics` loads GA4 / Meta Pixel (`NEXT_PUBLIC_GA_ID`,
  `NEXT_PUBLIC_META_PIXEL_ID`) only on `PRODUCTION_HOST`; `trackLead()` fires `generate_lead` /
  `Lead` after a sent form.

## Instagram in-app browser

Visitors come from the Instagram profile link, so the site runs in Instagram's in-app browser
(WKWebView on iOS, Android WebView), with its own top and bottom bars: about 390×660 visible.

- Check first screens at that size: the main button or the form must be visible without scrolling.
- Full-height blocks use `svh`, not `vh`. Fixed bottom bars pad with `env(safe-area-inset-bottom)`
  (`viewportFit: 'cover'` in the layout).
- External links go through `ExternalLink`: a new tab outside, same tab inside the app (new tabs are
  unreliable there; instagram.com and `ig.me` links hand over to the app). "Write us" uses
  `INSTAGRAM_DM_URL` (opens Direct).
- `text-size-adjust: 100%` stops Android from inflating text; each design sets the `<html>`
  background (`data-design` + `:has` in `globals.css`) so iOS overscroll doesn't flash white.

## Conventions

- Prettier: no semicolons, single quotes, trailing commas `es5`, width 100, Tailwind class sorting
  (`tailwindStylesheet` points at `app/globals.css` so brand classes sort too).
- Import via `@/`. Client components only where needed (`'use client'`).
- Sora has no Cyrillic: `font-latin` only for Latin text and digits (hours, prices).
- Mobile first: almost all traffic comes from Instagram on phones. Inputs are `text-base` (16px) so
  iOS doesn't zoom.
- Global CSS that utilities must be able to override goes in `@layer base` (unlayered CSS beats
  every Tailwind utility).
- Motion: one load moment per page, plus motion that answers a tap (accordion, tabs, form).
  `MotionProvider` applies `reducedMotion="user"`.

## Constraints

- Env (`.env.example`): `NEXT_PUBLIC_BASE_URL` (set in Vercel per environment:
  `https://wow-academy.com.ua` for production, `https://staging.wow-academy.com.ua` for preview;
  localhost without it), `NEXT_PUBLIC_INSTAGRAM_URL`,
  `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.
- Never read, print or commit `.env.local`. Never move `TELEGRAM_*` into `NEXT_PUBLIC_` or client code.
- `PRODUCTION_HOST` in `constants/index.ts` is `wow-academy.com.ua`: only it (and `www.`) may be
  indexed and runs analytics; every other host (`*.vercel.app`, previews, localhost) gets
  `X-Robots-Tag: noindex` (`next.config.ts`). Staging is https://staging.wow-academy.com.ua.
- Branches: `feature/*` → PR → `stage` (Vercel Preview, https://staging.wow-academy.com.ua) → PR → `master` (production,
  https://wow-academy.com.ua). Merge commits only, merged branches are deleted. GitHub
  rulesets: "protected branches" (`master`, `stage`: PR only, no force-push or deletion) and
  "master only from stage" (requires the `.github/workflows/branch-flow.yml` check).

## Commands

- `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm exec tsc --noEmit` (after a build or `next dev`,
  which generate route types such as `LayoutProps`), `pnpm exec prettier --write <files>`.
- No tests. Verify with lint + type check + build, and look at UI changes at 390px and desktop.

## Making changes

- Keep diffs scoped; don't add dependencies without asking; match the patterns above.
- Ask before deleting files, changing `next.config.ts`, env var names or the `/api/telegram` shape.
- Don't commit or push unless asked.
