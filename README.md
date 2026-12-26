# Farabi — photography site

## Run it
    npm install
    npm run dev      # then open http://localhost:3000

## Add a series
Put the photos in `public/photos/<slug>/` and add a block in `lib/series.ts`.
The current photos are placeholders. Resize real ones to about 2000px on the
long side so the site stays fast.

## Remove "Try a photo" later
Delete `components/preview.tsx` and `app/series/preview/`, then remove the
lines that use `usePreview` / `PreviewProvider` (header, home, layout).

## Kokonut UI (MIT, licence in components/kokonutui)
Source: github.com/kokonut-labs/kokonutui. Changes made:
- `halftone-background.tsx`: even slate-blue dots instead of the sphere; the
  magnifier follows the pointer anywhere on the page.
- `liquid-glass-button.tsx`: clearer glass, and a
  one-click `GlassButton` with the same glass.
- `components/scroll-steps.tsx` (ours): each row stops at its end before the
  page moves on.

- `lenticular-card.tsx` (series covers): added a `cover` mode (large, no
  buttons, turns while swiping on phones), a gentler turn and smaller titles.

## Publish on Vercel
Push this folder to GitHub, then import the repository at vercel.com.
