# Photographic direction and optional materials

## Unslop audit

Applied [Unslop by Damir Sokolovsky (@heydamir)](https://github.com/heydamir/unslop), specifically [SKILL.md](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md) and its signs, tokens, visuals and references. The skill is CC BY 4.0; this is a site-specific adaptation of its design-review method.

The existing photography, editorial gallery and motion already give the site a coherent identity. The weaker details were competing actions in the opening, several labels for the same enquiry action, small tracked uppercase labels and decorative plus signs on ordinary links. This pass changes those details and the type hierarchy without rebuilding the established gallery or adding invented proof.

Five-line direction:

1. Product and audience: wedding photography for couples planning their day.
2. Character: warm, close and editorial.
3. Visual world: natural light, photographic paper and camera glass.
4. First impression: a dominant photograph and oversized promise, followed by one clear planning action.
5. Signature: generous photographic framing, subtle material edges and the same “Planera er dag” action throughout.

The user's explicit references take priority over the skill's general bans on italic display type, textures, glass and looping motion. Cormorant Garamond is used across the main page. Warm paper and dark ink provide the base; a deep green accent is reserved for controls and selected states. Existing photograph colors remain untouched. The texture is a static SVG at low opacity. No testimonials, customer logos or performance figures were invented.

## Four requested projects

- [React Three Fiber](https://github.com/pmndrs/react-three-fiber), version 9.8.2 with React 19.3.1, renders the optional footer material through ShaderGradient. A `useThree` bridge advances this scene from the existing GSAP ticker. It does not create another scrolling system.
- [ShaderGradient](https://github.com/ruucm/shadergradient), the published npm version 2.4.20, supplies the footer's slow neutral surface. Version 2.4.24 appeared in upstream repository metadata but was not published on npm when checked. The exact installed versions and integrity hashes are in `effects/package-lock.json`. `lightType="3d"` and `grain="off"` avoid external HDR downloads and animated noise.
- [Liquid Glass JS](https://github.com/dashersw/liquid-glass-js), MIT, Armagan Amcalar. The button's rounded-rectangle distance and rim refraction are adapted from `container.js` (blob `cc2195fdc884b8e141adae39c0db7b8e3e95efd3`). The port samples only the existing local hero photograph; it does not use the upstream page-capture dependency or capture form contents. A normal semantic anchor and an opaque CSS fallback remain underneath.
- [Liquid Logo](https://github.com/collidingScopes/liquid-logo), MIT, Alan Ang. The footer wordmark adapts the alpha-edge treatment and cosine flow from `fragment-shader.glsl` (blob `50d201511d60b9e022114f6b42d81695dfc058ce`). The iteration count is bounded to four, the palette is warm silver, and the original text silhouette remains fixed. The upstream editor, upload, recording and export tools are not included.

The glass and logo are focused shader adaptations; they are not installations of the complete upstream applications. Required notices are shipped in `dist/effects/THIRD_PARTY_NOTICES.txt`. Third-party code stays in local assets; the site makes no runtime requests to a CDN.

## Loading and fallback behavior

The small material bootstrap runs after the semantic HTML. The React/Three/ShaderGradient chunk is dynamically imported only when the footer enters the viewport. Nothing is initialized with reduced motion or data saver enabled. Rendering pauses when offscreen, when the document is hidden, and while a dialog or mobile navigation is open. Disabling motion disposes the materials. Late imports are disposed rather than restarting an effect after the user disables it. GPU failure leaves the button, wordmark and dark footer usable.

The glass and metal use capped pixel density; the footer surface uses density 1. All canvases are decorative, hidden from accessibility APIs and excluded from pointer input. Booking controls and their state remain owned by the existing application.

## Build and validation

The main site is still static HTML, CSS and JavaScript. Only the optional material island is bundled: from `effects/`, run `npm ci` followed by `npm run build`. Build outputs are committed in `dist/effects/`; deploying them does not require installing packages on the host.

`scripts/check-materials.cjs` exercises visibility, overlay and tab pauses, OS/site reduced motion, data saver, late creation after disable/navigation, and the actual glass/logo factories with WebGL unavailable. The existing gallery suite covers the cards, introductory text, lightbox, calendar, package choices and enquiry draft. These are behavioral checks with mocked browser geometry, not visual QA.

The managed preview was attempted again after the environment recovery. It still failed to bind `127.0.0.1:4173` with `EPERM`, so desktop/mobile visual review and real browser GPU rendering remain unverified in this environment.

The actual glass and metal GLSL fragments both compiled and linked successfully against the shared vertex shader in the environment's Mesa EGL/OpenGL ES context. This validates shader syntax and linkage, not browser compositing or visual layout.
