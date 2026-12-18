# Design research

## Adoption and implementation review, December 15, 2026

These snapshots show installs reported by skills.sh and stars for the entire GitHub repository. They do not establish a worldwide download ranking or imply that a repository endorses Gogh.

| Skill | Installs | Repository stars | Practice adopted |
| --- | ---: | ---: | --- |
| [Frontend Design](https://skills.sh/anthropics/skills/frontend-design) | 1.3M | 208.1K | Avoid generic templates and interchangeable visual treatments. |
| [Web Design Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | 985.6K | 35.9K | Review focus, reduced motion, form behavior, and localization. |
| [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) | 514.3K | 163.8K | Apply stack-specific guidance and check responsive layouts. |
| [shadcn](https://skills.sh/shadcn-ui/ui/shadcn) | 187.2K | 130.6K | Reuse project components, semantic colors, and gap utilities. |

Compare the [Anthropic instructions](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), [Vercel review rules](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md), [Tailwind checklist](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/stacks/html-tailwind.csv), and [shadcn instructions](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md). Gogh keeps the owner's existing design decisions wherever a skill gives the model creative discretion.

Gogh uses Tailwind as an implementation choice for new compatible projects. The [theme bridge](https://tailwindcss.com/docs/theme), [dark selector](https://tailwindcss.com/docs/dark-mode), and [class detection rules](https://tailwindcss.com/docs/detecting-classes-in-source-files) follow Tailwind documentation. The export scope follows [MUI Data Grid](https://mui.com/x/react-data-grid/export/) and [AG Grid](https://www.ag-grid.com/javascript-data-grid/excel-export-rows/). The specific visual tokens and fallback choices belong to Gogh.

## First consultation on 14 December 2026

Facilities displayed on skills.sh, rounded. They do not measure single users, active use or quality. Sample of popular projects, without pretense of exhaustive ranking.

| Reference and facilities | How does the problem address | Question for Gogh |
| --- | --- | --- |
| [Frontend Design](https://skills.sh/anthropics/skills/frontend-design), 1.3 million | The [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) asks for specific composition for the theme and questions the repeated use of decorative cards and gradients. | How can we transform aesthetic judgments into verifiable conditions by the model? |
| [Taste Skill](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend), 90.9 thousand | It combines variation, motion and density controls with [browser and text checks](https://github.com/Leonxlnx/taste-skill). | What parameters does the user want to control by profile? |
| [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max), 512 thousand | [Design system generator](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) lists recommendations and patterns to avoid by product type. | What rules vary between areas and which ones belong to the base? |
| [Impeccable](https://skills.sh/pbakaus/impeccable/impeccable), 486 thousand | The [project](https://github.com/pbakaus/impeccable) distinguishes automatic detection, design criticism and quality audit. | What findings can be proven by the code and which ones need visual review? |

## Verified prohibitions

[Impeccable consulted fork](https://github.com/onixus74/pbakaus_impeccable/blob/main/source/skills/impeccable/SKILL.md) spells out prohibitions for gradient text, side tracks and color combinations associated with AI. [skill page](https://skills.sh/pbakaus/impeccable/impeccable) also identifies the first two patterns. Do not assume that every version contains the same limits.

[Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) identifies recurring compositions to guide the trial. The mention of a gradient at the opening of a page does not constitute universal veto to gradients.

## Visual references and existing projects

[Impeccable](https://skills.sh/pbakaus/impeccable/impeccable) consults existing product documents, identity and tokens. [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md?plain=1) recommends respecting the visual environment in specific changes and checking the rendered result. For Gogh, the comparison uses the current local decisions. The four confirmation options were defined in the interview.

## Audit of existing projects

[Impeccable audit command](https://impeccable.style/docs/audit/) keeps the code intact and organizes gravity findings, with location, impact and correction. In Gogh, the diagnosis precedes the migration strategy. Authorization to preserve violations has its own scope.

## Local activation and distribution

The installer considers the precedence of [AGENTS.override.md in Codex](https://developers.openai.com/codex/guides/agents-md/), the sharing of [AGENTS.md at Claude Code](https://code.claude.com/docs/en/memory) and [Gemini CLI GEMINI.md](https://geminicli.com/docs/cli/gemini-md/). Agent settings can change the discovery. Test the loading in new session.

## Typography

[Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) admits a family or two with clear function contrast. [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) offers predefined combinations. Gogh has adopted [Fontpair scale](fontpair.md) with a single family.

The experimental version of [Taste Skill Classics](https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/taste-skill-v2-experimental/SKILL.md) recommends next/font or own font-display swap hosting. Gogh has adopted local hosting adapted to the technology. Latin [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans/install) files come from the @fontsource-variable/plus-jakarta-sans 5.3.1 package, with OFL 1.1 license. See [Next.js](https://nextjs.org/docs/app/getting-started/fonts) and [Nuxt](https://fonts.nuxt.com/get-started/configuration).

The user chose a single standard family, Plus Jakarta Sans. The [Google Fonts metadata](https://github.com/google/fonts/blob/main/ofl/plusjakartasans/METADATA.pb) indicate normal and italic versions and variable weight axis from 200 to 800. The technical availability does not determine the approved weights.

## Spacing

[Impeccable](https://impeccable.style/docs/layout/) approaches related items and separates distinct groups. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/references/pro-rules.md) proposes hierarchical intervals. Gogh scale has been approved. Associations between functions and values will still be defined by the user.

The user has approved the three desktop densities and their associations per profile. For smaller screens, [Impeccable](https://impeccable.style/docs/adapt/) recommends checking for touch interaction and intermediate widths. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) guides starting with smaller screens and avoiding horizontal scrolling of the page.

Gogh adopts mobile-first in all profiles. Density cannot reduce the minimum touch. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends expanding the hit area beyond the icon when needed. In WCAG 2.2, the [2.5.8 AA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [2.5.5 AAA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) criteria use 24 and 44 CSS pixels per side, respectively, with exceptions. Dimension of the pending Gogh.

The minimum approved is 48px per side with touch and 44px with precise pointer without touch, with the exception of links in the text run in this last case. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ux-guidelines.csv) recommends visible focus including in dialogs. [WCAG criterion 2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) offers an area and contrast reference. Focus style still depends on decision.

The approved focus uses solid 2px contour with 2px remote. The color remains pending. For the next theme, [Impeccable](https://impeccable.style/docs/adapt/) guides replacing interactions that rely exclusively on hover and ensure touch, keyboard, and mouse usage.

Hover and pressure approved by component. For motion, [Impeccable](https://impeccable.style/docs/animate/) recommends quick feedback, interruption tests and preservation of information with reduced motion. Durations and curves depend on approval.

The [motion](../references/motion.md) durations and curves were approved. On loading, [Carbon Design System](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading) distinguishes the processing site from the entire page and generally dispenses skeleton in action controls.

The user approved [loading policy](../references/loading.md) and [empty states](../references/empty-states.md). [Carbon](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) differentiates first use, content removed and search without results. [Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) recommends guiding the next action and explaining failures in a specific way.

## Errors

GOV.UK guides explaining [the problem and correction](https://design-system.service.gov.uk/components/error-message/) and moving focus to [error summary](https://design-system.service.gov.uk/components/error-summary/) after invalid submission. In Gogh, the summary follows individual messages when there are multiple invalid fields.

The user approved [error policy](../references/errors.md). Focus after invalid submission can go to the first field with error or summary.

## Success confirmations

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ux-guidelines.csv) recommends short confirmation and toasts of 3 to 5 seconds for non-critical information. [Carbon](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines) limits the text of toasts to two lines. Gogh criteria still under discussion.

[notification policy](../references/notifications.md) was approved with 4 seconds for common messages and 8 seconds to undo. Simultaneous limits of 1 on the phone, 2 on the tablet and 3 on the desktop.

## Destructive actions

[Carbon](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) recommends dialogs for destructive or irreversible actions and specific verbs. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) recommends considering the focus on less destructive action. [three levels](../references/confirmations.md) were approved.

## Small screen dialogs

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) guides you to keep your focus on the dialog and confirm the discard of changes. The user approved [area policy](../references/surfaces.md).

## Main navigation

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) reserves the bar below main destinations and recommends up to five items with labels and icons. [Gogh navigation](../references/navigation.md) has been approved by profile.

## Secondary navigation

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ux-guidelines.csv) suggests trails in hierarchies of three or more levels. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) advises to present ancestors in hierarchical order. On the phone, the return to the upper level was approved. For [tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), automatic activation presupposes panels without noticeable delay.

## Cross accessibility

[Impeccable](https://impeccable.style/docs/audit/) checks semantics, labels, contrasts and keyboards. Gogh has adopted [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/#conformance-reqs) as a minimum requirement and additional improvements. [W3C](https://www.w3.org/WAI/test-evaluate/) guides combining human evaluation with tools. The informed exception does not eliminate a technical failure.

## Colors

The [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends semantic tokens and check for for foreground and background pairs. The default palette chosen was Neutral.

The user approved [Light, Dark, and System](../references/themes.md), with initial system. [Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette) offers pure and matized neutrals. The neutral scale direction has not yet been defined.

### Neutrals in popular skills

Consultation of 12/14/2026. Facilities informed by skills.sh, stars of the entire repository. Sample of four design references, without universal ranking.

| Skill | Installations | Stars | Color decision |
|---|---|---|---|
| [Frontend Design](https://skills.sh/anthropics/skills/frontend-design) | 1.3 mi | 207.7 thousand | The [Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) proposes to define four to six colors according to the design. |
| [Taste Skill](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend) | 901.7 thousand | 129 thousand | [Palettes by industry](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md). |
| [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) | 512,000. | 163,3 thousand | Combinations by product category. |
| [Impeccable](https://skills.sh/pbakaus/impeccable/impeccable) | 486,700 | 126.1 thousand | [Respects brand choices](https://impeccable.style/docs/colorize/) without requiring hue on all neutral surfaces. |

Count of the 194 [colors.csv](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/colors.csv) data lines per column and exact hexadecimal value. In Muted Foreground, #475569 appears 149 times and #94A3B8 appears 42 times. In Background, #F8FAFC appears 33 times and #0F172A appears 20 times. In Card, #FFFFFF appears 149 times. They are frequencies in the catalog, without real-use weighting. [shadcn/ui](https://ui.shadcn.com/docs/theming) shows Neutral in a configurable example. The frequencies in this catalog do not determine the Gogh standard.

## User choice

Comparator option A, Neutral, was approved as a specific pattern subject to project confirmation. [shadcn/ui documentation](https://ui.shadcn.com/docs/theming) separates the primary color from the text on it. Attribution of these roles for each theme is still under discussion.

The highlight is optional per project. Without it, the primary action follows [approved monochrome pattern](../references/themes.md). For the next decision, [shadcn/ui](https://ui.shadcn.com/docs/theming) distinguishes page and card tokens. [Impeccable](https://impeccable.style/docs/colorize/) respects the design color system without requiring hue on each surface.

The user approved the [backgrounds and surfaces](../references/themes.md) for both themes. For the text, [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) advises to check contrast pairs and keep labels visible in the fields. Neutral 500 over Neutral 200 results in 3.76:1 and Neutral 400 over Neutral 700 at 4.11:1. These pairs do not reach 4.5:1 for common text.

The user approved the text hierarchy, the contrast adjustments by background and the underlined rules. For borders, the [W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) distinguishes contours that are indispensable for identifying the control of decorative elements. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends checking color pairs in context.

The user approved [border policy](../references/borders.md). For rays, [Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) identifies the repetition of the same radius throughout the hierarchy as a recurring signal. [shadcn/ui](https://ui.shadcn.com/docs/theming#radius-scale) derives a scale from a base radius.

[radius per component](../references/radii.md) has been approved. In shadows, [Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) points to the repetition of identical shadows under all cards as cliché. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends a consistent elevation scale.

The user approved [shadow policy](../references/shadows.md) with theme scales. For iconography, [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends consistent SVGs and advises emojis as icons. [Lucide](https://lucide.dev/guide/basics/stroke-width) uses standard 2-unit dash, scaled with SVG size.

## Icon comparison

The user approved a configurable library per project and [iconography rules](../references/icons.md). After comparing the seven libraries, the user chose option A, Lucide, as Gogh standard, unless explicitly chosen otherwise. The 168 samples come from [Iconify Icon Sets](https://github.com/iconify/icon-sets/tree/master/json). The search preserves the design of each set and compares functional equivalences without mixing the collections in the skill distribution. Credits and licenses follow the page.

## Next comparisons

For each theme of the inventory, consult the relevant sources, register divergences and limitations, submit a proposal to the user and transfer only approved decisions to the skill references.

## Icon selection by function

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) guides the use of SVGs and the treatment accessible according to context. [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) distinguish controls with icons and decorative elements. [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) preserves brand identity. None of these guides requires approving a symbol per action. Gogh adopts contextual choice with reuse per function.

## Components

The user defined shadcn/ui as mandatory, unless explicitly chosen otherwise. [official skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) prioritizes existing components and semantic colors. [documentation of themes](https://ui.shadcn.com/docs/theming) recommends CSS variables. The user approved the integral application of the Gogh system with semantic tokens and preservation of functional and accessible structure. [Shadcn/ui CLI](https://ui.shadcn.com/docs/cli) offers prior and comparison of changes with `add --dry-run` and `add --diff`.

## Base and origin of components

The user approved stable Base UI for new projects, regardless of future changes in the shadcn/ui standard. [CLI](https://ui.shadcn.com/docs/cli) identifies Base UI as `base`. [official skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) recommends looking for existing components including in community catalogues. Gogh prioritizes local, official and official components. The user has approved explicit scope authorization for external sources and self-development.

## Button variants

[shadcn/ui](https://ui.shadcn.com/docs/components/button) provides six variants. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends a primary action by screen and semantic red for destructive actions. Gogh approved a primary action by interaction context and distinguished the secondary action with edge of complement with neutral background.

## Floating labels

The user chose the behavior of [Delineated Web Material Fields](https://material-web.dev/components/text-field/) with cut-off at the upper edge. The semantic association follows the [W3C guidelines](https://www.w3.org/WAI/tutorials/forms/labels/). The user approved 16px and 12px with weight 500, cut-off of 4px by side and transition of 150ms with ease-in-out, reduced to 0ms when requested by the system.

## Mandatory fields

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) suggests marking required fields. [GOV.UK Design System](https://design-system.service.gov.uk/patterns/question-pages/) recommends indicating optional fields. The user chose the contextual policy of Gogh, indicating the options in case of a tie.

## Auxiliary texts

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/templates/base/quick-reference.md) recommends persistent instructions for complex fields. [shadcn/ui](https://ui.shadcn.com/docs/components/base/field) offers FieldDescription and FieldError. The user has approved permanent instructions only when relevant, including during bugfixing.

## Character counters

The contextual policy follows the user's choice. [GOV.UK Design System](https://design-system.service.gov.uk/components/character-count/) documents the use of percentage threshold. Gogh sets 80% for exclusively technical limits, 90% for attention and excess over 100%.

## Multiline Fields

[Web Material](https://material-web.dev/components/text-field/) exemplifies initial lines and vertical resizing. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing) documents growth by content. The user approved seven modalities, with purpose limits and manual vertical adjustment only on the desktop.

## Search

[Carbon](https://carbondesignsystem.com/components/search/usage/) displays the cleaning action after typing. [W3C combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) differentiates to close the field cleanup list. The user approved immediate local filters, remote suggestions after 300ms and explicit upload in extensive sets.

## Search suggestions

[Baymard Institute](https://baymard.com/blog/autocomplete-design) alerts for excessive lists. [W3C combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) guides keyboard navigation. The user has approved limits of five, six and eight suggestions and the minimum of two characters in remote suggestions.

## Choice of selection components

[shadcn/ui skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) lists official controls. [Base UI combobox in shadcn/ui](https://ui.shadcn.com/docs/components/base/combobox) includes multiple selection. The ranges from 2 to 5, 6 to 10 and more than 10 options are approved Gogh decisions. Remote or dynamic lists use search regardless of quantity.

## Checkbox and radio

The user approved the dimensions and colors by state of the two controls. Keyboard navigation follows the W3C for [checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) and [radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) standards. CSS exemplifies the mixed state with a dash and uses text-disabled in the disabled checkbox indicator.

## Switches

The [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) recommends stable label and space drive. The user approved three tables for size, color and position, with reversal when failure.

## Single-select field

[UI Base](https://base-ui.com/react/components/select) documents alignItemWithTrigger=false to avoid overlapping. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) demonstrates navigation without immediate selection commitment. The user approved lists anchored in the field with up to 6, 8 and 10 visible options.

## Multiselect with chips

[Shadcn/ui combobox](https://ui.shadcn.com/docs/components/base/combobox) supports multiple chip selection. [W3C listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) guides you to avoid interactive controls nested in options. Gogh adopts the option as a target with a visual checkbox indicator and limits the chips to one, two or three depending on the screen.

## Dates

[GOV.UK Design System](https://design-system.service.gov.uk/patterns/dates/) distinguishes known dates from calendar-dependent choices. [shadcn/ui](https://ui.shadcn.com/docs/components/base/date-picker) combines Calendar and Popover. The user approved the ten Gogh input contexts and the DD/MM/YYYY format for full Brazilian dates.

## Calendar

[Shadcn/ui Calendar](https://ui.shadcn.com/docs/components/base/calendar) includes ranges. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/) describes keyboard navigation. The user approved both frames and adaptation for reduced widths. The width of calendar popovers follows the minimum grid targets.

## Timetables

[shadcn/ui](https://ui.shadcn.com/docs/components/base/date-picker) shows integration between date and time. [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/time) distinguishes the format from the regional presentation value. The user approved the input per minute and the five-minute step on the selector, according to the purpose and availability of the project.

## Upload of files

[GOV.UK Design System](https://design-system.service.gov.uk/components/file-upload/) combines the conventional selector with drag and drop. [WCAG criterion 2.5.7 2.2](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) provides an alternative without drag. The user has approved the seven upload contexts, measures and states of the component.

## Avatars and photos

[shadcn/ui](https://ui.shadcn.com/docs/components/base/avatar) provides alternative content when the image fails. [W3C](https://www.w3.org/WAI/tutorials/images/decorative/) guides you to avoid duplication of adjacent text. The user approved the photo hierarchy, initials and User icon, plus seven sizes per purpose.

## Groups of avatars

The [AvatarGroup of shadcn/ui](https://ui.shadcn.com/docs/components/base/avatar) offers surplus overlay and counter. Gogh reserves the overlap with the information groups and separates individual targets. Approval covers 3, 4 and 5 visible people and the +N summary.

## Badges

[shadcn/ui](https://ui.shadcn.com/docs/components/base/badge) offers Badge variants. [GOV.UK Design System](https://design-system.service.gov.uk/components/tag/) separates action status indicators. The user approved six variants in Gogh and the exception of 6px padding only in the small badge.

## Numerical counters

[Ant Design](https://ant.design/components/badge/) uses the visual limit of 99 and hides zero by default. [Material UI](https://mui.com/material-ui/react-badge/) describes how to include the count in the accessible action name. Gogh preserves the actual amount even above 99.

## Tooltips

[W3C](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) describes focus, hover and dispenses via Escape. [criterion 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) deals with persistence and access to the displayed content. The user approved 400ms waiting on hover, immediate keyboard opening, output after 100ms and 150ms fade.

## Popovers

[UI Base](https://base-ui.com/react/components/popover) leaves hover opening disabled by default. [shadcn/ui](https://ui.shadcn.com/docs/components/base/popover) offers composition with trigger and content. The user approved three tables for general popovers and preservation of specialized surface patterns.

## Early approval for shadcn/ui

In maintaining Gogh, incorporate without a new vote the shadcn/ui recommendations based on popular skill practices with verifiable adoption. Register sources and preserve previous decisions, accessibility and project exceptions. This editorial decision does not change the personalization interview of those using Gogh.

The skills.sh catalog features skill and stars installations in the repository. The observed indicators are approximate, vary over time and do not equal npm downloads.

| Skill | Installations | Repository stars |
|---|---|---|
| [shadcn](https://skills.sh/shadcn-ui/ui/shadcn) | 186.7 thousand | 130,6 thousand |
| [Web Design Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | 984,2 thousand | 35.9 thousand |
| [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) | 513.5 thousand | 163.8 thousand |

### Composition and alternation

[official skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) supports the rules of composition, triggers by base, controls, indicators and feedback. [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) reinforces accessible and semantic names. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/button/) guides keeping the name stable with aria-pressed. [UI Base](https://base-ui.com/react/components/toggle-group) offers multiple selection. The approved Gogh specific limits of 3 or 5 options prevail and the distinction between tools and form values.

### Charts

[UI UX Pro Max matrix](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/charts.csv) includes Chart.js among the alternatives for time series and bars. The author defined Chart.js as a universal standard, including in shadcn/ui projects, except for an established library or explicit choice. [Chart component](https://ui.shadcn.com/docs/components/base/chart) depends on Recharts. See [Chart.js accessibility orientation](https://www.chartjs.org/docs/latest/general/accessibility.html) for canvas.

### Choice of representation

See the UI UX Pro Max matrix above and the Chart.js guidelines for [line charts](https://www.chartjs.org/docs/latest/charts/line.html) and [bars](https://www.chartjs.org/docs/latest/charts/bar.html). The purpose table, the five-category ratings and limits in Doughnut and five simultaneous series by default are Gogh decisions.

### Graph colors

The policy approved uses Neutral up to three series and categorical palette for four or five, with specific treatments for highlight, history and semantic meaning. See [Chart.js patterns](https://www.chartjs.org/docs/latest/general/colors.html), the UI UX Pro Max and [non-textual contrast in WCAG](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) matrix. The Gogh-Charts.html options are proposed for evaluation, outside the distributions.

The author chose **B · Editorial** for four or five series. The ten values were transcribed from the comparator. The other palettes continue only as search alternatives. The choice covers colors, without automatically approving the other styles of the example.

### Lines

[Chart.js documentation](https://www.chartjs.org/docs/latest/charts/line.html) distinguishes monotonic interpolation and straight segments and describes the interruption in null with spanGaps disabled. UI UX Pro Max recommends distinguishing series by trace styles and labels. The author approved 2px, conditional markers of 3px and 5px in the interaction. The modular example uses [6.4] as a suggestion of historical trace, without setting the interval in the policy.

### Bars

[Chart.js documentation](https://www.chartjs.org/docs/latest/charts/bar.html) describes the application of the numerical radius at the ends of the cells and the interaction of the percentages with the thickness. UI UX Pro Max recommends ordering rankings by value. The author approved 4px radius at free ends, both percentages at 0.8 and limits per device.

### Doughnut and early approval for Chart.js

The author approved the 70% Doughnut and the next Chart.js checks that are based on popular skill decisions. Incorporate compatible practices, document the origin and preserve explicit preferences and accessibility. Approval is part of the maintenance of Gogh. It does not dispense with the project customization interview.

- The [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) registered about 513.7 thousand installations and 163.8 thousand stars in the repository. Its [graphics matrix](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/charts.csv) supports visible percentages, abstracts, tables, colorless identification, keyboard equivalents and gesture alternatives.
- [Web Design Guidelines from Vercel](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) registered about 984.9 thousand installations and 35.9 thousand stars in the repository. The [guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) cover locale-aware formatting with Intl, reduced motion, and announcements for asynchronous updates.
- The documentation of [Doughnut](https://www.chartjs.org/docs/latest/charts/doughnut.html) and [accessibility of canvas](https://www.chartjs.org/docs/latest/general/accessibility.html) guides implementation. For contrast between segments, refer to [W3C examples](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). The internal radius of 70% is a preference of the author.

## Data tables

For batch selection, [shadcn/ui](https://ui.shadcn.com/docs/components/base/data-table) uses page selection and partial status. [Carbon](https://carbondesignsystem.com/components/data-table/usage/) presents contextual actions after selecting records. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) describes the mixed state. Global range in two steps and persistence rules were approved by the author.

[shadcn/ui Data Table](https://ui.shadcn.com/docs/components/base/data-table) presents initial pagination of ten items and size controls. [USWDS](https://designsystem.digital.gov/components/pagination/) marks the current page with aria-current. [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) recommends representing the pagination in the URL. Context strategies, sizes and responsive limits were defined by the author.

For filters, [Carbon Design System](https://carbondesignsystem.com/patterns/filtering/) has immediate application, batch confirmation, indication of active filters and cleaning. [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) suggests reflecting the state in the URL. Gogh limits this practice to public and appropriate filters. See also [shadcn/ui Data Table](https://ui.shadcn.com/docs/components/base/data-table).

For sorting, see [W3C example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) and [UI UX Pro Max matrix](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/charts.csv). The button in the header and aria-sort follow these references. The initial direction by type, the three-state cycle and the treatment of missing values are decisions of Gogh.

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ux-guidelines.csv) addresses the excess width in tables. Gogh policy prioritizes localized expansion and scrolling. [USWDS](https://designsystem.digital.gov/components/table/) guides making the scrollable region focusable. [W3C](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) explains when the table needs to preserve both dimensions.

[Carbon Design System](https://carbondesignsystem.com/components/data-table/style/) relates density, header height and lines. [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) recommends tabular numbers and localized formatting. The matrix of dimensions, weights and spacing is approved by the author of Gogh.

The author approved minimalist and context-contained versions. See [Table structure](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/table.tsx), [TanStack Table integration](https://ui.shadcn.com/docs/components/base/data-table) and [W3C header semantics](https://www.w3.org/WAI/tutorials/tables/). The hover rule only on interactive lines is Gogh specific.

## Toolbar

[W3C](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) recommends at least three controls and internal arrow navigation. [UI Base](https://base-ui.com/react/components/toolbar) guides limiting text fields due to conflict with arrows. [skill shadcn](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) recommends flex with gap. Dimensions and visual constraints are Gogh decisions.

## Menubar

See [skill shadcn](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md), [Shadcn/ui Menubar](https://ui.shadcn.com/docs/components/base/menubar) and W3C guidelines on [conventional navigation](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/examples/menubar-navigation/) and [keyboard interaction](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/). Dimensions and usage restrictions are Gogh decisions.

## Dropdown Menu

### Context menu

[shadcn/ui](https://ui.shadcn.com/docs/components/base/context-menu) documents right click and long tap. [W3C](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) describes the keyboard opening. The context rating, the visible alternative and the tablet-touch sheet follow the Gogh decision.

### Action Menu

See [skill shadcn](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md), [Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) and W3C standards for [menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) and [keyboard interaction](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/). Measurements, visual restrictions and adaptation to bottom sheet are Gogh decisions.
