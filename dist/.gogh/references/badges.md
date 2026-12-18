# Badges, tags and status indicators

Apply the following patterns to all widths, unless the user explicitly chooses otherwise. Register the exception only in the requested scope.

## Choose for function

| Category | Purpose |
|---|---|
| Neutral Badge | Classification or identification |
| Semantic Badge | Status Communication |
| Numeric Badge | Counting of items or notifications |
| Tag | Content categorization |
| Chip | Selection, filter or removal |

## Dimensions

| Property | Small | Default | Large |
|---|---|---|---|
| Minimum height | 20px | 24px | 28px |
| Horizontal Padding | 6px | 8px | 12px |
| Text size | 11px | 12px | 14px |
| Weight | 500 | 500 | 500 |
| Optional icon | 12px | 14px | 16px |
| Rounding | 4px | 4px | 4px |

Use Plus Jakarta Sans. 6px (0.375rem) is unique to the horizontal padding of the small badge. Do not add this value to the general scale or extend it to tags or chips. Preserve [multiselect specific measures](controls.md).

## Variants

| Variant | Background | Text |
|---|---|---|
| Neutral | surface-secondary | text-body |
| Outline | Transparent | text-body |
| Success | status-success | status-success-foreground |
| Error | status-error | status-error-foreground |
| Warning | status-warning | status-warning-foreground |
| Information | status-info | status-info-foreground |

1. Use the neutral variant by default. Book [semantic colors](themes.md) for functional states. Express the state in text. Do not assign random colors to categories.
2. Apply 1px edge only on outline. Preserve 4px radius. Allow pill only on numerical counters when needed. Check the contrast on the real background.
3. Do not use shadows, gradients, glow, pulse, emojis or decorative all caps. Do not add colored points indiscriminately.
4. Do not add “New”, “Popular”, “Premium” or “Recommended” without real information or explicit request.
5. Keep informational badges without interaction. For selection or removal, use an accessible chip, keyboard and [minimal area of interaction](controls.md). A numeric badge inside a button only tells the count. The action belongs to the button.

## Numerical Badges and Notifications

Use these exceptions only for numeric counters. Preserve the rules of +N's own in groups of avatars and multiselect and character counters. An explicit user choice prevails in the approved scope.

| Quantity | Display |
|---|---|
| 0 | Hidden |
| 1 to 9 | Exact number in circle |
| 10 to 99 | Exact number in pill |
| 100 or more | 99+ in pill |
| Unknown | Hidden |
| Real news without count available | Discreet point only when functionally needed |

| Property | Value |
|---|---|
| Minimum height | 18px |
| Minimum width | 18px |
| Horizontal Padding | 4px |
| Text | 11px |
| Weight | 600 |
| Overlay separation edge | 2px |
| Dot without a count | 8px |

| Background | Appearance |
|---|---|
| Unread Notifications | Semantic red background and contrasting text |
| Unread messages | Semantic red background and contrasting text |
| Shopping cart | primary and primary-foreground |
| Tabs | Neutral |
| Menus | Neutral |
| Active filters | Neutral |
| Informational quantities | Neutral |

1. On icons, place at the top right corner with separation border on the color of the surrounding surface. In line, do not apply edge. Reserve space for the highest value when needed to keep the main component dimensions stable.
2. Use real data. Do not invent numbers to stimulate engagement. Zero remains hidden. Absence of data does not prove novelty. Do not apply red indiscriminately.
3. Include the actual amount in the accessible name or description of the action, including above 99. For one point, describe the novelty without inventing quantity. Avoid duplicate ads. Do not make the counter focus, clickable or actionable independently.
4. Do not use pulse, bounce, glow or shadows. Do not apply the dimensions or styles of the small badge to this counter.
