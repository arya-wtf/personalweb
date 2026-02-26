# Build Plan & Implementation Roadmap

## Phase 1 — Project Scaffold
**Goal**: A running Next.js dev server with Tailwind working.

### Steps
1. `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"`
2. Install additional dependencies:
   ```bash
   npm install next-sanity @sanity/image-url @portabletext/react
   npm install sanity
   npm install clsx tailwind-merge
   npm install lucide-react
   npm install @sanity/vision  # optional: GROQ playground
   ```
3. Configure `tailwind.config.ts` with custom glassmorphism tokens
4. Set up `globals.css` with Tailwind directives + custom CSS (gradient text, grid pattern)
5. Configure `next.config.js` with Sanity image domains

**Exit criteria**: `npm run dev` starts, blank page loads at localhost:3000

---

## Phase 2 — Layout Shell
**Goal**: Navbar, Footer, BackgroundGradient working across all pages.

### Steps
1. Create `BackgroundGradient.tsx` — fixed dark gradient + blobs
2. Create `Navbar.tsx` — glass nav with links, mobile menu (useState)
3. Create `Footer.tsx` — 3-column layout + social links
4. Update `app/layout.tsx` — wrap children in layout shell, import Inter font
5. Create placeholder `page.tsx` with "Coming soon" content to verify layout

**Exit criteria**: Nav and footer visible, glass effect renders, mobile responsive

---

## Phase 3 — Glass UI Components
**Goal**: Component library that all pages use.

### Steps
1. `components/ui/GlassCard.tsx` — base glass container
2. `components/ui/GlassButton.tsx` — primary + secondary variants
3. `components/ui/GlassInput.tsx` — input + textarea variants
4. `components/ui/GlassBadge.tsx` — tech tag chip
5. `components/ui/SectionHeading.tsx` — h2 + subtitle pattern
6. Test all components on a temp dev page

**Exit criteria**: All UI primitives render correctly with correct glass styling

---

## Phase 4 — Home Page Sections
**Goal**: Home page fully built with hardcoded placeholder data.

### Steps
1. `components/sections/Hero.tsx`
2. `components/sections/About.tsx`
3. `components/sections/FeaturedProjects.tsx` (with mock data)
4. `components/sections/LatestPosts.tsx` (with mock data)
5. Assemble in `app/page.tsx`

**Exit criteria**: Home page looks complete with glassmorphism design

---

## Phase 5 — All Page Routes
**Goal**: All routes exist and render with placeholder content.

### Steps
1. `app/projects/page.tsx` + `components/project/ProjectCard.tsx`
2. `app/projects/[slug]/page.tsx`
3. `app/blog/page.tsx` + `components/blog/PostCard.tsx`
4. `app/blog/[slug]/page.tsx` + `components/blog/PortableText.tsx`
5. `app/contact/page.tsx` with form UI (not yet wired)

**Exit criteria**: All routes navigable, no 404s, consistent glassmorphism styling

---

## Phase 6 — Sanity CMS Setup
**Goal**: Sanity project configured, schemas defined, studio accessible.

### Steps
1. Create Sanity project at sanity.io (free tier)
2. Set up `sanity/env.ts` with typed env var accessors
3. Create schemas: `blockContent.ts`, `author.ts`, `post.ts`, `project.ts`
4. Register schemas in `sanity/schemas/index.ts`
5. Configure `sanity/sanity.config.ts`
6. Add Sanity Studio route at `app/studio/[[...tool]]/page.tsx`
7. Create `sanity/lib/client.ts` and `sanity/lib/image.ts`
8. Create `sanity/lib/queries.ts` with all GROQ queries
9. Add `.env.local` with real project ID + dataset
10. Add sample content in Sanity Studio (1 author, 3 posts, 3 projects)

**Exit criteria**: Sanity Studio loads at `/studio`, sample content published

---

## Phase 7 — Connect Pages to Sanity
**Goal**: All pages display real Sanity content.

### Steps
1. Home: wire `FeaturedProjects` + `LatestPosts` to Sanity queries
2. `/projects`: fetch all projects from Sanity
3. `/projects/[slug]`: `generateStaticParams` + fetch single project
4. `/blog`: fetch all posts from Sanity
5. `/blog/[slug]`: `generateStaticParams` + fetch single post + `PortableText` renderer
6. Implement `sanity/lib/image.ts` usage across all image elements

**Exit criteria**: Real Sanity content renders on all pages

---

## Phase 8 — SEO Implementation
**Goal**: All SEO signals in place.

### Steps
1. `generateMetadata()` on all pages (static + dynamic)
2. OG/Twitter meta tags in metadata objects
3. `components/seo/JsonLd.tsx` component
4. Inject Person + WebSite JSON-LD in root `layout.tsx`
5. Inject BlogPosting JSON-LD on blog post pages
6. `app/sitemap.ts` — dynamic from Sanity slugs
7. `app/robots.ts` — allow all, point to sitemap
8. Verify canonical URLs are set
9. Check heading hierarchy on all pages

**Exit criteria**: `<title>`, meta description, og:image, JSON-LD present on all pages; sitemap.xml accessible

---

## Phase 9 — Contact Form
**Goal**: Working contact form that sends emails.

### Steps
1. Create `app/api/contact/route.ts` (Next.js API route)
2. Install Resend: `npm install resend`
3. Implement form submission handler with validation
4. Add honeypot field for spam protection
5. Wire form submit in `app/contact/page.tsx` (client component)
6. Test success + error states

**Exit criteria**: Form submits, email received, success/error UI shown

---

## Phase 10 — ISR Revalidation
**Goal**: Content updates in Sanity reflect on site without full rebuild.

### Steps
1. Add `revalidate = 60` to data-fetching pages
2. Create `app/api/revalidate/route.ts`
3. Configure Sanity webhook in Sanity dashboard
4. Test: publish new post → revalidation fires → page updates

**Exit criteria**: Publishing in Sanity Studio reflects on site within 60 seconds

---

## Phase 11 — Polish & Verification
**Goal**: Production-ready.

### Steps
1. `npm run build` — fix any TypeScript errors or build failures
2. `npm run lint` — fix any ESLint warnings
3. Screenshot each page, verify glassmorphism renders correctly
4. Verify mobile responsiveness on all pages
5. Run Lighthouse audit (target: Performance > 90, SEO = 100)
6. Check all internal links work
7. Verify sitemap.xml output is valid
8. Verify JSON-LD with Google's Rich Results Test

**Exit criteria**: Clean build, no errors, Lighthouse SEO = 100

---

## Environment Variables Reference

```env
# .env.local (never commit to git)

# Sanity (public - safe to expose)
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz
NEXT_PUBLIC_SANITY_DATASET=production

# Sanity (private)
SANITY_API_TOKEN=sk...  # Read token for ISR revalidation
SANITY_REVALIDATE_SECRET=your-random-secret-string

# Email (contact form)
RESEND_API_KEY=re_...

# Site URL (for canonical URLs and sitemap)
NEXT_PUBLIC_SITE_URL=https://yoursite.com
```

## Dependencies Reference

```json
{
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "react-dom": "^18.x",
    "typescript": "^5.x",
    "tailwindcss": "^3.x",
    "next-sanity": "^7.x",
    "sanity": "^3.x",
    "@sanity/image-url": "^1.x",
    "@portabletext/react": "^3.x",
    "clsx": "^2.x",
    "tailwind-merge": "^2.x",
    "lucide-react": "^0.x",
    "resend": "^2.x"
  },
  "devDependencies": {
    "@types/node": "^20.x",
    "@types/react": "^18.x",
    "eslint": "^8.x",
    "eslint-config-next": "^14.x"
  }
}
```

## Git Branching Strategy
```
main          ← production (auto-deploys to Vercel)
develop       ← integration branch
feature/xxx   ← individual features
```

## Post-Launch Checklist
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Set up Vercel Analytics (free tier)
- [ ] Configure Sanity webhook for ISR revalidation
- [ ] Add custom domain in Vercel
- [ ] Set env vars in Vercel dashboard
- [ ] Test contact form in production
- [ ] Monitor Core Web Vitals in Google Search Console
