---
title: "The site shows real project material, and glass is only for controls"
author: Ivaylopetrov
date: 2026-12-31
branch: main
cost: { minutes: 1, tokens: 2401 }
id: l-5c22f4e8
scope: repo
status: active
src: agent
touches:
  - KodeWebsite/src/data/projects.ts
  - KodeWebsite/src/assets/projects/sources.json
---

## Decided
- Every project in the showcase is shown with real material: captures of the live sites and the app's own screen recordings. Nothing is drawn in code to stand in for a product. The owner rejected the first pass (pastel gradient blobs, a frosted card around every section, phone screens drawn in CSS, a mascot) as "AI slop" on 2026-12-31, so that look is out.
- Glass is the control layer only: header, dock, tab bars, buttons. Sections stay flat: a solid green room for the showroom, paper for the studio pages.
- Work with no public screens (Gymflow, the automation) is described in words. No invented pictures.
- In backdrop-filter the frost comes before the lens: blur() then url(#lens). With url() first, Chrome applies neither the blur nor the bending, and text under the glass stays sharp.
- Labels in a glass bar sit above the droplet, because the droplet's refraction mirrors any text under it.
- Floating glass picks its tone from five points (centre and edges); one light surface makes it light, because light glass reads on any backdrop and dark glass only on a dark one.

## Tried and ruled out
- url(#lens) before blur(): the backdrop is neither blurred nor bent (headless Chrome, 2026-12-31).
- feGaussianBlur inside the SVG lens filter: broken output inside backdrop-filter.
- One tone sample under the centre of the dock: labels unreadable when the dock straddles a light and a dark area.
- ResizeObserver re-placing the droplet on every callback: its first callback cut the slide short, so the droplet jumped. It now re-places only when the item really moved.

## Watch out
- Tailwind v4 is imported, so its .container and .collapse utilities collide with those names. The layout container is .shell and the accordion is .fold.
- kar.bg serves a seasonal theme from /api/site-theme/. The captures block that request to show the year-round look.
- dsfashion.shop answered 402 (store unavailable) on 2026-12-31, so its exhibit has no url until the store is back.
- The refraction is Chromium-only by design; other browsers get the frosted glass without bending.

In the code:
- KodeWebsite/src/glass/glass.css (filter order, floating glass), KodeWebsite/src/glass/LensBar.tsx (droplet), KodeWebsite/src/glass/useGlass.ts (useAdaptiveTone), KodeWebsite/src/glass/liquidGlass.ts (lens filter)
- KodeWebsite/src/components/Showcase.tsx, KodeWebsite/src/components/AppReel.tsx, KodeWebsite/src/data/projects.ts
- KodeWebsite/src/assets/projects/sources.json records where every picture and recording comes from
