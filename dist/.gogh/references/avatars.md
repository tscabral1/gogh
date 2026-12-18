# Avatars and profile photos

Use these patterns unless you choose to do so explicitly. Register exceptions in the approved scope. Visual measures follow [mobile-first breakpoints](profiles.md).

| Use | Identifier | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| Dense tables | dense | 24px | 24px | 24px |
| Comments | comment | 32px | 32px | 32px |
| Header and navigation | nav | 32px | 36px | 36px |
| User Lists | list | 40px | 40px | 40px |
| Profile Cards | card | 48px | 48px | 48px |
| Profile Page | profile | 80px | 96px | 96px |
| Photo Editing | edit | 96px | 120px | 120px |

| Property | Default |
|---|---|
| Personal avatar | Circular |
| Organization logo | Square with radius-md |
| Image adjustment | object-fit: cover |
| Background without photo | surface-secondary |
| Initials color | text-body |
| Initials font | Plus Jakarta Sans |
| Weight of initials | 500 |
| Border | None |
| Shadow | None |

## Replacement of the personal photo

Use the first available feature. Keep the dimensions when loading the image and changing representation.

1. Photo provided by the user that can be displayed.
2. In the absence or failure of the photo, initials of the first and last name.
3. For a unique name, only the first letter.
4. No ID available, use the Lucide User icon or the equivalent in the authorized library.

## Content dimensions

See the effective external size line at each width change. This table prevails over generic text sizes and icons within the avatar.

| Avatar | Initials | Icon User |
|---|---|---|
| 24px | 10px | 14px |
| 32px | 12px | 16px |
| 36px | 14px | 18px |
| 40px | 14px | 20px |
| 48px | 16px | 24px |
| 80px | 28px | 40px |
| 96px | 32px | 48px |
| 120px | 40px | 60px |

- Ignore surplus spaces. Use at most two capital initials, one by chosen name. Respect locality, accents and international characters. Do not separate a letter from your matching signals.
- Center the content horizontally and vertically. Use font weight 500, line height 1, and normal letter spacing. Do not apply contours or shadows to the initials.
- Use text-secondary on the User icon and preserve the original Lucide stroke proportions. Do not vary the style randomly between users. Preserve the external size during all loading and replacement.

## Groups of avatars

Use discrete overlap for information groups. If avatars are individually actionable, separate controls. Follow the explicit user choices in the approved scope.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Maximum visible avatars | 3 | 4 | 5 |
| Default size | 32px | 32px | 32px |
| Informational overlay | 8px | 8px | 8px |
| Separation edge on overlap | 2px | 2px | 2px |
| Counter text | 12px | 12px | 12px |

| Overlay | Default |
|---|---|
| Format | +N |
| Background | surface-secondary |
| Text | text-body |
| Weight | 500 |
| Form | Circular |
| Size | Like the avatars |

1. Preserve the order defined by the project. Show up to maximum number of people and add the counter only when there is surplus. N corresponds to the actual total minus the number of people displayed. Do not invent people, quantities or social proof. If the total is unknown, do not estimate the surplus.
2. Use the 2px border on the surface color immediately around, only on the overlapping elements. Preserves the external diameter. An isolated avatar or a non-overlay group keeps the rule without edge.
3. Do not enlarge or move avatars on hover. Do not use shadows, glow or decorative rings. Keep your focus visible.
4. Do not override interactive targets, including that of the counter. Allow you to refer to the full list when applicable. If there is a single action for the informative group, use an external control with an accessible name. If the counter is an independent action, keep your target separate.

## Presence indicators

Only implement presence on request or functional requirement. Respect the privacy of each person and the permission of the viewer. Use only actual authorized data. If there is no data or permission, skip the indicator and status description. Never deduct offline due to lack of information.

| Status | Semantic family | Indicator |
|---|---|---|
| Online | Green | Circle filled |
| Away | Amber | Clock |
| Busy | Red | Horizontal dash |
| Offline | Neutral | Circle leaked |
| Unknown | None | Do not display |

| Avatar size | Indicator |
|---|---|
| 24px | 8px |
| 32px | 10px |
| 36px | 10px |
| 40px | 12px |
| 48px | 12px |
| 80px | 16px |
| 96px | 18px |
| 120px | 20px |

- Place at the bottom right corner of the avatar, with 2px separation border in the actual color of the surrounding surface. Do not cut the indicator with the circular mask of the photo.
- Differentiate states by shape and color. Provide accessible text description in the project language without duplicate information. If the state changes or is no longer available, update the presentation and description together.
- Do not use pulse, glow or shadows. Apply visual exceptions only by explicit choice, always respecting privacy permissions. Do not use pulse, glow or shadows.

## Behavior

- Do not generate fake photos of real users. Do not use external avatar services without authorization. Do not draw random colors of the name.
- Preserve the image and notch ratio when needed. Do not apply automatic beautifying filters. Allow [change and remove photo](upload.md) when applicable.
- Do not use gradients, glow or decorative rings. Just show presence with real functionality. Preserve focus indicator.
- Ensure an accessible name that identifies the person or action. If the adjacent name already identifies the person, use empty alt in the redundant image and hide initials or redundant icon of assistive technologies. Do not hide the actionable control name.
- When clickable, keep the visual size and enlarge the [interactive area](controls.md) to at least 48px with touch or 44px with precise pointer.
