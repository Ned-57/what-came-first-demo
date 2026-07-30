# What Came First? Project Guide

## Overview

What Came First? is a responsive marketing website for a neighborhood barber shop that also sells houseplants and free-range eggs. The site combines an editorial storefront, a Netlify-powered appointment request form, and a dedicated chicken welfare page.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Tailwind CSS 4 with a custom global design system
- Lucide React icons
- Netlify Forms for booking requests
- Netlify deployment via the TanStack Start Vite plugin

## Structure

```text
public/
  __forms.html          Static booking form registration for Netlify
src/
  routes/
    __root.tsx          Global document metadata and styles
    index.tsx           Main storefront and booking experience
    welfare.tsx         Chicken and egg welfare page
  router.tsx            TanStack Router setup
  styles.css            Complete visual system and responsive styling
netlify.toml            Build and local development configuration
```

## Conventions

- Keep route components in `src/routes` and use TanStack file-based routing.
- Use semantic HTML and preserve accessible labels, focus states, and reduced-motion support.
- Use the design tokens in `src/styles.css` instead of introducing unrelated colors or typography.
- Keep the aesthetic warm, tactile, editorial, and slightly playful rather than using generic card-heavy layouts.
- Use Lucide icons instead of custom SVG icon markup.
- Keep responsive behavior in the existing `900px` and `600px` breakpoints when practical.

## Booking Form

The React form in `src/routes/index.tsx` posts URL-encoded data to `/__forms.html`. Every submitted field must also exist in `public/__forms.html`, and the `booking` form name must remain identical in both places. The honeypot field is required for spam protection.

Netlify Forms is activated through `.netlify/features/netlify-forms`. The platform validates actual submissions on a deployed site, not in ordinary local Vite development.

## Content Notes

- Shop details, prices, and contact information are polished placeholder content and should be updated when final business details are available.
- Photography currently uses optimized remote Unsplash images.
- The footer year is intentionally fixed to the current launch year.
