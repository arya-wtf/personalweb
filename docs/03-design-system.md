# Design System Specification

## Philosophy
**Dark Glassmorphism** — The site uses a deep dark gradient background with frosted glass UI elements layered on top. The glass effect creates depth and a premium feel without being overly loud. Accents are minimal: one primary gradient (violet → purple) used sparingly for CTAs and highlights.

## Color Palette

### Background
```
Base bg:       #020617  (slate-950)
Gradient from: #020617  (slate-950)
Gradient via:  #0f0a1e  (custom deep purple-black)
Gradient to:   #020617  (slate-950)
```

### Glass Layers (applied to cards, navbar, panels)
```
Glass surface:         bg-white/5     (rgba(255,255,255,0.05))
Glass border:          border-white/10 (rgba(255,255,255,0.10))
Glass hover:           bg-white/10    (rgba(255,255,255,0.10))
Glass active:          bg-white/15    (rgba(255,255,255,0.15))
Backdrop blur:         backdrop-blur-xl (20px)
Navbar blur:           backdrop-blur-md (12px)
```

### Text
```
Primary:       text-white           (#ffffff)
Secondary:     text-white/70        (rgba(255,255,255,0.70))
Muted:         text-white/50        (rgba(255,255,255,0.50))
Disabled:      text-white/30        (rgba(255,255,255,0.30))
```

### Accent (Violet/Purple Gradient)
```
From:  #8b5cf6  (violet-500)
To:    #a855f7  (purple-500)

Usage:
- CTA buttons (gradient bg)
- Link hover color
- Heading gradient text (clip)
- Active nav indicators
- Tech badges
```

### Semantic Colors
```
Success:  #10b981  (emerald-500)
Warning:  #f59e0b  (amber-500)
Error:    #ef4444  (red-500)
Info:     #3b82f6  (blue-500)
```

## Typography

### Font Stack
```
Heading font:  Inter (Google Fonts) — variable font, weights 400–800
Body font:     Inter
Mono font:     JetBrains Mono — for code blocks only
```

### Scale (Tailwind defaults + custom)
```
Display:    text-5xl / text-7xl (hero heading, responsive)
H1:         text-4xl / text-5xl
H2:         text-2xl / text-3xl  (section headings)
H3:         text-xl / text-2xl   (card headings)
Body:       text-base (16px)
Small:      text-sm (14px)
Micro:      text-xs (12px)
```

### Gradient Text (Hero / Section titles)
```css
.gradient-text {
  background: linear-gradient(135deg, #fff 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```
Tailwind: `bg-gradient-to-br from-white to-purple-400 bg-clip-text text-transparent`

## Spacing System
Standard Tailwind 4px base unit. Key spacings:
```
Section padding y:   py-24 (96px) desktop / py-16 (64px) mobile
Container max-width: max-w-6xl (1152px), centered with px-6
Card padding:        p-6 (24px) default, p-8 (32px) for large cards
Grid gap:            gap-6 (24px) default
```

## Glassmorphism Component Specs

### GlassCard (base)
```
bg-white/5
backdrop-blur-xl
border border-white/10
rounded-2xl
shadow-2xl
shadow-black/20
transition: hover scale-[1.02] bg-white/10
```

### GlassButton (primary CTA)
```
bg-gradient-to-r from-violet-600 to-purple-600
hover:from-violet-500 hover:to-purple-500
text-white font-semibold
px-6 py-3 rounded-xl
shadow-lg shadow-purple-500/25
transition-all duration-200
```

### GlassButton (secondary / ghost)
```
bg-white/5
hover:bg-white/10
border border-white/10
text-white font-semibold
px-6 py-3 rounded-xl
backdrop-blur-sm
transition-all duration-200
```

### GlassInput
```
bg-white/5
border border-white/10
focus:border-violet-500/50
rounded-xl px-4 py-3
text-white placeholder:text-white/30
backdrop-blur-sm
outline-none
transition: border-color 200ms
```

### GlassBadge (tech tags)
```
bg-violet-500/10
border border-violet-500/20
text-violet-300
text-xs font-medium
px-3 py-1 rounded-full
```

### Navbar
```
fixed top-0 w-full z-50
bg-slate-950/80
backdrop-blur-md
border-b border-white/5
```

## Decorative Elements

### Background Gradient Blobs
Used behind content to create depth. Absolutely positioned, blurred, non-interactive:
```
Blob 1: w-96 h-96, bg-purple-600/20, blur-3xl, top-20 left-10
Blob 2: w-96 h-96, bg-violet-600/15, blur-3xl, top-40 right-10
Blob 3: w-64 h-64, bg-indigo-600/10, blur-3xl, bottom-20 left-1/2
```
All blobs use `pointer-events-none` and `select-none`.

### Subtle Grid Pattern (optional, on hero)
```css
background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
background-size: 32px 32px;
```

## Animations & Transitions

### Principles
- **No gratuitous animation** — motion only where it adds meaning or feedback
- **Prefer CSS transitions** over JS animation libraries (better performance)
- **Respect `prefers-reduced-motion`** — wrap all animations in media query

### Spec
```
Default transition:    transition-all duration-200 ease-out
Hover scale (card):    hover:scale-[1.02]
Fade in (sections):    opacity-0 → opacity-100, translateY(20px) → 0, duration 600ms
Nav link hover:        color change + underline scale, 150ms
Button press:          active:scale-95
```

## Accessibility Requirements
- **Contrast ratio**: Minimum 4.5:1 for body text (WCAG AA). All `text-white/70` on dark bg passes.
- **Focus states**: All interactive elements have visible `:focus-visible` ring (ring-2 ring-violet-500)
- **Semantic HTML**: `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<header>`, `<footer>`
- **Alt text**: All images have descriptive alt text
- **Skip link**: Hidden skip-to-content link for keyboard users

## Responsive Breakpoints
```
Mobile:   < 640px   (sm)   — single column, simplified nav
Tablet:   640–1024px (md)  — 2-column grid where appropriate
Desktop:  > 1024px  (lg+)  — full layout, 3-column grids
```

## Browser Support
- Chrome/Edge 88+ (backdrop-filter supported)
- Firefox 103+ (backdrop-filter supported)
- Safari 15.4+ (backdrop-filter supported)
- **Fallback**: For older browsers without backdrop-filter, glass cards fall back to `bg-slate-800/90` (opaque dark)
