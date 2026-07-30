# What Came First?

A distinctive, responsive website for a neighborhood barber shop with an unusual but charming combination: sharp haircuts, carefully chosen houseplants, and fresh free-range eggs.

## Features

- Editorial home page with barber services and pricing
- Houseplant collection and in-store availability messaging
- Dedicated chicken welfare and egg journey page
- Responsive appointment request form powered by Netlify Forms
- Mobile navigation, accessible form states, and reduced-motion support
- Custom visual system with warm natural colors, expressive typography, and tactile interactions

## Technology

- [TanStack Start](https://tanstack.com/start)
- React 19 and TypeScript
- TanStack Router
- Tailwind CSS 4
- Lucide React
- Netlify Forms and Netlify deployment tooling

## Local Development

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

The app runs on the port shown in the terminal. For full Netlify platform emulation, use:

```bash
netlify dev --port 8889
```

Netlify Forms submissions should be verified on a deployed preview because standard local Vite development does not process them.

## Production Build

```bash
pnpm build
```

Netlify publishes the generated client output from `dist/client` according to `netlify.toml`.

## Key Files

- `src/routes/index.tsx` — main storefront and booking form
- `src/routes/welfare.tsx` — welfare standards and egg journey
- `src/styles.css` — design system, layouts, motion, and responsive styles
- `public/__forms.html` — static Netlify Forms registration
- `AGENTS.md` — architecture and maintenance guidance
