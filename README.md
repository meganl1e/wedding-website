# Megan & Mackenzie

A playful, light scrollytelling wedding website built with Next.js, TypeScript, and CSS/SVG animation.

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit the content

Most editable copy lives near the top of `app/page.tsx`:

- `details` controls the schedule cards.
- `faqs` controls the FAQ accordion.
- Search for `TBD` to replace unfinished event information.
- `GalleryTile` creates the six self-contained photo placeholders. Replace those tiles with `next/image` components when photos are ready.
- The RSVP button is intentionally disabled and has no backend.

## Design and motion

- Colors, layout, envelope animation, San Francisco scene, and reduced-motion behavior live in `app/globals.css`.
- Creed and the envelope are original inline SVG/CSS artwork, so there are no external image dependencies.
- Scroll effects never take control of scrolling. The page uses passive scroll tracking, `IntersectionObserver`, CSS transforms, and a `prefers-reduced-motion` fallback.
