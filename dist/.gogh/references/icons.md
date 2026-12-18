# Iconography

Lucide is Gogh’s default icon library. Use a different library only when the user explicitly requests it. Reuse the saved answer in the project and apply exceptions only in the approved scope. Respect [explicit exceptions](restrictions.md) and [accessibility](accessibility.md).

## Choice by function

1. Respect the user-defined symbol or component rules. Reuse the same symbol for the same function throughout the project, including between themes and devices.
2. For a new function, choose a conventional symbol from the approved library that communicates the action in context. Dispense mandatory dictionary and individual approval. Do not vary the design by aesthetics.
3. If the symbol is ambiguous, use a visible label. If the action itself is indefinite, clarify the intention with the user. Do not invent symbols or enter another library without permission.

## Default Sizes

For Clock and Minus in the presence indicators, use [presence scale](avatars.md).

For the photo replacement User icon, use [specific scale of avatars](avatars.md).

Use the same width and height on all screens. The measurements below are from SVG. Preserve [minimum target sizes](controls.md).

| Use | Size |
|---|---|
| Metadata and auxiliary indicators | 14px |
| Inline text, breadcrumbs and tables | 16px |
| Buttons with text and form fields | 16px |
| Menus and dropdowns | 16px |
| Sidebar and main navigation | 20px |
| Buttons with icons only | 20px |
| Mobile bottom navigation | 24px |
| Empty States | 32px |
| Exceptional functional highlights | 40px |

Use the icon-specific function. Checking a checkbox and X removing a multiselect chip measure 14px. In the file receiving area, Upload measures 24px. In a table, use 16px next to the text and 20px on a button with only icon.

## Stroke and appearance

- In Lucide, keep `stroke-width="2"` in the 24 × 24 grid and let the dash scale proportionally with SVG. Do not fix the thickness in pixels on the screen. Keep the same thickness between equivalent icons.
- Use `currentColor` to inherit the contextual color of interface icons. Avoid filling without functional justification.
- Do not arbitrarily alter the original drawings. Do not apply decorative animations.
- Use only SVG vector icons. Do not use icon fonts, emojis as interface icons, 3D icons or gradients.
- Do not mix libraries without authorization. Do not draw an arbitrary icon when there is an equivalent in the library. If there is a required symbol missing, ask before entering another source.
- Avoid unnecessary decorative icons and decorative colored boxes behind icons.
- Use monochromatic icons. For brands and services, use official symbols and respect your own identity, including multicolored.
- Provide an accessible action name when the control displays only one icon. Hide redundant SVGs from screen readers. Preserve the control interaction area regardless of visual size.
