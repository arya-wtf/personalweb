# Pages Specification

## Page Inventory

| Route | Component | Data Source | Auth | Job Type |
|---|---|---|---|---|
| `/` | Home | Sanity (featured projects + latest posts) | Public | Trust & Conversion |
| `/work` | Case Studies listing | Sanity | Public | Authority / Proof |
| `/work/[slug]` | Case Study detail | Sanity | Public | Conversion Flow |
| `/writing` | Blog listing | Sanity | Public | SEO / Brand |
| `/writing/[slug]` | Blog post | Sanity | Public | SEO / Brand |
| `/playground` | Labs / Micro-SaaS | Static/Mixed | Public | Founder Personality |
| `/about` | Philosophy / Bio | Static | Public | Trust |
| `/hire` | Offers (Money Page) | Static | Public | Conversion |
| `/contact` | Contact form | Static | Public | Inbound |
| `/studio` | Sanity Studio | N/A | Sanity auth | Admin |

---

## Home Page (`/`)

### Layout
```
[Navbar]                       ← sticky top, clean line
  [Hero]                       ← Statement-first, Builder Cue, 2 CTAs, Micro-proof line
  [ProofStrip]                 ← 4 fast-paced punchlines about execution
  [ThreePillars]               ← "What I do" (Conversion UI, Product UX, Systems)
  [FeaturedWork]               ← 3 curated projects with Outcome lines
  [WritingHighlights]          ← 3 posts grouped by tag
  [SystemsUse]                 ← Very short, credible tooling list
  [OffersPreview]              ← Fast path to hiring sprints/retainers
[Footer]
```

---

## Work / Case Studies (`/work`)

### Layout
- Page hero: Title "Work", short outcome-driven description.
- Grid: `grid-cols-1 md:grid-cols-2 gap-8` (more generous spacing).
- Each Project Card:
  - Clean image/border
  - Title
  - **One-liner**
  - **Outcome line** (e.g., "Shipped in 10 days, reduced onboarding steps by 30%")
  - Mono-stack tags

### Case Study Detail Page (`/work/[slug]`)
Strict conversion-focused template, max-width prose layout.
1. **Context**: Who / industry / stage.
2. **Problem + constraints**.
3. **Approach**: 3-6 bullet points.
4. **Deliverables**: What was shipped.
5. **Outcome**: Emphasized metrics, timeline, and qualitative wins.
6. **Screens + process**: High-fidelity, simple borders.
7. **CTA Block**: "If you want this outcome, pick an offer." linking direct to `/hire`.

---

## Writing / Blog (`/writing`)

### Layout
- Page hero: "Writing", description.
- Curated, not a dump. 3 Clear themes/pillars.
- Tag filters above the post list.
- Post grid: Clean cards with author, date, and reading time.

### Blog Post Page (`/writing/[slug]`)
- **Header**: Category badge, Title, Meta. (No massive hero image, keep it editorial and clean).
- **Body**: 
  - Max reading width (e.g., `prose lg:prose-lg`) centered.
  - Required Section: **"Why this matters"** intro line right at the top.
  - Styled `<CodeBlock>` with syntax highlighting (JetBrains Mono) and copy button.
  - Callouts (frameworks/checklists) styled as distinct bordered panels.
- **Footer**: Soft CTA ("Work with me" linking to `/hire`).

---

## About Page (`/about`)
- **Headline**: "I build calm systems for fast teams."
- **Body**: Short, strong, focused on high-leverage design, improving iteration loops, and shipping frameworks.
- **Beliefs List**: 
  - Clarity beats complexity
  - Systems beat heroics
  - Proof beats opinions
  - Calm beats chaos

---

## Hire / Offers (`/hire`) — *The Money Page*

### Layout
- **Headline**: "Pick the fastest path to ship."
- **Subhead**: Direct copy about fitting timelines (landing page, overhaul, system).
- **Offer Cards (3 up)**:
  1. **Sprint**: (7-14 days) landing pages, UI handoff. CTA: "Start a Sprint".
  2. **Ongoing**: Retainer for weekly shipping teams. CTA: "Discuss Retainer".
  3. **Advisory / Audit**: Calm reset, UX audit + quick wins. CTA: "Book an Audit".
- **FAQ / Rules of Engagement microcopy**: "I reply within 24–48 hours", "Systems over heroics", etc.

---

## Contact Page (`/contact`)
- Very minimal and direct.
- Left column: Professional links, email snippet.
- Right column: Clean, hairline-bordered form (Name, Email, Subject, Message). Submit triggers a backend API route.

---

## Global Components

### Navbar Component
- Clean, editorial top bar. `border-b border-slate-200`.
- Links: `Work`, `Writing`, `Playground`, `About`.
- Right side: `Hire Me` button (Solid Primary). Theme Toggle.

### Footer Component
- Minimal footprint.
- Basic navigation reiteration.
- Social Links (GitHub, Twitter, LinkedIn).
- Minimal signature or the single subtle "signature motif" incorporated into the background.
