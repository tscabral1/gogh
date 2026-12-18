# Borders and dividers

Apply these rules to all widths and profiles, unless explicitly instructed otherwise. Limit each exception to the requested scope. If the choice creates barriers, follow [informed exception](accessibility.md).

## Colors in Neutral palette

| Token | Light | Dark | Function |
|---|---|---|---|
| border-subtle | neutral-100 | neutral-800 | Subtle edge |
| border-default | neutral-200 | neutral-700 | Default border |
| border-emphasis | neutral-300 | neutral-600 | Highlight border |
| border-divider | neutral-200 | neutral-700 | Partition |
| border-field | neutral-500 | neutral-400 | Form field |
| border-field-hover | neutral-600 | neutral-300 | Field hover |
| color-focus | neutral-900 | neutral-50 | Focus |
| border-disabled | neutral-200 | neutral-700 | Disabled |

When the edge is needed to identify a control, check out at least 3:1 contrast with the relevant adjacent colors. Do not use a low contrast decorative border in this function. Check the focus also between the states without and with focus. Re-evaluate each custom context. If you lack an approved setting, propose the nearest accessible tone and wait for the decision.

## Use

Use solid 1px line for common and partition edges. Reserve 2px for the bottom indicator of the active tab, focus outline and functional separation of [overlapping avatars and presence indicators](avatars.md) or [superimposed counters](badges.md). Keep 2px outline away as [focus pattern](controls.md). Never change thickness during hover or focus.

| Component | Rule |
|---|---|
| Primary and ghost buttons | No border |
| Secondary button | 1px |
| Badge | 1px only in the outline variant. In the overlay counter, use the 2px separator in the background color. Inline counters run out of edge |
| Input, select and texttarea | 1px with field token |
| Card | 1px when necessary |
| Modal and dropdown | 1px |
| Header | Lower edge only when required |
| Sidebar | Only on the side facing the content |
| Table | Horizontal 1px partitions. Reserve vertical partitions for groups requiring separation and external edge for [the contained variant](tables.md). |
| Page sections | No borders by default |

Prioritize spacing and typographical hierarchy to separate content. Do not compensate for line composition problems. Avoid indiscriminately combining edges and shadows, nesting contours, or separating all items from a list when space is enough.

## Classification

- **Allowed** — solid edge and discrete horizontal partition.
- **Conditional** — dashed edge to identify functional upload area.
- **Prohibited by default** — decorative edges dashed or dotted, double edge, gradient or glow on the edge, prominent colored side strip, decorative thick edges and edges on all elements.
