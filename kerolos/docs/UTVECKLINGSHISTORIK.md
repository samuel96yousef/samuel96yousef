# Kerolos Photography

Private Swedish photography website concept. Static HTML, CSS and JavaScript with an optional bundled React/Three material island; all image, font and animation assets are hosted locally. Entry point: `dist/index.html`.

## Pages and authoring

The landing page introduces the photographer through a large editorial hero, automatic photo stack, letter reveal, package teaser and photographic interlude. The full library, biography, package comparison and enquiry have independent URLs:

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/bilder/` | Filterable image library and lightbox |
| `/om/` | Photographer and working process |
| `/paket/` | Example prices, package details, comparison and FAQ |
| `/kontakt/` | Date, style and package choices; local enquiry draft |
| `/integritet/` | Current prototype's privacy information |
| `/kakor/` | Local storage and unverified hosting-cookie disclosure |
| `/villkor/` | Prototype limitations and future booking requirements |

Edit shared markup in `content/`, then run `python scripts/build-pages.py`. It generates eight real static pages with unique titles/H1s and only their applicable controllers/dialogs. `dist/credits.html` remains a standalone source list. CSS and application JavaScript are maintained directly in `dist/`; the generator does not overwrite them. Package/style selection crosses pages through whitelisted nonpersonal query values. Old homepage fragment links redirect to the corresponding page. Navigation uses ordinary links; supported browsers add a short cross-document transition, disabled for reduced motion.

## Experience

- GSAP 3.13.0 + ScrollTrigger and Lenis 1.3.27 share one animation ticker.
- Adapted components from the user's Annnimate Starter Pack: SplitText line/word reveals, smooth native FAQ accordions, a sweeping mobile drawer and one pointer-reactive elastic divider. See `docs/annnimate.md` for source and integration details. All honor OS and site motion preferences; the divider stays still on touch devices.
- Editorial opening with a large title beside an unobstructed portrait, one primary action, sticky navigation and a quiet scale-.97 entrance. Local Lucide icons share stroke weight, optical alignment and short press/hover feedback. See `docs/landing-optical-refinement.md`.
- Staggered text, a letter-by-letter introduction and a photographic interlude that expands into the page as it enters. The introduction's characters fade and rise in reading order with short, distinct overlaps; scrolling backward reverses the sequence. SplitText preserves Swedish characters and accessible copy, reflows with the viewport and restores plain text for reduced motion.
- Six photographs begin in a frame that fills 92% of the stage width and 88% of its available height. The stage tracks the viewport on desktop and mobile. They fan apart, settle into the real grid, hold for browsing, and return to the stack automatically in an 11.35-second cycle. The sequence starts when at least half the stage is visible; it is independent of scroll position and does not pin the page. Full-source image transforms fit the changing visible frame without stretching or enlarging an already cropped thumbnail. The plus controls counter-scale to retain their size and insets. User pause, keyboard focus, hover over the open grid, hidden tabs, open dialogs and offscreen visibility stop the animation. A direct grid action stops the cycle, with a replay control available.
- The user's Dqnamo Kitchen reference informs the card depth, tactile playback button and a label control that smoothly changes width. Its scroll-fade approach is adapted to thumbnail and filter rails: the gradient depth follows the remaining scroll distance and disappears at either end. These use the site's existing JavaScript/GSAP runtime. The separate optional footer material below introduces React; the Dqnamo adaptations remain independent of it. See `docs/dqnamo.md`.
- The separate style-introduction section was removed at the user’s request; Documentary, Editorial and Cinematic remain available through the library filters and enquiry choices.
- The user's Luma Studio references inform the centered italic library heading, generous space, rectangular library images and quiet captions. The unfiltered collection uses alternating, differently sized photo compositions with larger central images; mobile becomes a readable two-column sequence with full-width photographs. The introduction places Kerolos's copy beside a tall photograph with a simple caption and soft, Apple-inspired corners. The rounded frame clips the existing photo parallax. Existing photographs and branding are retained.
- The photo grid adapts to Documentary, Editorial and Cinematic filters with GSAP Flip. Redundant photo counts, filter counts and decorative labels have been removed. Photo styles can be carried directly into the enquiry.
- On mobile, library filters remain reachable in a sticky, horizontally scrollable row, with fades only at edges where more choices exist.
- The lightbox has a filtered thumbnail rail with edge fades, roving keyboard focus, Home/End navigation and direction-aware crossfades. The current photo stays visible during loading; stale requests and requests completed after closing cannot replace it. Failed images have a retry action. Style selection stays disabled until the selected photo is loaded. Short viewports hide the rail to prioritize the image.
- Wedding packages use an editorial photo-and-details presentation with accessible tabs. Prices and durations remain visible for comparison; browsing a tab does not select a package in the enquiry. Only the package CTA makes that choice. All three articles stay visible without JavaScript, and transitions support rapid reversals and reduced motion.
- Without animation libraries, JavaScript or with reduced motion, the six photos appear directly in an accessible CSS grid and playback controls stay hidden. Resizing preserves the cycle position and manual pause; motion-setting changes clear transforms. The removed ring's Draggable and InertiaPlugin dependencies are no longer shipped.
- Reduced motion respects the OS and the footer toggle. No-js content stays visible; the enquiry button requires JavaScript.
- Shared photo lightbox with filtered sequences, arrow keys, touch swipes, focus restoration and a style-selection action; package preselection, FAQs and mobile menu.
- A three-step enquiry with truthful progress, optional planning details, back navigation without losing input, validation before proceeding, and a downloadable draft. Package and photo-style choices remain visible. All personal fields are optional for this local-only draft. Personal data is not sent to a server or email service and is not saved between page visits by default. An explicitly enabled checkbox stores the draft in sessionStorage for the tab session, including its current step. Revoking the option deletes the stored copy; Clear also removes visible fields and the review copy. Browser session restoration may preserve sessionStorage, so explicit removal is provided and explained. Blocked storage never prevents using the form or falsely reports successful deletion.
- The date field opens a Swedish calendar with Monday-first weeks, month/year selection, an accessible keyboard grid, selected/today states, clear/today actions and disabled past dates. It uses local date values without UTC conversion. Desktop uses an anchored dialog where space allows; mobile uses a bottom sheet. The native date input remains the form data source and the fallback if JavaScript or dialog support is missing. Choosing a day is a preference, not an availability check or booking.
- Dqnamo-inspired refinements extend to tactile date/form controls, smooth enquiry-step height changes and a moving package-tab indicator. Interrupted changes and reduced motion settle immediately; the photographer's scroll-linked image interlude is preserved.
- The latest animation reference informs dialog entrances from scale 0.97, small press feedback, and directional form steps (forward from the right, back from the left). Transform/opacity handle movement, with height animation limited to content resizing. Existing accordions animate to natural height. No unrelated password, theme or tooltip feature was added.

## Material and hierarchy refinement

The larger opening now uses one repeated “Planera er dag” action. Warm paper, ink and a restrained green accent support the photography. The main page uses Cormorant Garamond throughout. Small uppercase labels and decorative plus signs on ordinary links were removed. User-requested glass, metal and ShaderGradient treatments are confined to the footer; the latest opening uses a solid primary action, and honor visibility, motion preferences, data saver and WebGL fallbacks. See [the Unslop audit, sources and implementation notes](docs/materials.md) and [the Charles Design Laws review](docs/charles-design-laws.md). The latter also informed visible photo-style choices, in-place optional free text, connected enquiry progress and a quieter header action. Package prices are prominent and labelled as examples; each panel leads with three important deliverables, with the full content in an expandable comparison. “Välj [paket] till utkastet” buttons identify package preselection explicitly and explain that it can be changed without payment.

The [Charles Unslop review](docs/charles-unslop.md) covers the new landing-page structure, subtraction, distinct page compositions and the explicit exceptions preserving the user's chosen photographic motion and material effects.

The subsequent [Apple-inspired refinement](docs/apple-refinement.md) adds an inset photographic opening, quieter navigation, shared rounded image surfaces, segmented controls and shorter package transitions. `dist/polish.css` provides the shared presentation layer, followed by the latest `dist/landing.css` and `dist/icons.css` refinements. The stack compensates rounded corners against its nonuniform card scaling, preserving both photo proportions and the visible corner shape. Existing brand typography, automatic stack, character reveals and separate page structure remain.

The latest [photographic depth refinement](docs/photographic-depth.md) adds a forest hero backdrop, mounted portrait and overlapping detail photograph. Independent scroll planes and bounded pointer tilt give the composition spatial movement while preserving keyboard behavior and reduced motion. The gallery stage, package print and selected content surfaces use coherent contact and ambient shadows. `dist/depth.css` is the final presentation layer.

The [photo trail](docs/photo-trail.md), adapted from the supplied Kingsley M. recording, is the latest hero enhancement. Ten photographs follow cursor history through perspective depth and spring settling, with quiet automatic motion on touch devices and when idle. Stable view/pause controls preserve keyboard access. Reduced motion restores the mounted photographs. `dist/photo-trail.css` follows `depth.css`; the separate large stack remains unchanged. Run `NODE_PATH=/path/to/jsdom/node_modules node scripts/check-photo-trail.cjs` for its lifecycle and interaction checks.

## Before launching for real clients

The user supplied the photographer name **Kerolos**. Photography, biography copy, working methods, packages, prices and deliverables are illustrative and visibly identified as such. Replace with approved material.

No contact email, phone number, location, business details or submission service was supplied. The form intentionally creates a clearly labelled draft; it never claims successful delivery or a confirmed reservation. Connect a real server endpoint and email service, add photographer contact details and appropriate privacy information before accepting real enquiries.

Read the [20-point Swedish/EU risk audit and exact replacement templates](docs/legal-audit-2026-11-23.md). The new policy pages describe the current prototype honestly; they do not certify GDPR compliance or replace verified company information, platform-cookie inventory, processor/transfer assessment, model/advertising permissions or real sales terms. The private hosting audience is preserved.

## Verification

After editing markup, run `python scripts/build-pages.py`. Run `node --check` on `dist/app.js`, `dist/routes.js`, `dist/inquiry.js`, `dist/gallery.js`, `dist/experience.js`, `dist/annnimate.js`, `dist/stack.js`, `dist/packages.js` and `dist/calendar.js`, then `python scripts/check-site.py`.

`node scripts/check-pages.cjs` initializes each real route with normal and reduced motion. It checks the page menu, single H1, absence of hidden duplicate full sections, photo/style handoff, valid/invalid query values, optional draft saving/restoration/removal, unavailable storage and legacy links. Requires the same development-only JSDOM setup below.

`node scripts/check-gallery.cjs` composes the generated page sections into an integration fixture and exercises the actual scripts in JSDOM with the production GSAP, ScrollTrigger, SplitText, Flip and Lenis libraries. It verifies automatic playback without scroll, large desktop/mobile frame bounds, undistorted photo transforms, pause/focus/visibility behavior and resize cleanup; text and menu/FAQ transitions; filters, adaptive edge fades, thumbnail navigation, delayed/stale photo loading and recovery; packages; Swedish calendar selection, month/year changes, leap years, keyboard boundaries, clearing, unknown dates and validation; and enquiry transitions and draft creation. Requires `jsdom@26.1.0` on `NODE_PATH` as a development-only tool. JSDOM verifies behavior with mocked geometry; it does not render or validate the visual layout or animation quality.

The managed Sites preview CLI was attempted, but the environment denied binding 127.0.0.1:4173 (`EPERM`). Browser QA was therefore not available in local preview. Do not bypass the managed preview infrastructure.

## Research and assets

See `dist/credits.html` for image sources, animation docs and visual inspiration. Images and local WOFF2 fonts are included in the deployment.

The user-provided Zen UX notes informed the refinement: fewer competing actions and labels, consistent spacing, meaningful progress, reversible choices, direct feedback and useful failure states. No fabricated progress or invented customer claims were added.

Hosting identity is preserved in `.openai/hosting.json`. The committed static output can be deployed directly. After changing material source, run `npm ci` and `npm run build` from `effects/`. Versions are pinned in its lockfile. The optional React/Three bundle is deferred until the footer enters the viewport. Run `NODE_PATH=/path/to/jsdom/node_modules node scripts/check-materials.cjs` for lifecycle and fallback checks.
