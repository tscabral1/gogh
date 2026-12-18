# Themes and visitor preferences

Offer Light, Dark, and System in every profile. Default to System unless the project owner explicitly chooses otherwise. Follow the [accessibility policy](accessibility.md) for any exception that creates a barrier.

## Behavior

1. Save the visitor's choice per application across sessions. Keep it separate from the project configuration and the effective theme.
2. Read the saved choice before first paint. If unavailable or invalid, fall back to System. In System mode, follow prefers-color-scheme changes immediately. Keep manual choices fixed. When switching back to System, apply the current system setting.
3. Set the effective theme on the document root and synchronize color-scheme for native controls. Initialize the theme in the document head or the framework equivalent. Prevent flashes and hydration mismatches. Respect the application's security policy.
4. Support keyboard and touch access. Give the selector an accessible name and identify the current choice without relying on color. When storage is unavailable, keep the choice in memory for the current page.

## Colors

Confirm Neutral (option A in the comparison tool) before applying it. The project palette and the visitor's theme are independent.

| Token | Color |
|---|---|
| neutral-50 | #FAFAFA |
| neutral-100 | #F5F5F5 |
| neutral-200 | #E5E5E5 |
| neutral-300 | #D4D4D4 |
| neutral-400 | #A3A3A3 |
| neutral-500 | #737373 |
| neutral-600 | #525252 |
| neutral-700 | #404040 |
| neutral-800 | #262626 |
| neutral-900 | #171717 |
| neutral-950 | #0A0A0A |

Keep independent values for both themes, with the same semantic functions in the components. Use tokens for backgrounds, surfaces, text, icons, borders, focus, states, charts and messages. Do not automatically reverse the colors. The scale does not determine the role of each tone nor defines brand or status colors. Ask for necessary decisions not yet approved.

Validate contrast pairs separately in each theme and state. Include background images, overlaps and transparencies when applicable. Test keyboard operation, manual selection, reloads, system changes, blocked storage, and first paint in both themes.

## Backgrounds and surfaces

In the Neutral palette, apply this table to all profiles, unless explicitly instructed otherwise. White corresponds to #FFFFFF. If the palette is customized, respect the values authorized in the project. A highlight color does not automatically replace the backgrounds.

| Token | Light | Dark | Usage |
|---|---|---|---|
| surface-page | neutral-50 | neutral-950 | Main background |
| surface-card | white | neutral-900 | Cards |
| surface-header | white | neutral-900 | Header |
| surface-sidebar | white | neutral-900 | Sidebar |
| surface-modal | white | neutral-900 | Modals |
| surface-dropdown | white | neutral-900 | Dropdowns |
| surface-input | white | neutral-900 | Input fields |
| surface-secondary | neutral-100 | neutral-800 | Secondary background |
| surface-tertiary | neutral-200 | neutral-700 | Tertiary background |
| surface-hover | neutral-100 | neutral-800 | Surface hover |
| surface-selected | neutral-200 | neutral-700 | Selected area |

Allow pure white on the predicted surfaces and avoid black pure on the dark theme. Do not create levels with arbitrary transparencies or decorative gradients. Preserve the hierarchy without relying only on shadows. Keep the same functions between pages and components.

Apply surface-hover only to components with background change predicted in [interaction table](controls.md). Preserve the specific primary button hover. Do not signal selection only by background color. Include another noticeable indication and expose the state to assistive technologies. Check contrast in normal, hover and selected states.

## Text hierarchy

Use these semantic tokens with Neutral, unless explicitly instructed otherwise. For an exception that introduces a barrier, follow [informed decision](accessibility.md).

| Token | Light | Dark | Usage |
|---|---|---|---|
| text-heading | neutral-900 | neutral-50 | Securities |
| text-body | neutral-900 | neutral-50 | Main text |
| text-secondary | neutral-700 | neutral-300 | Secondary text |
| text-helper | neutral-600 | neutral-400 | Helper text |
| text-label | neutral-800 | neutral-200 | Labels |
| text-placeholder | neutral-500 | neutral-400 | Placeholder |
| text-link | neutral-900 | neutral-50 | Links |
| text-disabled | neutral-500 | neutral-400 | Text disabled |
| text-on-primary | neutral-50 | neutral-900 | Text on the primary button |

For normal text, including placeholders, require at least 4.5:1 on the effectively displayed background. In the light theme, switch Neutral 500 for 600 on secondary, tertiary, hover and selected backgrounds. In the dark, switch Neutral 400 for 300 on tertiary and selected backgrounds. Re-evaluate when changing status or entering an internal surface. In custom backgrounds, measure again. Do not apply text-on-primary outside the primary button.

Do not simulate hierarchy with opacity. Do not use decorative colors in titles, text gradients or alignment justified by default. Keep links in paragraphs always underlined. In navigation and breadcrumbs, underline only on hover. Preserve visible focus and other signs of interactivity beyond color.

## Semantic colors

For data visualization, apply the specific exception of [adaptive colors](charts.md). The categorical palette of the charts does not change the colors of the controls or the highlight choice.

Use color moderation and only to communicate a function. The project highlight choice is independent. Save [explicit exception](restrictions.md), apply the families below.

| Function | Family | Usage |
|---|---|---|
| Success | Green | Confirmations and operations completed |
| Error | Red | Invalid faults and validations |
| Destructive | Red | Destructive actions |
| Warning | Amber | Alerts and situations that require attention |
| Information | Blue | Relevant contextual information |
| Neutral | Neutral | Common States and general information |

Use the B (balanced) proposal at rest. For each function, combine text and icons with the background of the same line and theme. Use the first five pairs in messages and the last in the destructive button. Keep separate tokens for error and destructive action.

| Base Token | Clear Text | Clear background | Dark Text | Dark background |
|---|---|---|---|---|
| status-success | #166534 | #F0FDF4 | #86EFAC | #102D20 |
| status-error | #B91C1C | #FEF2F2 | #FCA5A5 | #381A1A |
| status-warning | #92400E | #FFFBEB | #FCD34D | #33250E |
| status-info | #1D4ED8 | #EFF6FF | #93C5FD | #152946 |
| status-neutral | #404040 | #F5F5F5 | #E5E5E5 | #262626 |
| status-destructive | #FFFFFF | #B91C1C | #240808 | #F87171 |

Use the background base and add `-foreground` to text and icons. If you need another state or background, check local decisions and ask for missing values. Do not deduce interaction tones from rest.

Report the meaning also by text or other accessible signal. Check the WCAG 2.2 AA contrast in each state and follow the [informed exception](accessibility.md) procedure. Do not use these colors to decorate or differentiate categories arbitrarily. Avoid saturated backgrounds on large surfaces. Do not use gradients, glow or colored shadows.

### Destructive button

Book the solid red background for effective destructive actions. Use the rest pair above and change only the background during interaction, unless explicitly requested otherwise.

| Background Token | Light | Dark |
|---|---|---|
| status-destructive-hover | #991B1B | #FCA5A5 |
| status-destructive-active | #7F1D1D | #EF4444 |

Keep text and icons visible in the approved foreground color. Preserve focus, no shadow or scale. Follow [durations and curves](motion.md) and [rules of interaction](controls.md). Activate hover only with support and give priority to immediate pressing, including by touch. Preserve [three levels of confirmation](confirmations.md).

## Accent color and primary action

Confirm the highlight separately from the palette. Without highlight, keep monochrome primary actions. Reserve color for semantic states. For Neutral base, apply these tokens to the primary button.

| Token | Light | Dark |
|---|---|---|
| primary | neutral-900 | neutral-50 |
| primary-foreground | neutral-50 | neutral-900 |
| primary-hover | neutral-800 | neutral-200 |

In the hover, preserve the color of the text. If the user has chosen another palette, preserve the monochrome intention and use the approved pairs of it. If they lack equivalents, ask only for the required values. Don't matter Neutral against the project's choice.

Emphasis is on using the color or [visual reference](visual-references.md) provided to set local tokens by theme and state. Do not automatically apply to links, focus, selections or other functions outside the requested scope. Check contrast and follow [informed exception](accessibility.md) if there is a barrier. Do not change the pattern of other projects.
