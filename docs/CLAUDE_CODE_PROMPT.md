# Claude Code · Personal Portfolio V1.0

This is a reconstructed implementation prompt based on the approved planning conversation. Use the text below as the task.

## Task

Implement Kurt Timothy Valdez's responsive, centered, single-page portfolio. The first review is about composition, typography, responsive behavior and interactions. Use temporary content that the owner can replace easily. Read PROJECT_BRIEF.md and DESIGN_SYSTEM.md alongside this prompt and use DEVELOPMENT_CHECKLIST.md for acceptance.

Inspect the existing project first. Reuse compatible code and conventions. For a fresh project, use React, Vite, TypeScript, Tailwind CSS and Lucide icons. Use CSS/SVG for the portrait treatment and cursor interaction. Keep the site lightweight and preserve the approved scope. Ask the owner before changing the page structure.

## Build this page in order

1. **Sticky navigation.** Align the KTV. wordmark, Projects, Experience, Certifications and theme toggle with the centered content wrapper, approximately 1000 px wide. Make the wordmark link back to the profile. Use native in-page links with matching section IDs. Account for a wrapped header on mobile.
2. **Integrated profile and About Me.** On desktop put a grayscale halftone bust on the left and Kurt's name and brief first-person introduction on the right. Use the Bryl screenshot's relative placement, pixel-style name and short reading lines as visual guidance. Use an original replaceable portrait placeholder. Fit the eye layers to that artwork. Limit cursor-following pupil movement, restore a neutral gaze on exit and keep the portrait static on touch or reduced motion. Stack the portrait and copy on narrow screens.
3. **Projects grid.** Give each item a title and one clear summary. Seed with the Student Grading System (enter and display grades), BMI Calculator (calculate BMI from user input) and Personal Website (present profile and project work). Render a project link only if a usable destination is supplied.
4. **Experience timeline.** Use a single chronological column with aligned markers and editable period, role, organization and summary. Use visibly generic sample content, such as “Example role” and “Sample organization.”
5. **Certifications list.** Show title, issuer and date with a restrained row treatment. Use sample titles and issuers. Omit absent optional values cleanly.

Keep the profile and About Me together. Leave separate Landing, About Me, Tech Stack and Contact sections outside this release.

## Visual and technical direction

Follow the monochrome light and dark themes in the design system. Use Geist for body copy, Geist Pixel for the display name and Geist Mono for compact metadata. Use subtle transitions, generous outer margins and a consistent left edge. Favor text alignment and whitespace over added decoration. Preserve the hierarchy with long titles, narrow screens and fallback fonts.

Keep profile fields and section entries together in one easy-to-find typed content module. Include stable IDs for repeated entries. Keep the portrait asset reference and eye alignment settings easy to locate together. Put theme and spacing values in shared tokens. Keep components small enough to edit each section independently. Clean up any event listeners or animation frames used for the portrait. Avoid new services or content-management dependencies.

## Verify and report

Run the project's available build and relevant checks. Inspect desktop and mobile compositions in both themes. Exercise anchors, keyboard focus, theme switching, pointer exit, touch and reduced motion. Change a sample entry to confirm that longer content wraps and absent optional fields disappear. Restore the intended sample copy afterwards.

Report how to run the site locally, where to edit content and replace the portrait, which checks passed, and any checks you could not run. Keep these instructions in the implementation handoff. Deployment and final content entry are outside this pass.
