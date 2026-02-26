# Project Overview

## Purpose
A personal website for a tech professional and entrepreneur. The site serves as:
- A professional portfolio showcasing projects and work
- A blog for thought leadership, SEO content marketing, and establishing authority
- A contact hub for inbound leads and collaborations

## Goals
1. **SEO-first**: Rank for personal brand keywords, attract inbound traffic via blog
2. **CMS-driven**: All content (blog posts, projects, bio) managed via Sanity — no code changes needed to publish
3. **Performance**: Static-generated pages served from CDN, sub-1s load times
4. **Design**: Memorable, modern glassmorphism dark theme that reflects a tech/startup aesthetic
5. **Scalable**: Clean architecture that can grow — add new content types, pages, or features without major refactors

## Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| Framework | Next.js 14+ (App Router) | SSG + ISR, built-in SEO, file-based routing, TypeScript native |
| Language | TypeScript | Type safety, better DX, fewer runtime bugs |
| Styling | Tailwind CSS v3 | Utility-first, glassmorphism utilities built-in (backdrop-blur, bg-opacity) |
| CMS | Sanity v3 | Schemas in code, GROQ queries, generous free tier, real-time studio |
| Deployment | Vercel (free tier) | Native Next.js, CDN edge network, ISR support, auto-deploy from GitHub |
| Package manager | npm | Standard, no extra setup needed |

## Deployment Model
- **Build strategy**: Static Site Generation (SSG) with Incremental Static Regeneration (ISR)
- **How it works**: Pages are pre-built at deploy time. Blog/project pages revalidate every 60 seconds (ISR), so new Sanity content goes live without a full rebuild.
- **Hosting**: Vercel free tier (100GB bandwidth/month, unlimited personal projects)
- **CMS**: Sanity cloud free tier (3 users, 500k API requests/month, 20GB asset storage)

## Repository Structure
```
personalwebsite/
├── app/                    # Next.js App Router pages
├── components/             # Reusable React components
├── sanity/                 # Sanity CMS config, schemas, client
├── lib/                    # Shared utilities
├── public/                 # Static assets (favicon, OG images)
├── docs/                   # This documentation
└── ...config files
```
