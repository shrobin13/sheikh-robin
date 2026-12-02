# Sheikh Nashid Mahmud Robin — Portfolio

Cinematic Western-noir developer portfolio for **Sheikh Nashid Mahmud Robin**, built with Next.js App Router, TypeScript (strict), Tailwind CSS, Framer Motion, Lenis, MDX (`next-mdx-remote`), and Shiki.

## Setup

```bash
pnpm install
# Optional: refresh build-time Codeforces stats into src/lib/data/codeforces.json
node --experimental-strip-types scripts/fetch-codeforces.ts
pnpm dev
```

Production build & checks:

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/eslint src
pnpm build
```

## Animation Map

| Effect | File | Trigger | Reduced-Motion Fallback |
| :--- | :--- | :--- | :--- |
| Preloader split | `src/components/motion/Preloader.tsx` | Mount once per `sessionStorage` flag (`noir_preloader_seen`), skippable via button or `Enter` | Disabled completely |
| Hero line split & ember underline | `src/components/motion/SplitLine.tsx` | Mount on Hero | Renders immediately at `y: 0`, static underline |
| Scroll-driven hero scale/fade | `src/components/home/Hero.tsx` | `useScroll` on hero section | Static scale `1` and opacity `1` |
| Pinned horizontal film strip | `src/components/home/FilmStrip.tsx` | `useScroll` on desktop (`md+`) track | Vertical stack with static frames |
| Section scroll reveal | `src/components/motion/Reveal.tsx` | `whileInView` (`once: true`, `margin: -15%`) | Static `<div>` with no motion |
| Velocity-linked marquee | `src/components/motion/Marquee.tsx` | `useAnimationFrame` + `useVelocity(scrollY)` | Static wrapped flex row |
| Magnetic contact CTA | `src/components/motion/Magnetic.tsx` | Mouse within `80px` (`pointer: fine` only) | Disabled on touch & reduced motion |
| Film grain drift | `src/components/shell/Grain.tsx` | CSS `transform` loop | Static grain layer |
| Letterbox push-in | `src/components/shell/Letterbox.tsx` | `useScroll` `scaleY` on top/bottom bars | Static bars |
| Ember horizon parallax | `src/components/shell/EmberHorizon.tsx` | `useScroll` `translateY` | Static horizon line |
| Running timecode | `src/components/shell/Timecode.tsx` | `useScroll` progress | Static `00:00:00` |
| Work row hover & preview follower | `src/components/work/WorkList.tsx`, `src/components/work/PreviewFollower.tsx` | Row hover (`pointer: fine` only) | Static rows, no floating preview |
| Custom `VIEW` cursor | `src/components/motion/CustomCursor.tsx` | Work row hover (`pointer: fine` only) | Disabled on touch & reduced motion |
| Case study SVG diagrams | `src/components/case/Architecture.tsx` | `useScroll` `pathLength` | Full paths (`pathLength = 1`) |
| Case study scroll progress bar | `src/components/case/ProgressBar.tsx` | `useScroll` `scaleX` | Hidden |
| Route curtain wipe | `src/components/motion/PageTransition.tsx` | `pathname` change (`AnimatePresence`) | Disabled |
| Codeforces chart & count-up | `src/components/home/Stats.tsx` | `whileInView` | Immediate final values & full path |

## TODO Placeholders

- `public/resume.pdf`: Replace placeholder 1-page PDF with final resume PDF.
- `content/projects/notekoi.mdx`: Add `liveUrl` and `docsUrl` (Swagger / OpenAPI) when deployed, plus screenshots/demo video.
- `content/projects/fecpc.mdx`: Add `liveUrl` and `docsUrl`, plus screenshots/demo video.
- `content/projects/gearup.mdx`: Add `docsUrl`, plus screenshots/demo video.
- `content/projects/ledgerlens.mdx`: Add `githubUrl`, `liveUrl`, `docsUrl`, and screenshots/demo video.
- `src/lib/site-data.ts`: Add projects for `Python` and `MongoDB` in `SKILL_CAST` (currently marked `TODO: add project`).
- `src/app/uses/page.tsx`: Add exact workstation hardware/peripheral specs (`TODO`).
- `src/app/rss.xml/route.ts`: Update `siteUrl` from `https://sheikhrobin.dev` to production domain.
- `content/posts/*.mdx`: Expand the 3 placeholder draft posts (`draft: true`).
