# Dqnamo Kitchen reference

User-supplied reference: https://www.dqnamo.com/kitchen, reviewed on 2026-11-20.

The public experiments informed these bounded adaptations:

- **Playing Cards** (https://www.dqnamo.com/experiments/playing-cards): physical card depth, restrained fan angles and a slight lift on hover. Kerolos retains its own photographs and stack-to-grid composition from the user's video.
- **Dynamic Button** (https://www.dqnamo.com/experiments/dynamic-button): measure the changed label, animate the control's width and bring in the new label. The playback button uses an independent GSAP implementation in `stack.js`, with a pressed surface inspired by **Tactile Button** (https://www.dqnamo.com/experiments/tactile-button).
- **Scroll Fade List** (https://www.dqnamo.com/experiments/scroll-fade-list): fade depth follows the distance from each scroll edge. Adapted horizontally for the image thumbnail and mobile style-filter rails, including zero fade when all content fits.

No Dqnamo page branding, demo artwork or React components were bundled. These interaction patterns are implemented in the site's existing static JavaScript and GSAP stack. Public source links are included on the image/technical credits page.

The requested automatic image sequence uses a large viewport-relative frame, fans into six photos, holds the grid for browsing and returns to the stack. Hover over the open grid, photo keyboard focus, an open dialog, a hidden tab and leaving the viewport pause it. Manual pause persists; the grid shortcut stops the loop until replay. Resizing keeps the cycle position, and reduced motion presents an ordinary photo grid.

The subsequent calendar request extends those principles to the booking draft: a tactile date control, a Swedish date grid with a gentle month transition, smooth form-step height changes and a package indicator that moves between choices. The calendar is an independent implementation using native dialog and form semantics, with local-date arithmetic and a native input fallback. It does not claim photographer availability. The scroll-linked interlude animation the user specifically liked is unchanged.
