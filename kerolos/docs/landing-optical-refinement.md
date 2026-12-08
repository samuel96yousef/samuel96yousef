# Landing composition and optical alignment — 23 November 2026

The landing now opens with a large editorial title beside a tall, rounded photograph. Text sits on paper instead of over the photograph, with one primary “Planera er dag” action. The automatic stack follows immediately, then the character reveal, package introduction and existing expanding photographic interlude. Mobile uses one readable column. The new image entrance starts at scale .97 and settles with the shared GSAP easing.

## Icons

Lucide supplies the local SVG library in `dist/assets/icons/lucide.svg`. This is a nine-icon subset, without a runtime package or third-party request. `sources.json` records the upstream file SHA and URL for each icon, and `LICENSE.txt` includes the Lucide ISC and inherited Feather MIT notices. The FAQ uses Lucide's plus paths inline so its vertical stroke can disappear independently.

The shared 24-unit viewBox, rounded strokes and 1.75 stroke width replace font-dependent plus and close glyphs. Actual controls have at least 44px touch areas. Symmetric plus/cross shapes are centered by their drawn bounds; the asymmetric play triangle has a 1px optical correction. The header wordmark no longer has a tiny secondary label pulling its visible center upward.

Menu state changes, hover and press feedback are brief. The plus enlarges subtly without rotating into a misleading close symbol. Pause/play icons follow the real playback state. The OS and site reduced-motion settings suppress decorative transitions. Text labels and accessible names remain on every control.

## Photograph and logo rendering

The seaside couple's focal point is raised to preserve their heads in landscape crops. Correct intrinsic width/height attributes now match every local photograph. During the stack transition, the source is sized once and transformed to cover the actual visible frame, instead of enlarging an already cropped grid thumbnail. This preserves the whole source for portrait/landscape transitions and avoids extra magnification. Plus controls counter-scale independently, preserving circular 44px buttons and equal 16px insets throughout the sequence. Existing pause, focus, offscreen, resize and reduced-motion behavior remains intact.

The optional metallic footer logo supports device pixel ratio 2 within the GPU texture limit and a 4096px cap. Its text mask is measured after letter spacing is applied and centered using visible glyph bounds, preventing font-metric baseline drift. The new solid hero CTA does not allocate a glass canvas.

No new higher-resolution photo files were downloaded: network access was unavailable. The existing local 1300–2000px images remain; this change fixes rendering and cropping, not source-image resolution.

## Verification

- All eight routes initialize with normal and reduced motion; the new hero opens the shared lightbox and preserves style selection.
- Production GSAP stack tests cover desktop/mobile dimensions, frame coverage, absence of extra image zoom, circular icons, equal icon insets, pause/replay, focus, resize and cleanup.
- Calendar, gallery filtering/lightbox recovery, package selection and draft-form checks pass.
- Material lifecycle/fallback checks pass; the optional material bundle builds successfully.
- Local references include validation of every external SVG symbol.
- Browser rendering and optical review remain unverified: the managed preview cannot bind its required port (`EPERM` on 127.0.0.1:4173), and the hosted page requires sign-in in the available browser. No infrastructure workaround was used.
