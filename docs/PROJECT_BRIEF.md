# Personal Portfolio V1.0 · Project brief

Build a centered, single-page portfolio for Kurt Timothy Valdez. A visitor should be able to identify the person and their focus at a glance, scan the project work, then follow the experience and certifications. This pass establishes the structure, visual hierarchy and interactions using editable temporary content.

## Approved page map

| Position | Content | Visitor task |
| --- | --- | --- |
| Sticky top navigation | KTV. links to the profile. Projects, Experience and Certifications link to their sections. A theme toggle sits alongside them. | Return to the top, jump to work or change the reading theme. |
| 1 · Profile and About Me | Halftone portrait on the left, name and short first-person introduction beside it on desktop. Eyes subtly follow the cursor. | Understand whose work this is and what they do. |
| 2 · Projects | A responsive grid of project summaries. | Scan the titles and understand each project's purpose. |
| 3 · Experience | A chronological timeline with period, role, organization and a short description. | Trace the sequence of roles. |
| 4 · Certifications | A compact list of credential titles, with issuer and date when supplied. | Read credentials quickly. |

The profile is the opening section. The owner explicitly folded About Me into it and set aside a separate landing section, Tech Stack and Contact for V1.0. Changes to this structure require the owner's permission.

## Design and implementation direction

Center the content in a column approximately 1000 px wide. Preserve the monochrome palette, dark and light modes, responsive desktop and mobile compositions, subtle motion and editable placeholders. The planning stack is React, Vite, TypeScript, Tailwind CSS and Lucide icons, with CSS/SVG for portrait interaction. Typography uses Geist, with Geist Pixel for display and Geist Mono for technical labels.

The owner directs scope. Design and planning establish the handoff and review criteria. Claude Code implements and tests the website. This documentation pass covers the handoff only.

## Content for the first pass

Use the known identity “Kurt Timothy Valdez” and the role “IT Student | Aspiring Developer” as editable defaults. A suitable draft introduction is “I’m an IT student learning web development. I enjoy building small tools that make everyday tasks easier.” Treat the wording as sample copy. The Student Grading System, BMI Calculator and Personal Website are available project examples from earlier coursework. Dates, credentials, employers, links and final assets need owner-supplied values. Use plainly marked sample entries wherever details are missing.

## Source record and handoff

The revised Portfolio Design Planning conversation governs V1.0. The Bryl Lim screenshot supplied in that conversation establishes the portrait-and-introduction composition. It shows a desktop crop on a white background, with a pixel-style name, small inline emphasis and open space around the portrait. It supplies no views of the lower sections or the mobile layout.

The earlier Claude Code prompt could be traced to its introduction. Its full wording was unavailable. The accompanying prompt reconstructs the handoff from the recovered decisions. Exact color values, mobile breakpoints and animation timings were unspecified. The design system supplies adjustable starting values for those details.

Read DESIGN_SYSTEM.md for presentation and interaction, use CLAUDE_CODE_PROMPT.md to start implementation, and review the result against DEVELOPMENT_CHECKLIST.md.
