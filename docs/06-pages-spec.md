# Pages Specification

## Page Inventory

| Route | Component | Data Source | Auth |
|---|---|---|---|
| `/` | Home | Sanity (featured projects + latest posts) | Public |
| `/projects` | Projects listing | Sanity | Public |
| `/projects/[slug]` | Project detail | Sanity | Public |
| `/blog` | Blog listing | Sanity | Public |
| `/blog/[slug]` | Blog post | Sanity | Public |
| `/contact` | Contact form | Static | Public |
| `/studio` | Sanity Studio | N/A | Sanity auth |

---

## Home Page (`/`)

### Layout
```
[BackgroundGradient]           ← fixed, behind everything
[Navbar]                       ← sticky top
  [Hero]                       ← full viewport height section
  [About]                      ← ~600px section
  [FeaturedProjects]           ← 3-column grid
  [LatestPosts]                ← 3-column grid
[Footer]
```

### Hero Section
- **Left content** (or centered on mobile):
  - Small badge: `"Available for opportunities"` with pulsing green dot
  - H1: `"Hi, I'm [Name]"` — gradient text
  - Subtitle: `"Tech Entrepreneur & Developer"` — muted white
  - Paragraph: 2-sentence bio tagline
  - Two CTA buttons: Primary `"View My Work"` → `/projects`, Secondary `"Read My Blog"` → `/blog`
  - Social icons row: GitHub, LinkedIn, Twitter
- **Right content** (desktop only):
  - Profile photo in a glass circle frame
  - Floating decoration blobs behind photo
- **Background**: Grid pattern overlay + gradient blobs

### About Section
- Section heading: "About Me"
- Left: 2–3 paragraph bio text
- Right: Skills grid — 12–16 tech/tool icons (React, Next.js, TypeScript, Node.js, PostgreSQL, etc.) as glass badge chips
- Decorative: Glass card wrapping the bio

### Featured Projects
- Section heading: "Featured Projects" + link "View All →" to `/projects`
- 3 GlassCards in a responsive grid (1 col mobile, 3 col desktop)
- Each card: cover image, project title, short description, tech stack badges, "View Project" link

### Latest Posts
- Section heading: "Latest Posts" + link "View All →" to `/blog`
- 3 PostCards in a responsive grid
- Each card: cover image, category badge, title, excerpt, date, reading time, "Read More" link

---

## Projects Page (`/projects`)

### Layout
- Page hero: Title "Projects", short description, gradient heading
- Filter bar (optional v1): All | Open Source | Products | Client Work
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Each ProjectCard:
  - Cover image (16:9 ratio)
  - Title (H2/H3)
  - Description (2 lines, truncated)
  - Tech stack badges (max 4 shown, "+N more")
  - Links: GitHub icon button + Live Demo icon button

### Project Detail Page (`/projects/[slug]`)
- **Hero**: Full-width cover image with glass overlay containing title + tech badges
- **Content section** (max-w-3xl centered):
  - H1: project title
  - Meta row: date published, tech stack
  - Links: GitHub + Live Demo buttons
  - Body: Portable Text rendered content
- **Sidebar** (desktop): Related projects (same tech stack)
- **Bottom**: "← Back to Projects" link

---

## Blog Page (`/blog`)

### Layout
- Page hero: Title "Blog", description "Writing about tech, startups, and building things."
- Post grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Each PostCard:
  - Cover image (16:9)
  - Category badge
  - Title (H2)
  - Excerpt (3 lines, truncated)
  - Footer: author avatar, date, reading time

### Blog Post Page (`/blog/[slug]`)

```
[Navbar]
[Article]
  [PostHeader]
    - Category badge
    - H1: title
    - Meta: author, date published, reading time
    - Cover image (full width, max-h-[500px] object-cover)
  [PostBody]
    - max-w-3xl centered
    - Portable Text with custom component mapping:
        h2 → styled H2 with left border accent
        h3 → styled H3
        blockquote → glass blockquote card
        code → syntax highlighted code block (Prism.js)
        image → Next.js Image with caption
        link → styled anchor with external indicator
  [PostFooter]
    - Tags/categories
    - Share buttons (Twitter, LinkedIn, copy link)
    - Author card (glass card with photo, name, bio)
  [RelatedPosts]
    - 2–3 posts from same category
[Footer]
```

### Reading Time Calculation
```typescript
export function readingTime(body: any[]): string {
  // Count words in all text blocks
  const wordCount = body
    .filter(b => b._type === 'block')
    .flatMap(b => b.children)
    .filter(c => c._type === 'span')
    .reduce((acc, c) => acc + c.text.split(/\s+/).length, 0)
  const minutes = Math.ceil(wordCount / 200)
  return `${minutes} min read`
}
```

---

## Contact Page (`/contact`)

### Layout
```
[PageHero]
  H1: "Get In Touch"
  Subtitle text

[Two-column grid] (stacks on mobile)
  Left: Contact info
    - Email address (with icon)
    - LinkedIn link
    - Twitter link
    - Brief "what I'm open to" text

  Right: Glass contact form
    - Name input (GlassInput)
    - Email input (GlassInput)
    - Subject input (GlassInput)
    - Message textarea (GlassInput, 6 rows)
    - Submit button (GlassButton primary)
    - Success/error state feedback
```

### Form Behavior
- **Client-side validation**: Required fields, email format check
- **Submission**: POST to `/api/contact` (Next.js API route)
- **Backend**: Sends email via Resend (free tier: 100 emails/day) or Nodemailer
- **Success state**: Inline success message (no redirect)
- **Error state**: Inline error message with retry option
- **Spam protection**: Honeypot field (hidden input that bots fill, humans don't)

---

## Navbar Component

### Desktop
```
[Logo/Name]        ←              → [Projects] [Blog] [Contact] [CTA Button]
```

### Mobile
```
[Logo/Name]                                                    [☰ Menu]
--- Drawer/dropdown ---
[Projects]
[Blog]
[Contact]
[CTA Button]
```

### Behavior
- Sticky top-0, z-50
- Transparent on hero, background appears on scroll (via scroll event listener)
- Active link highlighted (underline + violet color)
- Mobile menu: smooth slide-down, closes on link click or outside tap

---

## Footer Component

### Layout (3-column desktop, stacked mobile)
```
[Left]                  [Center]             [Right]
Name + tagline          Navigation           Social links
"Built with Next.js     Home                 GitHub
and Sanity"             Projects             LinkedIn
                        Blog                 Twitter
                        Contact

[Bottom bar]
© 2024 Your Name · All rights reserved
```
