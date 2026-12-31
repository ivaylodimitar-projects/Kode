---
title: "Every surface is neutral light liquid glass: nothing dark or graphite, the logo colour only for contact, and the automation runs as a labelled simulation"
author: Ivaylopetrov
date: 2026-12-31
branch: main
cost: { minutes: 54, tokens: 486448 }
id: l-4a890d64
scope: repo
status: active
replaces: l-201c4346
src: agent
touches:
  - KodeWebsite/src/index.css
  - KodeWebsite/src/data/projects.ts
  - KodeWebsite/src/App.css
  - KodeWebsite/src/components/Contact.css
  - KodeWebsite/src/assets/projects/sources.json
  - KodeWebsite/index.html
  - KodeWebsite/package-lock.json
  - KodeWebsite/package.json
  - KodeWebsite/src/App.tsx
  - KodeWebsite/src/assets/clients_logos/atlantic-drive-320.jpg
---

## Decided
- Glass is the material of the whole site: every block of content sits on a sheet of glass over a neutral light wall. The owner rejected a solid green room with glass only on the controls ("who told you to make it green, I want it glassy, liquid glass") and called the light all-glass version good (2026-12-31).
- No surface is dark or graphite. The app, the dark BullImport start screen and the automation each sat in a case of dark smoked glass, and on 2026-12-31 the owner said (translated) "that graphite, let it be nowhere, it's ugly; rather transparent, neutral". Every case is now the same light sheet, also around dark content: dark screens and dark phones simply stand in a light case.
- The one dyed surface is the contact sheet in the logo's teal (#03504a, measured from the logo file). The teal is kept for what starts a conversation: the contact button in the header, the button under the projects, the contact sheet. The owner asked for exactly those, "just not everything".
- The dark tone (data-tone="dark") now means one thing: on the logo's colour. Only the contact sheet and the header and dock floating over it use it, so its menu backing and its solid fallbacks are teal, because a graphite leftover there would bring the rejected look back.
- Every project is shown with real material: captures of the live sites and the app's own screen recordings. Nothing is drawn in code to stand in for a product; the first pass (gradient blobs, phone screens drawn in CSS, a mascot) was called "AI slop".
- The automation has nothing public to capture, and the owner asked for an animation that simulates the process and is good to watch. So it is a simulation that says it is one in its caption: example cars leave each dealer's stock, under the real client logos, and pass three glass stations (data, photos, publishing). Those are the only steps the site's own text names for dealers, uploading car listings. The cars are made-up examples and no number is shown, so nothing can be read as a statistic. Gymflow, with nothing to capture and no such request, stays words only.
- In the simulation a car's state is carried by material, not colour: a dashed outline as it leaves the stock, glass once its data is in, solid white when published. The page has no accent colour to spend on it.
- The stations are lightly frosted (2px where the lens works, 3px elsewhere), because clear glass broke the car names into fragments at the refracting rim and heavier frost hid the cars.
- The simulation is CSS only. Cars keep an even pace, so place is time: stations stand at 25, 50 and 75% of a lane and keyframes change a car at those points. A car's place is a negative animation-delay, so the paused simulation is a still of the same picture. It stops off screen, and starts stopped for people who asked for less motion; its animation rules carry !important because the page-wide reduced-motion rule switches every animation off.
- A case is lit from behind by a blurred copy of its own screen only when that screen is light. Behind light glass a dark screen turns the whole sheet grey, which is the graphite look again, so a dark screen and the app throw no light.
- Where the browser can refract, a sheet is two layers: a sharp one that bends the page along the rim, under a frosted one whose mask fades out towards the rim. That keeps the bent edge visible and the text area calm.
- In backdrop-filter the frost comes before the lens: blur() then url(#lens). With url() first, Chrome applies neither.
- Glass that lies on a sheet has no backdrop filter of its own; the stations are the one exception and opt back in.
- Glass containers are animated with transform only. Opacity on an ancestor makes it the backdrop root, and the glass inside stops seeing the page while it animates.
- Labels in a glass bar sit above the droplet. Floating glass picks its tone from five points; one light surface makes it light.
- Each lens gives its displacement map (the feImage in its SVG filter) a width and height in pixels, taken from the element and set again whenever the element resizes. With width="100%" and height="100%" the map was never drawn: a percentage on a filter primitive is measured against the <svg> that holds the filter, and that <svg> is hidden with no size. feDisplacementMap then got an empty map and moved the whole backdrop by `depth` px, mirrored along the far edges.
- This was true for every sheet, control and droplet since the lens was written. It passed for refraction because the middle of a sheet is frosted and only the shifted rim showed. It became obvious on the automation's stations, which are narrow and nearly clear: lane lines sat 36px too high and car names read mirrored.
- The station preset is gentle (bezel 16, depth 13). When depth is larger than bezel the rim shows a mirrored band about a third of the bezel wide, which is fine on a large sheet and cuts text on a narrow piece.
- The thumbnails on the opening wall of screens (also used for the soft light behind the cases) are plain lossy WebP, 800x500 and 258x560. The first set was AVIF written by `sips`; five of them were 257 px wide, and for an odd width `sips` stores an even coded size plus a `clap` (clean aperture) crop box. Firefox does not implement `clap` and rejects the whole file, so those five tiles stood as empty phone frames there while Chrome and Safari drew them. The owner was shown exactly that and asked that it never happen in any browser.
- WebP rather than AVIF without the crop box: every other picture on the page is already WebP, so the wall now depends on nothing the rest of the page does not, and the format has no optional container boxes for one engine to lack. The cost is about 450 kB for the 17 files instead of 310 kB.
- A wall tile whose image fails (network error, or bytes no decoder accepts) is hidden instead of left standing: the phone frame is a box-shadow on the `<img>` itself, so a failed image used to leave an empty frame.

## Tried and ruled out
- Dark smoked glass for the app, for dark screens and for the automation: the owner called it ugly and wanted it nowhere.
- A sheet that takes its tone from the screen it holds: that is what produced the dark cases.
- Dimming the phones that wait their turn with a brightness filter: on light glass they only got heavier. The phone that plays stands forward by scale instead.
- Clear stations with a strong lens (bezel 26, depth 36): the rim mirrored and cut the car names.
- A magnifying lens in the stations: under the frost it cannot be seen, without the frost it stretches the names into a smear.
- A counter of published listings: an invented number next to real client logos.
- A solid green room with glass only on controls: read as "not glass" and as a colour nobody asked for.
- Glass sheets over a flat plain backdrop: they read as white cards, because glass needs something behind it to blur and bend. That is why the wall has slanted window light.
- One element carrying both the strong frost and the lens: the blur smears the bending away.
- feGaussianBlur inside the SVG lens filter: broken output inside backdrop-filter.
- One tone sample under the centre of the dock: labels unreadable when the dock straddles two tones.
- The map's pixels: read back from the canvas they were right (128 in the middle, 230 and 26 at opposite rims).
- The order of blur() and url() in backdrop-filter: the lens alone shifted the backdrop the same way.
- Pixel density: the same shift at 1x and 2x.
- Judging it by eye on a 20px test grid: a 36px shift looks like 4px on that grid, so the grid understated it.
- A hidden <svg> with a real size: percentages would then follow that size, not the element's.
- A `<picture>` with AVIF first and a fallback after it: the browser picks a source by its declared type, so Firefox still takes the AVIF and then fails on the file.
- Reading blank glass in Firefox recordings as a fault of the page: Playwright's headless Firefox draws in software, about 160 ms a frame on this page, and its recorder snapshots the buffer on a timer. While a video or the automation simulation runs, most snapshots land in the middle of a frame and show only the wall behind the glass. With the video slowed to two frames a second the content is back between frames, and with motion off every section records correctly.

## Watch out
- The black "see the projects" button in the opening was left when the graphite went, on the reading that the owner's remark was about surfaces. That reading is not confirmed: do not add more black glass on the strength of it.
- Refraction exists only where the script marks the page root with data-refract (Chromium on desktop). Everywhere else sheets are plain frosted glass by design, so check both paths after touching sheet or station styles.
- In Chrome, glass lying on a pane that has a backdrop filter of its own (every path without data-refract) does not blur what passes behind it inside that pane. On a phone the stations therefore cannot frost the cars; laid flat they carry their name inside and are nearly opaque white instead.
- Selectors for the Wincars wordmark must outrank .flow-head img in every container query, or the wordmark is squeezed into the round-logo box and cropped.
- Tailwind v4 is imported, so its .container and .collapse utilities collide with those names. The layout container is .shell and the accordion is .fold.
- kar.bg serves a seasonal theme from /api/site-theme/. The captures block that request to show the year-round look.
- dsfashion.shop answered 402 (store unavailable) on 2026-12-31, so its exhibit has no url until the store is back.

In the code:
- KodeWebsite/src/components/Showcase.tsx (SiteCase, AppCase, FlowCase, NoteCase, Glow) and KodeWebsite/src/components/Showcase.css (cases, the light behind them, the phones)
- KodeWebsite/src/components/AutomationFlow.tsx and KodeWebsite/src/components/AutomationFlow.css (the simulation: lanes, cars, stations, keyframes), fed by `flow` in KodeWebsite/src/data/projects.ts; `tone` on a view there decides whether a screen throws light
- KodeWebsite/src/index.css (--brand, the light and dark tones, the reduced-motion rule), KodeWebsite/src/glass/glass.css (.glass, .pane, .glass--brand, .pane--brand, the two sheet layers, the solid fallbacks), KodeWebsite/src/glass/Sheet.tsx, KodeWebsite/src/glass/LensBar.tsx, KodeWebsite/src/glass/useGlass.ts (useAdaptiveTone)
- KodeWebsite/src/App.tsx and KodeWebsite/src/App.css (daylight backdrop, the opening wall of screens, the mobile menu), KodeWebsite/src/components/Contact.tsx (the sheet in the logo's colour)
- KodeWebsite/src/assets/projects/sources.json records where every picture, thumbnail and recording comes from
- Check a lens by measuring, not by looking. Put a canvas behind the glass whose pixel colours encode their own x and y, screenshot it as PNG with and without the filter, and subtract: the middle of the glass must read 0,0 and only the rim may move.
- Chromium mirrors the backdrop past the element's edge instead of sampling outside it. Any mirrored text under glass means the map is pulling from beyond the edge.
- Chrome halves the frame rate when the laptop is on battery under 20% (energy saver), also in headless runs. Measure frame times with performance_tuning.battery_saver_mode.state set to 0 in the profile's Local State, or a 30 fps reading says nothing about the page.

- KodeWebsite/src/glass/liquidGlass.ts: update() sets the feImage width and height; PRESETS holds bezel and depth per kind of glass
- KodeWebsite/src/components/AutomationFlow.css: .flow-gate, the stations that showed the fault
- Check new image files in Firefox and in WebKit, not only in Chrome: calling `img.decode()` on every image after scrolling through the whole page finds a file that one engine cannot read. Lazy images inside something not displayed at that width never load, by design.
- Firefox's and WKWebView's own screenshots leave out `backdrop-filter`, so the glass looks clear in them. For Firefox, record a video (Playwright `recordVideo`) of a still page and pull frames from it: that shows the real frost.
- If thumbnails are ever made as AVIF again, keep both pixel sizes even.

- `KodeWebsite/src/assets/projects/thumbs/*.webp`, imported in `KodeWebsite/src/data/projects.ts`; how they were made is recorded in `KodeWebsite/src/assets/projects/sources.json`.
- `Hero()` in `KodeWebsite/src/App.tsx` holds the effect that hides failed tiles; `.tile--tall { aspect-ratio: 258 / 560 }` is in `KodeWebsite/src/App.css`.
