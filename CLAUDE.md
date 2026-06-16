# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev        # start dev server
bun run build      # production build
bun run lint       # ESLint
bun run format     # Prettier (writes in place)
```

There are no tests in this project.

## Architecture

This is a personal website for Farhad Lotfi, a Dubai real estate consultant targeting Persian-speaking buyers. It is built with **TanStack Start** (React SSR framework) on top of Vite, using **Bun** as the runtime.

### Routing

File-based routing via TanStack Router — every `.tsx` file in `src/routes/` is a route. **Do not edit `src/routeTree.gen.ts`** — it is auto-generated. See `src/routes/README.md` for file-to-URL conventions.

Current pages: `/` (index), `/about`, `/contact`. The root layout and providers live in `src/routes/__root.tsx`.

### Server functions

Use `createServerFn` from `@tanstack/react-start` (see `src/lib/api/example.functions.ts`) for any server-side logic. The handler body is server-only; module-level code still ships to the client. For truly server-only helpers, put them in `.server.ts` files (e.g. `src/lib/config.server.ts`).

### i18n & RTL

Three locales: `en`, `fa` (Farsi — RTL), `ar` (Arabic — RTL). Translation files are in `src/locales/`. `LanguageProvider` sets `document.dir` and `document.lang` automatically on language change. When adding UI text, always use `useTranslation()` and add keys to all three locale files.

Fonts: **Cormorant Garamond** (`font-display`) for headings, **Inter** (`font-sans`) for body, **Vazirmatn** for Persian/Arabic text.

### Styling

Tailwind CSS v4 with a custom luxury design system. Key design tokens defined in `src/styles.css`:

- `--gold` / `text-gold` — champagne gold accent
- `--ivory` / `var(--ivory)` — warm white (used directly as CSS var, not Tailwind class)
- `--emerald` / `var(--emerald)` — deep petrol/emerald brand color
- `gradient-emerald` — emerald gradient utility class (used on CTAs, header mobile menu)
- `shadow-luxe`, `shadow-card` — luxury shadow utilities

shadcn/ui components (new-york style) live in `src/components/ui/`. The `@` path alias maps to `src/`.

**Do not add Tailwind plugins or vite plugins manually** — `@lovable.dev/vite-tanstack-config` in `vite.config.ts` already bundles TanStack Start, React, Tailwind, tsConfigPaths, and Nitro. Duplicating any of these will break the build.

### Animation

Framer Motion (`framer-motion`) is used for scroll-reveal animations via the `<Reveal>` component (`src/components/Reveal.tsx`). Always respect `useReducedMotion()` for accessibility — the pattern is already established in `src/routes/index.tsx`.

### Contact / WhatsApp

The WhatsApp number `https://wa.me/971542777736` is used as the primary CTA across Header, MobileBottomNav, and the homepage. It is hardcoded in each component.
