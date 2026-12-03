# Charles Design Laws: final refinement review

This records the earlier single-page refinement. The subsequent multi-page implementation is documented in [Charles Unslop](charles-unslop.md). As of 23 November 2026, names/email are optional and an explicit opt-in can preserve a draft in sessionStorage; the earlier persistence gap described below has been addressed with clear removal and session-restoration information. No data is sent to the photographer.

Source: [Charles Design Laws](https://github.com/LemonFace0309/charles-skills/blob/main/skills/drops/charles-design-laws/SKILL.md), supplied by the user. Reviewed in its eight-step order. The requested material and motion effects remain part of the design brief.

## 1. Job, tasks and inventory

Job: help a couple understand Kerolos's photographic approach and prepare a wedding photography enquiry.

No usage analytics were available. Tasks are ranked from the core product task: prepare an enquiry; view photographs and styles; compare packages; learn about the photographer and contact them. Returning to an unfinished enquiry in a later session is an additional task (assumed).

Inventory: the header has the brand/home link, library/about/package navigation, planning action and mobile menu. The opening has the photography category, two-line promise, explanation and planning action. The introduction has a statement, supporting text and photographer link. The card stack has photographs, playback and grid controls; the library has style filters, selectable images, captions, a planning link and the image-source disclosure. The lightbox has image navigation, thumbnails, close and style selection. The interlude, about photograph and copy provide editorial context. Packages have three tabs with prices/durations, details and planning actions. The journey describes three stages. The enquiry has three steps, current/completed progress, Back/Continue/review controls and selection feedback. FAQ answers open in place. Footer controls cover planning, home, concept information, credits and reduced motion. Calendar, draft and information dialogs have close/back paths.

Questions: wedding date, unknown-date checkbox, venue, package, photo style, optional message, names and email. The calendar provides month/year and day selection. The gallery and package actions carry choices into the form. The review dialog shows the resulting draft, an edit action and a download action.

Missing for a real service: Kerolos's approved portfolio, biography, prices, contact details and a submission destination. The existing page explicitly identifies the illustrative material and says that it creates a draft, sends nothing and reserves no date. The refinement cannot honestly replace those missing business inputs with invented information. Cross-session draft recovery is also not present; see step 6.

## 2. Remove work that does not help

The photographic category stays because the short headline alone does not identify the service. Pricing, example-material disclosures, ways back and help remain visible where needed. The hero's competing secondary action, ornamental link plus signs, footer star and noninteractive scroll cue were removed. The optional free-text question now opens in one native details row; it never opens another disclosure. The library, package comparison and primary planning route stay directly available. No blocking tour precedes the first action.

## 3. Take work off the couple

| Question | Treatment and reason |
| --- | --- |
| Date | Asked through the existing Swedish calendar; the couple's wedding date cannot be inferred. Empty by default, with an unknown option. |
| Venue | Optional text; there is no known venue and a home-address autofill would be misleading. |
| Package | Four visible choices, defaulting to help choosing. A package is only preselected after the user chooses it on the page. |
| Style | Five visible native radio choices replace the enhanced page's closed dropdown. Existing photo selections synchronize them. The select remains the no-JavaScript fallback. |
| Message | Optional, disclosed in place, retained when the row closes. |
| Names and email | Asked because no account details are available; the existing `name` and `email` autofill hints remain. |

The app never invents a wedding date, preselects a paid package by default or requires typed date formatting. The calendar uses the device's local date. No completion-time promise was added without evidence. A photo style or package chosen earlier stays visible in the enquiry selection feedback.

## 4. Group related controls

Package and style each have one native fieldset and legend. The optional message expands within its own row. Date and venue, preferences, and contact information remain separate steps. The three progress segments now meet as one continuous sequence. Input labels remain associated with their controls. Pixel-level proximity checks remain unverified because rendering was blocked.

## 5. Establish one primary action

“Planera er dag” is repeated for planning links. The header treatment is quiet and outlined, leaving the larger hero action dominant by intent. The form has one primary forward action at each step and a quieter Back action. Price-sorted packages keep their natural order. The library and planning route remain at the ends of the main navigation. Quarter-size, greyscale and five-second visual checks could not be run.

## 6. Finish truthfully

Existing progress identifies the current step and completed steps; Back retains values. Existing validation moves focus to the invalid field without clearing other answers. Review provides the specific draft, editing and download. Download feedback says the document was downloaded, not sent to Kerolos.

Known gap under the Zeigarnik effect: closing the tab or starting a new browser session does not recover personal enquiry data. The current page explicitly promises that personal information stays only in the open tab and any file the visitor downloads. This pass preserves that contract rather than adding silent persistent storage. A later persistence feature should explicitly offer local saving, explain it and provide removal. Real sending remains unavailable until contact details and a service are supplied.

## 7. Polish and requested exceptions

The typography, spacing, input states and accent palette share the new material stylesheet. Controls retain focus outlines and reduced-motion alternatives. Short viewports receive a smaller heading and tighter spacing so the opening remains usable.

The requested automatic cards, glass action, neutral ShaderGradient surface and liquid-metal wordmark depart from Occam's preference for purely functional elements. The depth/refraction and moving highlights also depart from the law of Prägnanz's simplest flat form and can draw attention under Von Restorff. They are intentionally retained at the user's request, confined to the photographic stage, main action and footer. They pause offscreen and under overlays, and have static reduced-motion and WebGL fallbacks. No decorative animation blocks navigation or enquiry completion.

## 8. Verification and delivery by law

Behavioral checks use the actual site scripts and production GSAP libraries in JSDOM, with mocked layout. They cover the cards, lightbox, styles, package selection, Swedish calendar, three-step form, validation and draft. Added assertions cover the five visible styles, gallery-to-form synchronization and preserving optional text when closing/reopening its row. Material lifecycle tests cover offscreen/hidden-tab/dialog pauses, reduced motion, data saver, asynchronous cleanup and functional WebGL fallbacks. The glass and metal shaders compile and link in Mesa OpenGL ES. The static asset and hosting-manifest checks pass.

Unable to run: the 390 × 844 phone render, a wider desktop render, measured proximity, thumbnail/greyscale visual hierarchy, the five-second look, font/image compositing and in-browser GPU appearance. These would catch clipping, poor grouping, competing emphasis, unreadable text and rendering differences. The managed Sites preview exits with `EPERM` binding its port. No substitute preview app was built.

Changes by law:

- Pareto: the opening gives the photograph, promise and planning action greater prominence.
- Occam: redundant hero action, decorative plus signs, footer star and scroll cue are removed.
- Progressive disclosure: optional free text opens in place and retains entered text.
- Recognition over recall: all five styles are visible, with earlier photo choices reflected in the form.
- Uniform connectedness: enquiry progress is drawn as one connected sequence.
- Similarity: planning action wording and accent states are consistent throughout.
- Von Restorff: the header planning link is quieter than the primary hero action.
- Aesthetic-usability: shared type and material tokens, responsive heading scale and retained interaction states complete the polish.

## Subsequent package-pricing reference

The user's six pricing improvements are adapted to a one-off wedding service. Each package now shows three primary deliverables first. A single in-place comparison exposes the complete existing example content, prices and durations. Price is larger than the other package details and is labelled as an example including VAT beside the amount. The middle package retains its initial focus and receives a neutral column tint in the comparison; there is no unsupported “most popular” claim.

Package buttons now say “Välj [paket] till utkastet”, describing the existing action precisely. The nearby reassurance says that the choice can be changed and that the form takes no payment. Annual billing, savings, cancellation terms and free-plan claims were not invented for this wedding service. Opening the comparison refreshes scroll-trigger geometry and never changes the chosen enquiry package.
