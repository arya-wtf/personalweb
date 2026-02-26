# SEO Specification

## Strategy Overview
SEO is treated as a first-class concern, not an afterthought. The goal is to rank for personal brand keywords and drive organic traffic to the blog. We use a layered approach: technical SEO (correct HTML, fast load), on-page SEO (proper metadata per page), and structured data (rich results in Google).

---

## Technical SEO

### Static Generation (SSG + ISR)
- All pages are pre-rendered to HTML at build time
- Search engine crawlers receive complete HTML (no JS rendering required)
- ISR ensures content stays fresh without full rebuilds

### Performance Targets
- **LCP** (Largest Contentful Paint): < 2.5s
- **CLS** (Cumulative Layout Shift): < 0.1
- **FID/INP**: < 200ms
- Achieved via: Next.js Image optimization, font preloading, no layout shift from fonts (font-display: swap + size-adjust)

### Core Web Vitals Optimizations
- `next/image` for all images (lazy load, blur placeholder, correct dimensions)
- Google Fonts loaded via `next/font` (no FOUT, no external network request)
- No render-blocking scripts
- CSS is inlined/critical for above-fold content (Tailwind purges unused styles)

---

## Metadata Per Page

### Implementation
Use Next.js `generateMetadata()` for dynamic pages, and the `metadata` export for static pages.

### Home Page (`/`)
```typescript
title: "Your Name | Tech Entrepreneur & Developer"
description: "Your Name is a tech entrepreneur and developer building [X]. Explore projects, writing, and more."
canonical: "https://yoursite.com"
og:type: "website"
og:image: "/og-image.png"  (1200×630px default OG image)
```

### Blog Listing (`/blog`)
```typescript
title: "Blog | Your Name"
description: "Writing about technology, entrepreneurship, startups, and building things."
canonical: "https://yoursite.com/blog"
```

### Blog Post (`/blog/[slug]`)
```typescript
// From Sanity: seoTitle || title + " | Your Name"
title: post.seoTitle || `${post.title} | Your Name`
description: post.seoDescription || post.excerpt
canonical: `https://yoursite.com/blog/${post.slug}`
og:type: "article"
og:image: post.ogImage || post.coverImage
article:published_time: post.publishedAt
article:author: "Your Name"
```

### Projects Listing (`/projects`)
```typescript
title: "Projects | Your Name"
description: "A showcase of products, side projects, and open source work."
canonical: "https://yoursite.com/projects"
```

### Project Detail (`/projects/[slug]`)
```typescript
title: `${project.title} | Your Name`
description: project.description
canonical: `https://yoursite.com/projects/${project.slug}`
og:image: project.coverImage
```

### Contact (`/contact`)
```typescript
title: "Contact | Your Name"
description: "Get in touch to discuss collaborations, projects, or just say hello."
canonical: "https://yoursite.com/contact"
// noindex: false — contact page should be indexed
```

---

## Open Graph & Twitter Cards

All pages include:
```html
<meta property="og:site_name" content="Your Name" />
<meta property="og:locale" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@yourhandle" />
<meta name="twitter:creator" content="@yourhandle" />
```

Article pages additionally include:
```html
<meta property="article:published_time" content="ISO8601 date" />
<meta property="article:author" content="https://yoursite.com" />
<meta property="article:section" content="Technology" />
```

---

## Structured Data (JSON-LD)

### Person Schema (injected on every page via root layout)
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Your Name",
  "url": "https://yoursite.com",
  "sameAs": [
    "https://twitter.com/yourhandle",
    "https://linkedin.com/in/yourprofile",
    "https://github.com/yourhandle"
  ],
  "jobTitle": "Tech Entrepreneur & Developer",
  "description": "Short bio here"
}
```

### WebSite Schema (root layout)
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Your Name",
  "url": "https://yoursite.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://yoursite.com/blog?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### BlogPosting Schema (on each blog post page)
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Post Title",
  "description": "Post excerpt",
  "image": "https://cdn.sanity.io/.../cover.jpg",
  "author": {
    "@type": "Person",
    "name": "Your Name",
    "url": "https://yoursite.com"
  },
  "publisher": {
    "@type": "Person",
    "name": "Your Name"
  },
  "datePublished": "2024-01-15T00:00:00.000Z",
  "dateModified": "2024-01-15T00:00:00.000Z",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://yoursite.com/blog/post-slug"
  }
}
```

---

## Sitemap (`/sitemap.xml`)

Dynamically generated from Sanity content at request time (cached 1 hour):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yoursite.com</loc>
    <lastmod>2024-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yoursite.com/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- All blog posts from Sanity -->
  <url>
    <loc>https://yoursite.com/blog/post-slug</loc>
    <lastmod>post._updatedAt</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <!-- All projects from Sanity -->
  <url>
    <loc>https://yoursite.com/projects/project-slug</loc>
    <lastmod>project._updatedAt</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>
```

---

## robots.txt (`/robots.txt`)

```
User-agent: *
Allow: /

Sitemap: https://yoursite.com/sitemap.xml
```

---

## Heading Hierarchy (Content Rules)

Every page must follow strict heading hierarchy for SEO and accessibility:

```
<h1> — ONE per page, main topic (e.g., post title, page title)
  <h2> — Major sections within the page
    <h3> — Subsections within an h2
      <h4> — Rare, only if needed within h3
```

**Never skip levels** (e.g., h1 → h3 without h2).

---

## SEO Checklist (per page)
- [ ] Unique `<title>` tag (max 60 chars)
- [ ] Unique meta `description` (max 160 chars)
- [ ] Canonical URL set
- [ ] OG image (1200×630px)
- [ ] Single H1
- [ ] Proper heading hierarchy
- [ ] All images have alt text
- [ ] Internal links where relevant
- [ ] Page loads in < 2.5s on mobile
- [ ] No duplicate content
