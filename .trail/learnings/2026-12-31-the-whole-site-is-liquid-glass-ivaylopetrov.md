---
title: "The whole site is liquid glass on a neutral wall, and the logo colour is only for contact actions"
author: Ivaylopetrov
date: 2026-12-31
branch: main
cost: { minutes: 61, tokens: 752314 }
id: l-201c4346
scope: repo
status: active
replaces: l-5c22f4e8
src: agent
touches:
  - KodeWebsite/src/index.css
  - KodeWebsite/src/glass/glass.css
  - KodeWebsite/src/components/Showcase.tsx
  - KodeWebsite/src/components/Showcase.css
  - KodeWebsite/src/App.css
  - KodeWebsite/src/components/Contact.css
  - KodeWebsite/src/assets/projects/sources.json
---

## Decided
- Glass is the material of the whole site: every block of content sits on a sheet of glass over a neutral light wall. The owner rejected the version before it (a solid green room with glass only on the controls) on 2026-12-31 with "who told you to make it green, I want it glassy, liquid glass", and called the light all-glass version good.
- The logo's teal (#03504a, measured from the logo file) is kept for what starts a conversation: the contact button in the header, the button under the projects that leads to contact, and the contact sheet. The owner asked for the contact button and "the fields at the bottom" in the logo's colour, "just not everything". Primary actions that are not contact stay black glass, so the page is never dyed.
- Every project is shown with real material: captures of the live sites and the app's own screen recordings. Nothing is drawn in code to stand in for a product. The first pass (gradient blobs, phone screens drawn in CSS, a mascot) was called "AI slop".
- Work with no public screens (Gymflow, the automation) is described in words. No invented pictures.
- Where the browser can refract, a sheet is two layers: a sharp one that bends the page along the rim, under a frosted one whose mask fades out towards the rim. That keeps the bent edge visible and the text area calm.
- In backdrop-filter the frost comes before the lens: blur() then url(#lens). With url() first, Chrome applies neither the blur nor the bending.
- Glass that lies on a sheet has no backdrop filter of its own and gets no lens map: inside an element that already has a backdrop filter, Chromium shows nested glass nothing of the page.
- Glass containers are animated with transform only. Opacity on an ancestor makes it the backdrop root, and the glass inside stops seeing the page while it animates.
- Each project's sheet is lit from behind by a blurred small copy of its own screen, and takes its light or dark tone from the screen that is showing.
- Labels in a glass bar sit above the droplet, because its refraction mirrors text under it. Floating glass picks its tone from five points; one light surface makes it light.

## Tried and ruled out
- A solid green room with glass only on controls: the owner read it as "not glass" and as a colour nobody asked for.
- Glass sheets over a flat plain backdrop: they read as white cards, because glass needs something behind it to blur and bend. That is why the wall has slanted window light and every case has its own light behind it.
- One element carrying both the strong frost and the lens: the blur smears the bending away and no refraction is visible.
- A clear rim on dark sheets: it reads as a glow around the sheet, so dark sheets keep most of their smoke at the rim.
- url(#lens) before blur(): the backdrop is neither blurred nor bent (headless Chrome, 2026-12-31).
- feGaussianBlur inside the SVG lens filter: broken output inside backdrop-filter.
- One tone sample under the centre of the dock: labels unreadable when the dock straddles a light and a dark area.
- ResizeObserver re-placing the droplet on every callback: its first callback cut the slide short, so the droplet jumped.

## Watch out
- Refraction exists only where the script marks the page root with data-refract (Chromium on desktop). Everywhere else sheets are plain frosted glass by design, so check both paths after touching the sheet styles.
- The solid fallback for reduced transparency and more contrast must restate the rules for floating (adaptive) glass and for glass on the contact sheet: those have higher specificity than the plain fallback and stay see-through otherwise.
- Tailwind v4 is imported, so its .container and .collapse utilities collide with those names. The layout container is .shell and the accordion is .fold.
- kar.bg serves a seasonal theme from /api/site-theme/. The captures block that request to show the year-round look.
- dsfashion.shop answered 402 (store unavailable) on 2026-12-31, so its exhibit has no url until the store is back.

In the code:
- KodeWebsite/src/glass/glass.css (.glass, .pane, .glass--brand, .pane--brand, the two sheet layers, the solid fallbacks), KodeWebsite/src/glass/Sheet.tsx (the layers' markup), KodeWebsite/src/glass/liquidGlass.ts (data-refract, lens maps), KodeWebsite/src/glass/LensBar.tsx (droplet), KodeWebsite/src/glass/useGlass.ts (useAdaptiveTone)
- KodeWebsite/src/index.css (--brand and the light and dark tones), KodeWebsite/src/App.tsx and KodeWebsite/src/App.css (daylight backdrop, the opening wall of screens), KodeWebsite/src/components/Showcase.tsx and KodeWebsite/src/components/Showcase.css (cases and their light), KodeWebsite/src/components/Contact.tsx (the sheet in the logo's colour)
- KodeWebsite/src/data/projects.ts, and KodeWebsite/src/assets/projects/sources.json, which records where every picture, thumbnail and recording comes from
