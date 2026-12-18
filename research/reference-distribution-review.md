# Reference distribution review

The 81 reviewed files stay in the modular package. The portable document carries the guidance without requiring a separate asset folder. The audit and regression tests stay in the development repository.

For each file, check whether removal would lose a decision, a native style, or a directly usable data format. Each row below identifies a retained function. The style template is an adaptation example. The other styles are usable in their respective environments. A theme or component that is irrelevant to one project may be necessary in another.

All 454 JSON token names are unique across the 16 groups. The generated CSS exposes the same baseline values. JSON gives tools structured values without parsing selectors or evaluating theme overrides. CSS allows direct use in the browser without a generator. Neutral and spacing are especially small, but both formats support direct consumers. The application can choose either format. The token count excludes CSS-only aliases and local overrides.

## Decision guides

| File | Retained function |
|---|---|
| accessibility.md | Defines the minimum conformance level, additional requirements, and informed exception process. |
| avatars.md | Chooses image fallbacks, initials, group sizes, and permission-dependent presence. |
| badges.md | Distinguishes tags, counts, status badges, and removable chips. |
| borders.md | Assigns border and divider roles, contrast, and exceptions. |
| charts.md | Maps the question to the representation and covers scales, colors, and accessible alternatives. |
| confirmations.md | Selects the confirmation level by recoverability and impact. |
| controls.md | Defines control selection, state changes, target sizes, and label behavior. |
| dates.md | Distinguishes dates, times, and durations and handles calendar fit. |
| empty-states.md | Chooses messaging and recovery by the reason content is absent. |
| errors.md | Specifies validation order, field markers, character limits, and error recovery. |
| exports.md | Defines export scope, permissions, formats, and feedback. |
| icons.md | Specifies the icon family, stroke, sizing, and accessible labeling. |
| inventory.md | Provides the customization interview and follow-up topics. |
| loading.md | Governs delayed feedback, duplicate submissions, and determinate progress. |
| migration.md | Defines audit scope, preservation, and migration options for existing interfaces. |
| motion.md | Assigns timing, easing, and reduced-motion behavior. |
| navigation.md | Determines navigation patterns, breadcrumb depth, and tab interactions. |
| notifications.md | Maps outcomes to feedback and limits simultaneous toasts. |
| preferences.md | Sets component sourcing, library precedence, typography, and spacing. |
| profiles.md | Maps project areas to density scales at each breakpoint. |
| project.md | Defines the saved decision record, continuation, and chat shortcuts. |
| radii.md | Assigns corner radii and exceptions to each component. |
| restrictions.md | Defines the default prohibitions, scope, and authorization rules. |
| review.md | Provides the pre-delivery checks by component. |
| shadows.md | Assigns elevation and limits its use by role and theme. |
| surfaces.md | Chooses overlay types, dimensions, dismissal, and focus behavior. |
| tables.md | Defines table framing, responsive detail rows, sorting, filtering, pagination, and selection. |
| tailwind.md | Covers version compatibility, semantic utilities, and class discovery. |
| themes.md | Defines palette confirmation, theme persistence, and semantic roles. |
| tokens.md | Connects decisions to implementation files, required inputs, and validation. |
| upload.md | Sets file selection, progress, failure, and recovery behavior. |
| visual-references.md | Distinguishes instructions to apply a style from examples supplied for critique. |

## Stylesheets

| File | Retained function |
|---|---|
| avatars.css | Positions presence, stacks, and responsive avatar content. |
| badges.css | Renders badge variants, numeric counts, and overlay placement. |
| borders.css | Resolves theme-specific border, input, and focus aliases. |
| chart-editorial.css | Exposes the ordered Editorial series palette in both themes. |
| chips.css | Wraps selected values and sizes removal affordances. |
| choices.css | Styles checkbox and radio states, including mixed selection. |
| controls.css | Applies responsive control sizes, keyboard focus, target sizes, and text area behavior. |
| counter.css | Aligns the field counter and helper text without overlap. |
| density.css | Maps profile spacing to responsive custom properties. |
| dropdown.css | Sizes and positions menu content within the available area. |
| floating-label.css | Positions labels and creates the input border notch. |
| menubar.css | Lays out persistent menu triggers and their states. |
| motion.css | Maps timing tokens to motion preferences. |
| navigation.css | Selects navigation dimensions by viewport. |
| neutral.css | Supplies native palette variables used across component styles without a conversion step. |
| popover.css | Constrains general popovers and styles entry and exit states. |
| primary.css | Resolves theme-dependent primary action colors. |
| radius.css | Applies radius tokens to component identifiers. |
| semantic-colors.css | Exposes theme-specific status backgrounds and foregrounds. |
| shadows.css | Connects elevation variants to each theme. |
| spacing.css | Supplies the native spacing scale used by density and layout rules without a conversion step. |
| surface-colors.css | Resolves semantic background and interaction colors. |
| surfaces.css | Applies overlay limits and the scoped calendar width exception. |
| switch.css | Renders switch track, thumb, and interactive states. |
| table.css | Implements table density, framing, sorting controls, and responsive behavior. |
| tailwind.css | Maps CSS variables to Tailwind utilities and the project theme selector. |
| text-colors.css | Resolves text roles and contrast adjustments by theme. |
| toggle.css | Styles the pressed and unpressed states of toggle groups. |
| toolbar.css | Lays out tool groups, buttons, and separators. |
| tooltip.css | Defines tooltip sizing, theme colors, and presentation. |
| typography.css | Applies responsive type styles and approved font settings. |
| upload.css | Defines the upload drop zone and its interaction states. |

## Adaptable styles

| File | Retained function |
|---|---|
| interactions.css.template | Provides adaptable hover and disabled-state selectors with bindings that depend on the project. Keep it separate from automatically imported styles. |

## Structured tokens

| File | Retained function |
|---|---|
| avatars.json | 45 tokens. Avatar dimensions, group limits, and presence sizes. |
| borders.json | 18 tokens. Border widths and color references for fields, dividers, and focus. |
| controls.json | 32 tokens. Control dimensions by viewport and input targets. |
| density.json | 90 tokens. Profile and breakpoint spacing references. |
| motion.json | 9 tokens. Durations and easing curves. |
| navigation.json | 40 tokens. Navigation dimensions by breakpoint. |
| neutral.json | 11 tokens. Neutral palette values for contrast checks and non-CSS consumers. |
| primary.json | 6 tokens. Primary action colors in both themes. |
| radius.json | 7 tokens. Corner radius scale. |
| semantic-colors.json | 28 tokens. Status background and foreground pairs. |
| shadows.json | 10 tokens. Elevation values in both themes. |
| spacing.json | 19 tokens. Spacing scale for density resolution and non-CSS consumers. |
| surface-colors.json | 23 tokens. Surface and interaction backgrounds. |
| surfaces.json | 13 tokens. Overlay dimensions before component-specific adjustments. |
| text-colors.json | 18 tokens. Text role references in both themes. |
| typography.json | 85 tokens. Font family and type scale values. |
