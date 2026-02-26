# updatestyle.md: Light Glassmorphism Restyle

This document outlines the changes applied to switch the project from a Dark to a Light Glassmorphism theme, per the approved `light-mode-proposal.md`.

## 1. Global CSS (`app/globals.css`)
- Replaced `--color-background: #020617;` with `--color-background: #f8fafc;` (slate-50).
- Replaced `--color-foreground: #ffffff;` with `--color-foreground: #0f172a;` (slate-900).
- Updated `.gradient-text` to `linear-gradient(135deg, #0f172a 0%, #7c3aed 100%)`.

## 2. Layout Components (`components/layout/`)
- **BackgroundGradient**: Sweeping updates to blob colors to use soft pastels instead of deep neons:
    - Blob 1: `bg-rose-400/20`
    - Blob 2: `bg-sky-400/20`
    - Blob 3: `bg-violet-400/20`
- **Navbar**:
    - Scrolled BG: `bg-white/70`
    - Text color: `text-slate-900`
    - Links: `text-slate-600 hover:text-slate-900`
    - Mobile Menu: `bg-white`
- **Footer**:
    - Update text classes: `text-slate-900`, `text-slate-500`, `text-slate-400`.
    - Update border: `border-slate-200`.

## 3. UI Primitives (`components/ui/`)
- **GlassCard**: `bg-white/60 backdrop-blur-xl border border-white/80 shadow-2xl shadow-slate-200/50 hover:bg-white/80`
- **GlassButton**:
    - Primary: `bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/30`
    - Secondary: `bg-white/50 border border-white/80 text-slate-900 hover:bg-white/80`
- **GlassInput**: `bg-white/50 border border-slate-200 focus:border-violet-500 text-slate-900 placeholder:text-slate-400 backdrop-blur-sm`
- **GlassBadge**: `bg-violet-100 border border-violet-200 text-violet-700`
- **SectionHeading**:
    - Title: `text-slate-900`
    - Subtitle: `text-slate-500`

## 4. Section & Page Components
Sweeping find-and-replace across all route files:
- Replace `text-white/70` with `text-slate-600`
- Replace `text-white/60` with `text-slate-500`
- Replace `text-white/50` with `text-slate-500`
- Replace `text-white/40`, `text-white/30` with `text-slate-400`
- Replace `text-white/20`, `text-white/10` with `text-slate-300`
- Replace `border-white/5`, `border-white/10` with `border-slate-200`
- Replace `bg-white/5` with `bg-slate-100/50` or `bg-white/60` where structural (like the image placeholders).
