# Implementation Plan: Personal Website Continuation

Based on a thorough review of the existing specifications in the `docs/` directory, this document outlines the current state and the exact plan to implement the personal website.

## 1. Current State Assessment
After reviewing the project files (specifically `package.json`, `app/` structure, and missing configuration files):
- **Completed**: Next.js 16 scaffold initialized with React 19, TypeScript, and Tailwind CSS v4.
- **Pending/Missing**: 
  - Required auxiliary packages (`next-sanity`, `lucide-react`, `clsx`, etc.) are not yet installed.
  - Tailwind configuration for the specific glassmorphism dark theme tokens hasn't been implemented yet.
  - Phase 2 (Layout Shell) and beyond are entirely untouched.

We are currently at **Phase 1 (Step 2)** of the `07-build-plan.md`.

---

## 2. Action Plan

### Phase 1: Complete the Scaffold & Configuration
The first priority is to finish setting up the foundational tools and styling variables defined in the Design System.

1. **Install Dependencies**
   - Run `npm install next-sanity @sanity/image-url @portabletext/react sanity`
   - Run `npm install clsx tailwind-merge lucide-react`
   - Run `npm install resend` (for the contact form later)
   
2. **Configure Tailwind CSS v4**
   - Integrate the specific Design System colors (e.g., violet-purple accent gradients, deep dark background colors`#020617`, `#0f0a1e`, `#8b5cf6`, `#a855f7`) directly into `app/globals.css` (Tailwind v4 style).
   - Set up custom utilities for the frosted glass effects (`bg-white/5 backdrop-blur-xl border border-white/10`).
   - Create custom CSS classes for the `gradient-text`.

3. **Configure Next.js**
   - Update `next.config.ts` with image domains (`cdn.sanity.io`) to allow Sanity image loading.

### Phase 2: Implement Layout Shell
1. Create `components/layout/BackgroundGradient.tsx` to handle the fixed dark gradient and blobs as defined in `03-design-system.md`.
2. Create `components/layout/Navbar.tsx` applying the glass styling and sticky positioning.
3. Create `components/layout/Footer.tsx`.
4. Update `app/layout.tsx` to include `Inter` (and potentially `JetBrains Mono` for code blocks), and wrap the children inside the `Navbar`, `BackgroundGradient`, and `Footer`.

### Phase 3: Build Glass UI Primitives
Based on `03-design-system.md`, construct the basic reusable primitives:
1. `components/ui/GlassCard.tsx`
2. `components/ui/GlassButton.tsx` (primary and secondary variants)
3. `components/ui/GlassInput.tsx`
4. `components/ui/GlassBadge.tsx`
5. `components/ui/SectionHeading.tsx`

### Phase 4: Construct Home Page Sections (Placeholder Data)
Construct the specific sections defined in `06-pages-spec.md` for the home page layout.
1. `components/sections/Hero.tsx`
2. `components/sections/About.tsx`
3. `components/sections/FeaturedProjects.tsx`
4. `components/sections/LatestPosts.tsx`
5. Assemble them into `app/page.tsx`.

### Phase 5: Build All Target Route Shells
Create the scaffolding for the other pages defined in the architecture.
1. `/projects/page.tsx` + `ProjectCard.tsx`
2. `/projects/[slug]/page.tsx`
3. `/blog/page.tsx` + `PostCard.tsx`
4. `/blog/[slug]/page.tsx`
5. `/contact/page.tsx` with the glass UI form elements integrated.

### Phase 6: Sanity CMS Setup & Schema Registry
1. Initialize typed environment variables in `sanity/env.ts`.
2. Map the models from `04-cms-schema.md` to code:
   - `sanity/schemas/post.ts`
   - `sanity/schemas/project.ts`
   - `sanity/schemas/author.ts`
   - `sanity/schemas/blockContent.ts`
3. Export them from `sanity/schemas/index.ts` and set up the Sanity Studio configuration inside `sanity/sanity.config.ts`.
4. Add the Sanity Studio mount route at `app/studio/[[...tool]]/page.tsx`.

### Phase 7: Fetch & Connect CMS to Pages
1. Create `sanity/lib/client.ts` and `sanity/lib/image.ts`.
2. Create `sanity/lib/queries.ts` mapping to the GROQ projections in `04-cms-schema.md`.
3. Swap out the placeholder data on the Home, Projects, and Blog pages for actual Server Component data queries.
4. Implement `generateStaticParams` for `/projects/[slug]` and `/blog/[slug]`.

### Phase 8: Apply SEO & Structured Data Specs
1. Map the Next.js `generateMetadata` function across all dynamic and static page routes following `05-seo-spec.md`.
2. Setup `app/sitemap.ts` to fetch slugs from Sanity and generate the XML.
3. Setup `app/robots.ts`.
4. Create the `components/seo/JsonLd.tsx` component and inject the `Person`, `WebSite`, and `BlogPosting` schemas on the appropriate pages.

### Phase 9: Contact Form Wiring
1. Create the `app/api/contact/route.ts` using the Resend package installed in Phase 1.
2. Form validation logic, loading state, success/error feedback state within the Contact page.
3. Add a honeypot field.

### Phase 10: ISR Revalidation Route
Implement `app/api/revalidate/route.ts` to allow Sanity webhooks to trigger static cache purging, enabling instant data publishing.

---

## Technical Notes & Strict Constraints
- **Tailwind v4 Impact**: The specs originally referenced Tailwind v3 (`tailwind.config.ts`). Since the project is bootstrapped using **Tailwind v4** (`@tailwindcss/postcss`), all design tokens, custom colors, theme configurations must be written in `app/globals.css` using the new Tailwind v4 `@theme` directive, not `tailwind.config.ts`.
- **Server Components Paradigm**: Enforce Next.js App Router rules. Use `'use client'` strictly for interactivity (e.g., mobile nav toggling, contact form state).
- **Responsive Animations**: Favor CSS transitions over JS engines. Follow the 600ms fade-in duration requirement.

## Next Steps
Once approved, we will immediately begin the execution of **Phase 1** (installing dependencies) and **Phase 2** (implementing the global CSS design tokens and the layout shell).
