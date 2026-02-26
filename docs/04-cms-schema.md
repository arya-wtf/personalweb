# CMS Schema Specification (Sanity v3)

## Overview
Sanity is used as a headless CMS. Content is authored in the Sanity Studio (hosted at `/studio` or on sanity.io), stored in Sanity's cloud, and fetched at build time via GROQ queries.

## Setup Requirements
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token        # for ISR revalidation
```

## Content Types (Schemas)

---

### 1. `post` — Blog Post

| Field | Type | Required | Notes |
|---|---|---|---|
| title | string | ✅ | Displayed as H1 on post page |
| slug | slug (from title) | ✅ | URL path: `/blog/[slug]` |
| author | reference → author | ✅ | |
| coverImage | image | ✅ | Alt text field included |
| excerpt | text (max 200 chars) | ✅ | Used in listing cards + meta description fallback |
| body | blockContent (rich text) | ✅ | Portable Text with headings, links, images, code |
| categories | array of strings | ❌ | For filtering / grouping posts |
| publishedAt | datetime | ✅ | Controls post ordering and sitemap lastmod |
| seoTitle | string (max 60 chars) | ❌ | Overrides `<title>` tag if set |
| seoDescription | text (max 160 chars) | ❌ | Overrides meta description if set |
| ogImage | image | ❌ | Open Graph image override (defaults to coverImage) |

**GROQ Projection:**
```groq
*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  publishedAt,
  categories,
  "author": author->{name, "image": image.asset->url},
  seoTitle,
  seoDescription
}
```

---

### 2. `project` — Portfolio Project

| Field | Type | Required | Notes |
|---|---|---|---|
| title | string | ✅ | |
| slug | slug (from title) | ✅ | URL path: `/projects/[slug]` |
| description | text (max 300 chars) | ✅ | Short description for cards |
| body | blockContent (rich text) | ✅ | Full project write-up |
| coverImage | image | ✅ | Alt text included |
| techStack | array of strings | ✅ | e.g. ["React", "Node.js", "PostgreSQL"] |
| githubUrl | url | ❌ | Link to source code |
| liveUrl | url | ❌ | Link to live demo |
| featured | boolean | ❌ | If true, shown in homepage FeaturedProjects |
| order | number | ❌ | Manual sort order for listing page |
| publishedAt | datetime | ✅ | For sitemap |

**GROQ Projection (featured projects):**
```groq
*[_type == "project" && featured == true] | order(order asc) [0..2] {
  _id,
  title,
  "slug": slug.current,
  description,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  techStack,
  githubUrl,
  liveUrl
}
```

---

### 3. `author` — Author Profile

| Field | Type | Required | Notes |
|---|---|---|---|
| name | string | ✅ | |
| slug | slug | ✅ | |
| bio | blockContent | ❌ | Rich text bio |
| image | image | ✅ | Profile photo |
| role | string | ❌ | e.g. "Tech Entrepreneur & Developer" |
| social.twitter | url | ❌ | |
| social.linkedin | url | ❌ | |
| social.github | url | ❌ | |
| social.website | url | ❌ | |

---

### 4. `blockContent` — Rich Text Definition

Custom Portable Text block content with the following marks and annotations:

**Block styles:**
- Normal paragraph
- H2, H3, H4
- Blockquote

**Marks (inline):**
- Strong (bold)
- Em (italic)
- Code (inline code)
- Underline

**Annotations:**
- Link (internal slug or external URL, opens in new tab if external)

**Custom types in body:**
- `image` — with alt text, caption, full-width option
- `code` — language-tagged code block (uses Prism.js highlighting on frontend)

---

## Sanity Client Configuration

```typescript
// sanity/lib/client.ts
import { createClient } from 'next-sanity'
import { env } from '../env'

export const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-01-01',
  useCdn: true,          // CDN for public data (fast)
})

// Preview client (used with ISR revalidation token)
export const previewClient = createClient({
  ...client.config(),
  useCdn: false,
  token: env.SANITY_API_TOKEN,
})
```

## Image Handling

All Sanity images are served via the Sanity Image CDN (`cdn.sanity.io`) using the `@sanity/image-url` builder. Images are:
- Served in WebP format automatically
- Resized on-the-fly via URL parameters
- Loaded via Next.js `<Image>` component for lazy loading + blur placeholder

```typescript
// sanity/lib/image.ts
import imageUrlBuilder from '@sanity/image-url'
import { client } from './client'

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}
// Usage: urlFor(post.coverImage).width(800).height(450).format('webp').url()
```

## ISR Revalidation

When content is published in Sanity, a webhook triggers Next.js revalidation:
- **Webhook URL**: `https://yoursite.com/api/revalidate`
- **Secret**: Shared secret in env vars
- **Effect**: Purges cached page, next request rebuilds it from fresh Sanity data
- **Setup**: Configured in Sanity project dashboard → API → Webhooks
