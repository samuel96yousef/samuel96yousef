# The camera sequence, December 3

A new route, `/upplevelse/`, built to a brief: the camera assembles while a
counter fills, the view dollies into the lens glass and ends in a shutter
flash; the flash reveals a viewfinder that pulls into focus; a contact sheet
runs sideways; an aperture opens onto a portrait; a calm closing section
carries the booking button.

Reference: a user-supplied portfolio export, reviewed as a motion reference
only. No markup, styling, imagery or copy was copied.

## Reverses an earlier decision, on request

`integrated-motion.md` records that no page-wide loader or artificial content
delay was added, and `app.js` records that there is no page progress meter.
The opening here is both: it holds the page for about five seconds behind a
fixed overlay with a filling counter. That was asked for explicitly after the
trade-off was put, so it stands — but it is confined to this one route. The
eight existing pages are untouched and still have no loader.

Mitigations, since the cost falls on a first visit: a Skip control that runs
the sequence to its end immediately, reduced motion that removes the opening
altogether, and nothing deferred behind it — the page below is complete and
in place while the overlay plays.

## Structure

Five sections, generated from `content/sections/cinema-*.html` like every
other page, so the route stays in the same build.

- **Opening.** Body, top plate, dial, shutter button and lens each arrive from
  their own direction and lock in on `back.out`, staggered, while a counter
  runs to 100% and names what it is fitting. The camera answers the cursor on
  fine pointers. A dolly scales the lens group 16× about the glass, then the
  flash fires. The flash is moved to the body first, so the overlay can be
  removed underneath it while the frame is still white — the handover reads as
  one shutter actuation rather than a cut.
- **Viewfinder.** Pinned. The photograph pulls from `blur(16px)` and 1.2 scale
  to sharp while shutter, aperture and ISO step through real values and the
  focus box turns green past 86%.
- **Contact sheet.** Pinned and translated sideways, over a film base with
  sprocket holes and frame numbers. The strip skews with scroll velocity,
  clamped to ±5°, and each frame counter-drifts for depth.
- **Aperture.** Pinned. A circle opens from nothing onto the portrait, a ring
  expands away, and the two figures count up.
- **Closing.** Back onto paper, so the site's own footer lands on its own
  ground, with the booking button pointing at the enquiry.

## Selected works

The arc between the aperture and the closing section. Seven frames on one
horizontal axis, heights stepping 44 / 60 / 80 / 100 / 80 / 60 / 44 per cent of
`--arc-max`, all at 4:5, centred so the outer two bleed off both edges. The
sizes are nth-child rules on `.cine-arc`, not markup, so reordering the photos
never breaks the crescendo; `embrace.jpg` is the portrait at the middle because
it is the only one shot tall.

On entry the frames rise from `y: 54` and fade in middle-outwards — the centre
first, the edges last — which reads as the shape opening rather than a row
arriving left to right. The order is derived from the index, so it survives a
change in the number of frames.

Below 760px there is no room for a crescendo: the row becomes a snap scroller
at one height and keeps the page from widening.

## Typography

The studio redesign retired the serif: `--serif` is aliased to `--sans`, and
headings are the system grotesk at weight 600 with -.045em tracking. This page
follows that, and carries contrast in `em` through colour rather than italics.
An earlier draft here set a serif and was wrong about the current system.

One deliberate exception: `Utvalda arbeten` is set in `--brand`, italic — the
Cormorant Garamond the wordmark still uses, and the only serif the system kept.
The reference layout leads with a display line of that kind, and the section is
the one place on the route that returns to paper, so the break is the point. To
drop it, delete the two `font-family: var(--brand); font-style: italic` pairs in
`.cine-selected-head` and the heading falls back to the page grotesk.

## Contract

State comes from the `html.reduced-motion` class that `app.js` keeps current
and from its `kerolos:motion` event. Under reduced motion the opening never
fires — now or after a later toggle — the camera stays in flow as a plain
first screen, the strip becomes an ordinary horizontal scroller, the arc stands
still, and the counters show their figures, which live in the markup.
Everything is applied from JavaScript, so without it the route is simply its
six sections in order.

## Cost

The route is about 13,800px of document, four pinned sections, and roughly five
seconds before the first scroll. That is the shape that was asked for. If it
should become the home page, change the key in `PAGES` in
`scripts/build-pages.py`; nothing else depends on the route name.

## Validation

`scripts/check-cinema.cjs` drives a real browser: the counter fills, the page
is held and released, the focus box reports sharp, the sheet travels and leans,
the iris opens, the counters settle, the arc keeps its symmetric crescendo on
one axis and bleeds off both edges, every section is visible under reduced
motion with no overlay or lock, and the page never widens on a phone — where
the arc becomes one uniform height in a snap scroller. All eight routes load
clean. `check-site.py`, `check-viewfinder.cjs` and the four JSDOM suites pass
unchanged.
