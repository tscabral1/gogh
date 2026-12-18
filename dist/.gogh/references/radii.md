# Corners and rounding

Use square corners for the table grid and rows. In [the contained variant](tables.md), only the external frame with radius-lg (8px) is rounded.

Use the same scale on all themes, devices and profiles. Apply an [explicit exception](restrictions.md) only to the user-specified element or scope.

## Scale

| Token | Value |
|---|---|
| radius-none | 0px |
| radius-xs | 2px |
| radius-sm | 4px |
| radius-md | 6px |
| radius-lg | 8px |
| radius-xl | 12px |
| radius-full | 50% |

## Application by component

| Component | Identifier | Token |
|---|---|---|
| Button | button | radius-md |
| Toolbar Control | toolbar-control | radius-sm |
| Input | input | radius-md |
| Select | select | radius-md |
| Textarea | textarea | radius-md |
| Checkbox | checkbox | radius-sm |
| Radio | radio | radius-full |
| Switch | switch | radius-full |
| Card | card | radius-lg |
| Modal | modal | radius-xl |
| Bottom sheet | sheet | radius-xl |
| Drawer | drawer | radius-none |
| Dropdown | dropdown | radius-lg |
| Popover | popover | radius-lg |
| Tooltip | tooltip | radius-sm |
| Toast | toast | radius-lg |
| Badge | badge | radius-sm |
| Tag | tag | radius-sm |
| Avatar | avatar | radius-full |
| Content Image | image | radius-lg |
| Table | table | radius-none |
| Sidebar | sidebar | radius-none |
| Header | header | radius-none |
| Menu item | menu-item | radius-sm |
| Progress bar | progress | radius-xs |
| Skeleton | skeleton | Same radius of the represented element |

## Geometric rules

- Round only the top two corners of the bottom sheet. On images that occupy the entire width of the viewport, apply radius-none.
- Keep personal avatars and square radios before applying 50%, forming circles. For organization logos, use the [square format with radius-md](avatars.md). On the horizontal track of the switch, use half the external height of the rail itself in both directions to get semicircular ends. In CSS, 50% straight in a rectangle would produce an ellipse.
- Skeleton reproduces the final radius and corners of the replaced element, including in exceptions. Do not automatically inherit the container radius.
- Avoid unnecessary round layers. For surfaces fitted with concentric corners, remove the external radius from the distance between the contours, including border and fill. Use zero if space consumes the radius. If the result does not belong to the scale, ask which token to use. Do not change independent components just by being inside a card.
- Do not invent values off the scale, do not round structures without need and do not copy standard corner radii of libraries. Preserve the corners on hover, focus and pressed states.

## Classification

- **Allowed** — straight corners, discrete rounding, circular avatars and radios, fully rounded switches.
- **Forbidden by default** — pill-shaped buttons, badges, tags, and inputs, overly rounded cards, rounded whole sections, decorative asymmetry and corner radii above 12px without functional purpose. For [numerical badges](badges.md), use a pill shape only when the count requires it.
