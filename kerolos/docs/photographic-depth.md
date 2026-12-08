# Photographic depth — 23 November 2026

The latest request was that the site felt flat and lacked depth and quality. The landing now has a stronger photographic hierarchy: a deep forest backdrop with a very subdued landscape image, a large mounted portrait, and a smaller foreground detail photograph. Matte borders, an offset backing sheet and shadows with separate contact and ambient components establish three physical planes. The hero keeps one primary action and the existing typeface, names and reference photographs.

The backdrop, main portrait and detail move at different speeds with scroll. Desktop pointer movement tilts the main portrait by at most two degrees. Scroll, pointer and entrance transforms use separate elements to avoid overwriting each other. Keyboard focus levels the image and suppresses pointer movement; open dialogs and hidden tabs reset it. Reduced motion releases the scroll triggers, kills the tilt tweens and removes pointer listeners. The static composition remains complete without these enhancements.

The gallery has a tonal stage and more clearly grounded card shadows. A raised paper section follows it. The package teaser becomes a framed print, while gallery, about, package and contact surfaces receive restrained depth appropriate to their content. All photos retain their existing click behavior and accessible names. The small foreground photo opens the same viewer and preserves style handoff to the enquiry.

`dist/depth.css` is the final presentation layer. `dist/assets/ambient-grain.svg` is a separate low-opacity background texture; the original shared paper texture remains unchanged. No external assets, tracking, runtime packages or dependencies were added.

Validation: eight real routes initialize with normal and reduced motion. Existing gallery, stack, calendar, package, navigation and draft-form checks pass. Added checks exercise both hero photo controls, bounded pointer rotation, focus reset, reduced-motion cleanup and the independent scroll planes. Static asset checks include the new texture and CSS references. JavaScript syntax and whitespace checks pass.

Visual browser QA remains unverified. The supported managed preview still fails with `EPERM` while binding 127.0.0.1:4173. The site itself is published through the existing owner-private hosting flow; no preview-infrastructure bypass or access change is used.
