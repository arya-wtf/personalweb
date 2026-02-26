# Personal Website — Project Documentation

## Document Index

| # | File | Contents |
|---|---|---|
| 01 | [01-overview.md](./01-overview.md) | Project purpose, goals, tech stack, deployment model |
| 02 | [02-architecture.md](./02-architecture.md) | Full directory structure, data flow, rendering strategy, component principles |
| 03 | [03-design-system.md](./03-design-system.md) | Color palette, typography, glassmorphism specs, animations, accessibility |
| 04 | [04-cms-schema.md](./04-cms-schema.md) | Sanity schema definitions, GROQ queries, image handling, ISR revalidation |
| 05 | [05-seo-spec.md](./05-seo-spec.md) | Metadata per page, JSON-LD schemas, sitemap, robots.txt, heading rules |
| 06 | [06-pages-spec.md](./06-pages-spec.md) | Detailed layout and UX spec for every page and component |
| 07 | [07-build-plan.md](./07-build-plan.md) | Phased build steps, dependencies, env vars, post-launch checklist |

## Quick Reference

### Stack
- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (glassmorphism dark theme)
- **Sanity v3** (headless CMS, free tier)
- **Vercel** (free hosting, SSG + ISR)

### Pages
- `/` — Home (Hero, About, Featured Projects, Latest Posts)
- `/projects` — All projects + `/projects/[slug]` detail
- `/blog` — All posts + `/blog/[slug]` detail
- `/contact` — Contact form
- `/studio` — Sanity Studio

### Key Design Tokens
- Background: `from-slate-950 via-[#0f0a1e] to-slate-950`
- Glass surface: `bg-white/5 backdrop-blur-xl border-white/10`
- Accent: `from-violet-600 to-purple-600`
- Text: `text-white` / `text-white/70` / `text-white/50`

### Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server locally
npm run lint     # Run ESLint
```
