# Design System Specification

## Philosophy
**Sanity-Like Editorial** — The site uses a high-contrast editorial design language that builds trust, drives conversion, and highlights founder qualities. It is characterized by crisp typography, generous whitespace, strict grid alignment, and minimal but intentional use of color and decorative elements.

## Color Palette

### Neutral Base (Slate/Zinc)
```
Background:         #ffffff (white)
Foreground (text):  #0f172a (node-slate-900)
Subtle Bg:          #f8fafc (slate-50)
Borders/Hairlines:  #e2e8f0 (slate-200)

Text Muted:         #64748b (slate-500)
Text Faint:         #94a3b8 (slate-400)
```

### Bold Accent (Warm Coral/Orange)
```
Primary Accent: #f97316 (orange-500)
Accent Light:   #ffedd5 (orange-100)

Usage:
- CTA buttons (solid background)
- Link hover color (subtle underline)
- Active nav indicators
- Tiny signature patterns (dots/noise)
- Important UI badges
```

### Dark Mode (Intentional, Not Inverted)
```
Background:         #0f172a (slate-900)
Foreground:         #f8fafc (slate-50)
Subtle Bg:          #1e293b (slate-800)
Borders/Hairlines:  #334155 (slate-700)

Text Muted:         #94a3b8 (slate-400)
Text Faint:         #64748b (slate-500)
```

## Typography

### Font Stack
```
Display/Heading:  Inter (Google Fonts) — variable font, weights 600–800
Body font:        Inter — highly legible for long form reading
Mono font:        JetBrains Mono — used for "builder cues", code chips, framework tags
```

### Scale
```
Display:    text-5xl / text-7xl (hero heading, confident)
H1:         text-4xl / text-5xl
H2:         text-2xl / text-3xl  (section headings)
H3:         text-xl / text-2xl   (card headings)
Body:       text-base (16px)     (generous line-height: leading-relaxed)
Small:      text-sm (14px)
CodeChip:   text-xs / text-sm mono
```

## Spacing and Layout
- **Vertical Rhythm**: Open and breathable. `py-24` (96px) desktop / `py-16` (64px) mobile.
- **Reading Width**: Capped max width for editorial layout. Max `prose` width for blog bodies.
- **Borders over Shadows**: Rely on crisp 1px hairline borders (`border-slate-200`) instead of heavy box-shadows to define depth and structure.

## Core Component Architecture

### Hero Pattern
- Statement headline (not "Hi I'm").
- Product-focused subhead.
- **Builder Cue**: One-line code chip (`<CodeChip>Ship UI → Reduce friction</CodeChip>`).
- Two clear CTAs (Primary Solid, Secondary Outline).

### Card (Projects & Writing)
```
bg-white
border border-slate-200
rounded-xl
transition: hover border-slate-300 hover:shadow-sm
(No heavy glassmorphism blurs or deep shadows)
```

### Code Chip / Builder Cue
```
font-mono text-xs
bg-slate-100 text-slate-600
border border-slate-200
px-2 py-1 rounded-md
```

### Buttons
- **Primary**: `bg-slate-900 text-white hover:bg-slate-800 rounded-lg px-5 py-2.5`
- **Secondary**: `bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg px-5 py-2.5`

### Theme Toggle
An intentional, crisp switch between Light and Dark mode, placed cleanly in the navigation.

## Decorative Elements
- **Signature Motif**: A very subtle dot pattern block (e.g., repeating 1px orange dots spaced 24px apart) or noise texture. Used *sparingly*—perhaps only partially behind the Hero image or in the footer.
- **No Neon Blobs**: Explicitly avoid large neon glowing background gradients.

## Animations
- **Transitions**: Keep it snappy and professional.
- Default: `transition-all duration-200 ease-in-out`
- **Hover States**: Subtle border color changes or slight background shifts (e.g., `hover:bg-slate-50`), rather than floating/scaling up elements.

## Accessibility
- Contrast must be 4.5:1 minimum everywhere.
- Crisp `:focus-visible` outlines (e.g., `focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2`).
- Semantic HTML used precisely for the editorial hierarchy (`<article>`, `<header>`, `<h1>-<h6>`).
