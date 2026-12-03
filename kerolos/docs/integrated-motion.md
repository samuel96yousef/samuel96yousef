# Motion refinement, November 29

Reference: https://integratedbio.com/ (user-supplied motion analysis and public page structure reviewed). Its quiet section cadence is the reference, adapted to a wedding photographer. The exact runtime version and video activation behavior described by the user were not independently verified.

Implemented in the existing GSAP/ScrollTrigger/Lenis system:

- Grouped supporting copy and actions enter in reading order: 18px travel, 850ms ease-out, 105ms stagger.
- Home gallery and package teaser headings use the existing masked line reveal system.
- The package photograph reveals through a small inset and 1.055-to-1 scale, settling over 1.45 seconds. The crop is temporary; final image proportions remain unchanged.
- Group entrances run once, remember completed sections across motion preference changes, and finish immediately when a child receives keyboard focus.
- Reduced motion reverts transforms, opacity and masks using the existing GSAP context. The content remains visible without JavaScript.

No page-wide loader or artificial content delay was added. Existing automatic cards retain their pause controls. The user-requested scroll-driven character reveal remains on the photographer introduction.

Validation: eight routes initialize with both motion preferences; focus settles the introduction action; switching to reduced motion removes the photograph trigger and mask. Existing gallery, keyboard/calendar, package and enquiry checks pass.
