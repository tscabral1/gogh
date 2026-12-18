# Shadows and elevation

Use the patterns below at all widths and profiles. An explicit user request replaces only the rule specified in the requested scope. Record the [exception](restrictions.md) without requesting redundant authorization. [informed exception of accessibility](accessibility.md) has priority when there is a barrier.

## Scale by theme

| Token | Light | Dark |
|---|---|---|
| shadow-none | none | none |
| shadow-xs | 0 1px 2px rgb(0 0 0 / 4%) | 0 1px 2px rgb(0 0 0 / 12%) |
| shadow-sm | 0 2px 4px rgb(0 0 0 / 6%) | 0 2px 4px rgb(0 0 0 / 16%) |
| shadow-md | 0 4px 12px rgb(0 0 0 / 8%) | 0 4px 12px rgb(0 0 0 / 20%) |
| shadow-lg | 0 8px 24px rgb(0 0 0 / 12%) | 0 8px 24px rgb(0 0 0 / 24%) |

## Application by component

| Component | Identifier | Token |
|---|---|---|
| Primary button | primary | shadow-none |
| Secondary button | secondary | shadow-none |
| Ghost button | ghost | shadow-none |
| Input | input | shadow-none |
| Select | select | shadow-none |
| Textarea | textarea | shadow-none |
| Card | card | shadow-none |
| Header | header | shadow-none |
| Sidebar | sidebar | shadow-none |
| Table | table | shadow-none |
| Badge | badge | shadow-none |
| Avatar | avatar | shadow-none |
| Tooltip | tooltip | shadow-sm |
| Dropdown | dropdown | shadow-md |
| Popover | popover | shadow-md |
| Toast | toast | shadow-md |
| Modal | modal | shadow-lg |
| Drawer | drawer | shadow-lg |
| Bottom sheet | sheet | shadow-lg |

## Classification

- **Allowed** — functional shadow to communicate real overlap.
- **Conditional** — discrete shadow during scrolling when a fixed element overlaps the content and needs separation. Do not assign a permanent shadow to the header. The availability of shadow-xs does not require its use.
- **Restricted** — shadows in cards, buttons or internals (insset). Require specific authorization.
- **Forbidden by default** — colorful shadows, glow, neon, text shadow, overly diffuse shadows, multiple decorative shadows, neumorphism, hover elevation and shadow animation.

Prioritize [borders](borders.md), spacing and contrast between surfaces. Use exclusively the approved scale. Do not compensate insufficient contrast with shadows or match strong shadow with highlighted edge. Do not change the hover, focus or press elevation. Do not use drop-shadow to bypass restrictions. Preserve the focus outline when removing library shadows.
