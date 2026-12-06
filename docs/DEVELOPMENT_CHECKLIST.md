# Personal Portfolio V1.0 · Development and QA checklist

Use the boxes during implementation and review. All start open. Compare visual results with DESIGN_SYSTEM.md and the original profile screenshot when available.

## Structure and content

- [ ] Confirm React, Vite, TypeScript, Tailwind and Lucide are configured in the implementation project.
- [ ] Read from top to bottom. The sticky header leads into one combined profile/About Me block, Projects, Experience and Certifications, in that order.
- [ ] Confirm the header contains KTV., the three named section links and a theme toggle. Each link reaches its intended heading and KTV. returns to the profile.
- [ ] Confirm the profile uses editable name and intro fields, projects use the grid, experience uses a timeline and certifications use a list.
- [ ] Check for a duplicate introduction, separate Tech Stack or Contact, or other sections outside the approved scope.
- [ ] Confirm examples are clearly temporary wherever needed, especially role history and credentials. Check that no control points to a dummy destination.

## Visual review matrix

Suggested test widths sample the layouts. Resize continuously between them to catch wrapping problems.

| Review surface | Pass condition |
| --- | --- |
| Desktop, around 1440 px, both themes | Content is centered near the approved 1000 px width. A halftone bust sits left of the name and short introduction. Navigation and section edges align. |
| Intermediate, around 768 px, both themes | Grid columns and profile arrangement adapt before text is cramped. The name, timeline dates and certification rows have room to wrap. |
| Mobile, 320 and 390 px, both themes | Portrait precedes the introduction. Cards read in one column. Navigation remains reachable, anchors clear the sticky header and no horizontal page scrolling is needed. |
| Enlarged text or 200% zoom | Text stays visible. Sticky controls, wrapped rows and focus outlines do not cover the content being read or operated. |

- [ ] Compare the desktop profile directly with the reference crop for portrait prominence, name hierarchy, reading width and breathing room. Judge the lower sections against the approved plan.
- [ ] Inspect both themes for readable secondary text and clear controls. Check text contrast, focus visibility and portrait detail against each background.

## Interaction review

- [ ] Tab through navigation and the theme control, activate them with the keyboard and verify visible focus and understandable accessible names. Confirm the theme button exposes its state.
- [ ] Move the pointer across and beyond the portrait. Both pupils track gently, stay within the eyes and return to rest on exit. Repeat after resizing.
- [ ] Test touch scrolling and reduced-motion preferences. The neutral portrait stays aligned and all sections remain visible and usable.
- [ ] Toggle themes while scrolled to a lower section. The page, list, timeline, cards, header and focus styles all switch consistently.

## Maintainability and handoff

- [ ] Edit a project title and add or remove one entry in the shared content module. The grid reflows with stable item identities.
- [ ] Try a long role or credential title and an omitted issuer or date. Check for clipping, stray separators and visible empty fields. Restore the planned sample entries.
- [ ] Verify the portrait can be replaced and eye alignment adjusted in the documented location.
- [ ] Run the available build and relevant checks. Inspect the rendered page for missing assets, broken anchors and console errors.
- [ ] Record the run command, editable content and portrait locations, tested screen sizes and themes, and any failures or unverified checks. Record visual deviations for owner review before changing scope.
