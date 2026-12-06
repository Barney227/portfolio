# Personal Portfolio V1.0 · Design system

## Composition

Use the portrait and the owner's name as the two anchors of the opening view. The reference places a tightly cropped grayscale bust to the left of a large pixel-style name. Below the name, short lines of sans-serif text form a distinct reading column. Some words receive quiet inline emphasis. Apply that hierarchy to Kurt's own short introduction. Keep any emphasized words in the reading flow and style them as ordinary text unless they have a real action.

Center the page wrapper at approximately 1000 px. Align navigation and section edges to that wrapper. Keep body copy left-aligned. The portrait and introduction form one profile block, followed directly by Projects, Experience and Certifications.

## Working tokens

The approved direction is monochrome. These values are proposed implementation defaults and can be tuned together during visual QA.

| Semantic token | Light | Dark | Use |
| --- | --- | --- | --- |
| Canvas | #FAFAFA | #111111 | Page and space around the portrait |
| Surface | #FFFFFF | #191919 | Navigation and project cards |
| Text | #171717 | #F4F4F4 | Name, headings, primary text |
| Secondary text | #515151 | #B8B8B8 | Dates, issuers and supporting copy |
| Divider | #D8D8D8 | #383838 | Decorative rules and timeline rail |
| Focus | #202020 | #F5F5F5 | Visible keyboard outline with a small offset |

| Element | Working specification |
| --- | --- |
| Name | Geist Pixel, 36–56 px fluid size. Allow the full name to wrap without crowding the portrait. |
| Section and item titles | Geist, medium or semibold. Try 26–32 px for sections and 18–22 px for items. |
| Introduction and descriptions | Geist, 16–18 px, line height around 1.5. Keep introduction paragraphs short. |
| Metadata | Geist Mono, 13–14 px. Use sparingly for dates and technical labels. |
| Spacing | Start with 16–24 px page gutters, 16–24 px card padding and 48–72 px between sections. |
| Surfaces | Quiet one-pixel rules and modest corners. Use whitespace to group related content. |

Use available font assets and sensible sans-serif and monospace fallbacks so the layout works during loading. Dark is the earlier proposed starting theme. Explicit theme selection should apply consistently to the full page, including icons, focus rings and the portrait surround.

## Layout by component

- **Navigation.** Keep KTV., the three section links and theme control reachable at every width. On narrow screens the section links can wrap to a second row. Size anchor offsets to the actual sticky header height.
- **Profile.** On wide screens start with roughly two parts portrait to three parts text. Give the portrait a stable aspect ratio and keep the eyes inside the crop. Stack portrait then introduction as soon as side-by-side copy becomes cramped. Leave enough space after the introduction to distinguish Projects.
- **Projects.** Use a grid of equal-width cards with aligned title and summary insets. Three concise examples can share one desktop row. Reduce to two columns or one as text requires. Let heights grow when descriptions wrap.
- **Experience.** Place entries along a single vertical rail. Align each marker with its entry heading. Put dates close to roles and let descriptions grow vertically.
- **Certifications.** Use simple list rows. Lead with the credential title, then issuer and date. Wrap metadata beneath the title on small screens. Omit missing optional values and their separators.

## Interaction and accessibility

Use an original temporary portrait with a halftone treatment that keeps the facial features legible in both themes. Anchor each pupil within the same coordinate system as the artwork. Map pointer direction to a few pixels of movement, clamp it to the eye opening and recenter on pointer exit. Keep the face neutral on touch and when reduced motion is enabled. Decorative eye layers should be hidden from assistive technology.

Use brief transitions for existing controls and pointer movement. A starting duration of 120–180 ms is sufficient. Keep reading and navigation usable with motion disabled. Use semantic headings, real anchor links, a keyboard-operable theme button with an accessible name and discernible state, and visible keyboard focus. Give a meaningful portrait a concise text alternative. Keep link and control boundaries legible in both themes.
