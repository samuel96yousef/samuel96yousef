# Viewfinder motion, December 3

Reference: a user-supplied portfolio export (Elin Varga — Photographer, sample
portfolio). Its animations and transitions were reviewed as a motion reference
only; no markup, styling, imagery or copy was copied. The reference builds on
the same GSAP / ScrollTrigger / Lenis stack this site already uses, so the
techniques port directly.

## Taken

Three camera-native ideas, rebuilt in this site's quieter cadence and its light
palette. Each one owns exactly one CSS property, so none of them competes with
the scroll choreography already in `app.js`:

- **Focus pull** (`data-focus-pull`, `filter`). The frame arrives a touch soft
  and resolves over 1.6 s, the way a lens settles before the shutter. On the
  home hero this runs with the existing masked line reveal, so the photograph
  and the headline resolve together. `data-focus-pull="deep"` takes the blur
  from 9px to 14px. Skipped entirely on a metered connection, as the material
  effects are.
- **Aperture iris** (`data-iris`, `clip-path`). The portrait on the about page
  opens from a closed aperture to the full frame over 1.5 s. At full radius the
  circle clears the corners, so the frame's own rounding takes over again.
  Replaces the generic `data-reveal` that was on that frame.
- **Pointer drift** (`data-pointer-drift`, `transform`). The hero photograph
  answers the pointer by up to 18px horizontally and 12px vertically. The frame
  is inset by -2.5% so it can move without ever exposing an edge. Fine pointers
  only; it resets when a dialog opens or the tab is hidden.

The reference's eased in-page anchor scrolling was already here, with the same
quart-out curve (`app.js`, `scrollToTarget`).

## Deliberately not taken

- **The aperture intro overlay.** It is the reference's signature piece, and it
  is a page-wide loader that holds content for about 3.2 s. `integrated-motion.md`
  records the decision not to add a loader or artificial content delay. Taking
  it would reverse that decision, and it costs most on the first visit, which is
  the one that matters for an enquiry.
- **The page progress bar.** `app.js` states the decision: a quiet sticky
  header, no page progress meter.
- **The pinned horizontal contact sheet**, with its velocity skew and
  counter-parallax. The technique is sound, but it is a new section rather than
  a transition, and this site has no horizontal photo track to apply it to.

## Contract

State comes from the `html.reduced-motion` class that `app.js` keeps current and
from its `kerolos:motion` event, so `viewfinder.js` works whatever order the
deferred scripts run in and follows the footer motion toggle in both directions.
Every effect is applied from JavaScript only, so without it each frame is simply
itself: unblurred, unclipped, undisplaced. Reduced motion is additionally
enforced in `viewfinder.css` so the frames are correct before the toggle runs.

## Validation

`scripts/check-viewfinder.cjs` drives a real browser: the blur starts and
resolves, the iris opens from a closed aperture to the full frame, the pointer
displaces the hero frame, the frame has bleed, and all three are absent under
reduced motion. All eight routes load clean. `python scripts/check-site.py` and
the four JSDOM suites in `npm test` pass unchanged.
