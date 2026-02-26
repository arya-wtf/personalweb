# Architecture Specification

## Directory Structure (Full)

```
personalwebsite/
│
├── app/                                   # Next.js App Router
│   ├── layout.tsx                         # Root layout: fonts, global styles, Navbar, Footer
│   ├── page.tsx                           # Home page (Hero + About + FeaturedProjects + LatestPosts)
│   ├── globals.css                        # Global CSS (Tailwind directives + custom)
│   │
│   ├── projects/
│   │   ├── page.tsx                       # Projects listing page
│   │   └── [slug]/
│   │       └── page.tsx                   # Individual project detail
│   │
│   ├── blog/
│   │   ├── page.tsx                       # Blog listing page (paginated)
│   │   └── [slug]/
│   │       └── page.tsx                   # Individual blog post
│   │
│   ├── contact/
│   │   └── page.tsx                       # Contact page with form
│   │
│   ├── sitemap.ts                         # Dynamic sitemap (pulls slugs from Sanity)
│   └── robots.ts                          # robots.txt rules
│
├── components/
│   │
│   ├── ui/                                # Generic, reusable primitives
│   │   ├── GlassCard.tsx                  # Frosted glass container card
│   │   ├── GlassButton.tsx                # CTA and action buttons
│   │   ├── GlassInput.tsx                 # Text input / textarea with glass style
│   │   ├── GlassBadge.tsx                 # Tag/badge (e.g. tech stack chips)
│   │   └── SectionHeading.tsx             # Consistent section title + subtitle
│   │
│   ├── layout/                            # Page structure components
│   │   ├── Navbar.tsx                     # Sticky frosted glass nav with mobile menu
│   │   ├── Footer.tsx                     # Footer with links and social icons
│   │   └── BackgroundGradient.tsx         # Fixed animated dark gradient background
│   │
│   ├── sections/                          # Full-width page sections
│   │   ├── Hero.tsx                       # Hero: name, title, CTA buttons, decorative blobs
│   │   ├── About.tsx                      # About: bio text, skills grid, profile photo
│   │   ├── FeaturedProjects.tsx           # 3 featured project glass cards
│   │   └── LatestPosts.tsx                # 3 latest blog post glass cards
│   │
│   ├── blog/
│   │   ├── PostCard.tsx                   # Blog post card for listing pages
│   │   └── PortableText.tsx               # Sanity Portable Text renderer with custom styles
│   │
│   ├── project/
│   │   └── ProjectCard.tsx                # Project card for listing pages
│   │
│   └── seo/
│       └── JsonLd.tsx                     # JSON-LD structured data injector
│
├── sanity/
│   ├── sanity.config.ts                   # Sanity studio configuration
│   ├── env.ts                             # Typed env vars (projectId, dataset, token)
│   ├── schemas/
│   │   ├── index.ts                       # Schema registry
│   │   ├── post.ts                        # Blog post content type
│   │   ├── project.ts                     # Project content type
│   │   ├── author.ts                      # Author content type
│   │   └── blockContent.ts               # Rich text block content definition
│   └── lib/
│       ├── client.ts                      # Sanity client (read + preview)
│       ├── image.ts                       # Sanity image URL builder
│       └── queries.ts                     # All GROQ query strings
│
├── lib/
│   ├── utils.ts                           # cn() class merger, date formatters, reading time
│   └── types.ts                           # Shared TypeScript interfaces
│
├── public/
│   ├── favicon.ico
│   ├── og-image.png                       # Default Open Graph image (1200x630)
│   └── icons/                             # Tech stack SVG icons
│
├── docs/                                  # Project documentation (this folder)
│
├── .env.local.example                     # Template for required env vars
├── next.config.js                         # Next.js config (image domains, etc.)
├── tailwind.config.ts                     # Extended Tailwind (glass utilities, fonts, animation)
├── tsconfig.json
└── package.json
```

## Data Flow

```
Sanity Studio (cloud)
    → GROQ query (at build time or ISR revalidation)
    → Next.js Server Component
    → Static HTML page
    → Served from Vercel CDN edge
```

## Rendering Strategy per Page

| Page | Strategy | Revalidation |
|---|---|---|
| `/` (Home) | SSG | 60 seconds (ISR) |
| `/projects` | SSG | 60 seconds (ISR) |
| `/projects/[slug]` | SSG + generateStaticParams | 60 seconds (ISR) |
| `/blog` | SSG | 60 seconds (ISR) |
| `/blog/[slug]` | SSG + generateStaticParams | 60 seconds (ISR) |
| `/contact` | SSG | No revalidation (static) |
| `/sitemap.xml` | Dynamic | 3600 seconds |
| `/robots.txt` | Static | Never |

## Component Architecture Principles

1. **Server Components by default** — all data fetching happens server-side (no client waterfalls)
2. **Client Components only when needed** — `'use client'` only for: Navbar mobile menu toggle, Contact form, any interactive widgets
3. **Props over context** — data passed down via props, not global state
4. **Colocation** — each component owns its own types, no separate `types/` folder per component
5. **No barrel exports** — import directly from component files to keep tree-shaking clean
