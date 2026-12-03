# Kerolos studio redesign

The site has one photographic landing page and dedicated pages for images, packages, the photographer and the enquiry. The gallery is the current priority: eliminate arbitrary crop ratios, large empty grid cells and repetitive viewing labels.

## Visual direction

- A single large landscape photograph introduces the homepage. Its real sky provides negative space for the message and enquiry action.
- A neutral white/graphite system, forest accent, system typography and the existing Kerolos wordmark connect the eight pages.
- The automatic photo stack and expanding photographic interlude remain. The cursor-responsive photo trail now accompanies the photographer's approach, where it can be explored without competing with the opening headline.
- Translucent surfaces belong to navigation and controls. Photographs remain clear, with restrained shadows and consistent corners.
- The gallery is a compact contact sheet with natural image proportions, three columns on wide screens, two on tablets and one on phones. Filters stay reachable while browsing. Repeated visible "Se bilden" labels are replaced by an optically centered Lucide plus; descriptive button names remain for assistive technology.
- The filter's shared selection surface animates through transforms. Image reflow uses the existing GSAP Flip integration. Reduced motion settles both immediately.
- The full-screen viewer keeps original proportions, filtered thumbnails, keyboard navigation and horizontal touch swipes. Pinch and vertical gestures do not change the selected photograph. The style action explicitly says what it does.

## References

- [Apple design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles): clear hierarchy and intentional details.
- [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials): material depth used for functional control layers.
- [Apple typography](https://developer.apple.com/design/human-interface-guidelines/typography): readable type and a compact hierarchy.
- [Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion): purposeful, precise and optional motion.
- [Kokonut UI Swipe Tabs](https://kokonutui.com/docs/navigation/smooth-tab): a moving selection surface as interaction inspiration. Implemented in the site's existing vanilla JavaScript/GSAP architecture; no React component or library code was copied.

## Validation

- Eight page initialization/navigation checks, gallery/style handoff and optional draft storage pass.
- Calendar keyboard flow, date validation, package switching, interrupted animations, image loading/retry and gallery interactions pass.
- Horizontal and reverse swipes, vertical movement and two-finger pinch isolation pass.
- Photo trail lifecycle, image readiness, reduced motion, touch scrolling and 30/60/120 Hz consistency pass.
- Local asset/alt/manifest checks, JavaScript syntax checks and the effects build pass.
- Managed preview cannot bind to 127.0.0.1:4173 (EPERM). No alternate preview infrastructure was introduced. The published homepage, gallery and filtered viewer were checked in Chrome. This revealed inherited space-between alignment on the plus control and inline formatting that forced a two-item minimum per column. The gallery now uses block figures and explicitly centered controls. The opening headline was also reduced slightly to keep the action and reassurance in the photograph's sky.

The photographs and prices remain clearly identified examples. The enquiry is still a local draft, not a connected sending service.
