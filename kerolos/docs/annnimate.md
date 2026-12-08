# Annnimate integration

Source: the user's `annnimate-starter-pack.zip`, supplied on 2026-11-19.
Its README grants use of its 20 free components in any project, without required attribution or expiry. The original archive is retained in the conversation attachments; only the selected runtime adaptations are deployed.

`dist/annnimate.js` adapts four supplied components:

- **text-reveal**: SplitText line masks, character/word/line staggering, automatic resplitting and ScrollTrigger options. Applied to section headings and the scroll-linked introduction. The existing hero entrance remains separate.
- **accordion**: the simultaneous height, rotating-icon and vertical-bar-fade timeline, adapted to native FAQ `<details>` elements. Native keyboard/no-JS behavior and multiple open answers remain available.
- **multi-level-drawer-menu**: the first panel's clip reveal, staggered link entrance and shorter closing timeline. The site has no submenu level, so no second panel, demo cards or extra navigation items were added.
- **elastic-divider**: the quadratic pinned curve, pointer-speed amplitude and fast-attack/elastic-release calculation. Kept to one separator, with a lower amplitude and mouse-only interaction.

`dist/stack.js` originally used the pack's stacking-card approach as a starting point for a composition based on the user's `20261119-1206-42.7528158.mp4` reference. The user subsequently requested near-full-screen cards, automatic animation and Dqnamo Kitchen as a reference. The current version is an automatic, visibility-aware GSAP loop with large opening frames, a fanned transition and a long hold in the grid. It does not pin or require scrolling. Reduced motion or missing JavaScript leaves the finished grid visible. Direct grid and replay controls remain available, and covered photos cannot receive keyboard focus. See `dqnamo.md` for the follow-up design sources.

Adaptations share the existing GSAP 3.13.0 runtime. SplitText 3.13.0 is locally hosted with its license header preserved. Existing Lenis, photo filtering and form behavior are retained. The separate eleven-image library remains; only the featured ring was replaced, and its Draggable/InertiaPlugin dependencies were removed.

The adaptations support both OS and user-selected reduced motion, terminate interrupted animations before replacing them, keep text visible if scripts fail, and avoid duplicating global initialization functions from the standalone demos. Reduced motion makes menus and FAQ transitions immediate and leaves the divider still. No autoplay divider, new counts, tracking, external fonts or external runtime requests were introduced.

## Introduction lettering

On 2026-11-20 the user requested a more visible character-by-character reveal. Research references were [Codrops' staggered letter reveal](https://tympanus.net/codrops/2020/06/17/making-stagger-reveal-animations-for-text/), [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). The Codrops article was available through its search extract; direct fetching returned 403.

The introduction now uses individual characters in line masks, kept inside word groups for natural wrapping. Each character starts transparent and 65% below its resting position, then fades and rises with a short easing curve. A 0.075 stagger relative to a 0.28 duration keeps only a few letters in motion together. The whole sequence follows scrolling with a 0.35-second catch-up and reverses on upward scrolling. It finishes while the heading is still comfortably in view. Other heading animations keep their existing timing. No additional library or network requests are required.
