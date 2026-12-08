# Apple-inspired refinement — 23 November 2026

The user asked for Apple inspiration to improve quality. The implementation takes spatial hierarchy, material restraint and precise feedback as references, while retaining Kerolos's warm paper/ink/green palette, Cormorant Garamond, photography and separate pages. No Apple logo, photography, fonts or product copy was used.

References reviewed:

- [Apple's iPhone presentation](https://www.apple.com/iphone/) — concise headings, prominent imagery and clearly grouped choices.
- [Apple Human Interface Guidelines: Motion](https://developer.apple.com/design/human-interface-guidelines/motion) — purposeful, brief, interruptible feedback, with reduced-motion alternatives.

## Implemented

- A slightly inset, near-viewport hero with a generous rounded frame. The main photograph and existing two-line promise still dominate. Heading size accounts for viewport height as well as width; the hero can grow when text needs room.
- A quieter translucent header with rounded active navigation and a restrained planning action. Header dimensions remain fixed during scrolling to avoid content jumps.
- Consistent image corners across portfolio, photographer, package and teaser surfaces, with restrained shadows. The image library's asymmetric composition remains intact.
- A compact floating playback control for the automatic stack. Its photos still start large and retain pause, focus, visibility, dialog and reduced-motion safeguards. Rounded clipping is compensated against the outer card's scale so corners remain circular while the cards change proportions. Geometry is read at setup; the existing frame update handles the compensation.
- A contained filter control and a segmented package selector with a moving selected surface. The equal-width selector sets indicator width once per target/resize and animates translation. Package image changes are shorter and less pronounced; interruption cleanup and keyboard selection remain.
- Softer planning controls and calendar/dialog surfaces, with strong visible focus. The single-column enquiry and all draft/privacy behavior remain unchanged.
- The glass action is now a capsule. Its shader clamps the corner radius to half the shorter edge, matching CSS's treatment of a large radius instead of sampling an impossible 999px corner.
- Existing scroll-linked character reveals, photographic interlude, large automatic stack and requested glass/metal footer materials are preserved. Reduced motion removes the added hover transformations.

`dist/polish.css` is the final presentation layer shared by all eight generated pages. It changes no data collection, prices, claims or hosting access. `dist/stack.js` and `dist/packages.js` contain the bounded animation refinements. The glass shader in `effects/src/glass.js` was rebuilt with the existing pinned dependencies. No additional runtime library or external asset was introduced.

## Verification

Static page/asset/fragment checks and JavaScript/CSS parsing pass. JSDOM checks exercise all eight real routes and the combined gallery/package/calendar/form behaviors with normal and reduced motion. The existing photo-proportion assertion also verifies that both rendered corner axes remain equal through the stack, unfolding and return states. Material lifecycle/fallback tests pass, and the updated capsule glass vertex/fragment shaders compile and link in Mesa OpenGL ES. The production effects bundle builds successfully with the existing dependency versions.

Visual browser QA remains unverified: the managed Sites preview again failed with `listen EPERM 127.0.0.1:4173` after the environment resumed. The daemon reports the preview stopped. No alternate preview server or browser installation was used. JSDOM does not measure perceived smoothness, layout, image cropping or final GPU appearance.
