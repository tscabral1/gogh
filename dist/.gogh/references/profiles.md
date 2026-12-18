# Specialized profiles

## Density by area

Use the density of the profile chosen by the user for the area. Use Balanced when no specialized profile applies. Do not assign profiles by inference. Respect explicit customizations. If two profiles from the same area differ, ask what density to apply.

| Profile | Density |
|---|---|
| Global default | Balanced |
| Landing page | Spacious |
| Institutional | Spacious |
| SaaS | Balanced |
| Dashboard | Compact |
| Administrative | Compact |
| E-commerce | Balanced |
| Portfolio | Spacious |
| Documentation | Balanced |

## Mobile-first density

Start with mobile layouts. Use tablet layouts from 768px and desktop from 1024px. Consider the width of the viewport in CSS pixels. Each cell indicates mobile, tablet, and desktop in reference px. Use rem tokens from the [spacing scale](preferences.md). Do not mix columns without authorization.

| Function | Identifier | Compact | Balanced | Spacious |
|---|---|---|---|---|
| Icon and text | icon-text | 4/4/4 | 8/8/8 | 12/12/12 |
| Label and field | label-field | 4/4/4 | 8/8/8 | 12/12/12 |
| Form fields | fields | 12/12/12 | 16/16/16 | 24/24/24 |
| Side-by-side related buttons | buttons | 8/8/8 | 8/8/8 | 8/8/8 |
| Title and common description | title-description | 4/4/4 | 8/8/8 | 12/12/12 |
| Internal card padding | card-padding | 12/12/12 | 16/20/24 | 20/24/32 |
| Gap between cards | cards | 12/12/12 | 16/20/24 | 20/24/32 |
| Information groups | groups | 16/16/16 | 24/28/32 | 32/40/48 |
| Content sections | sections | 24/28/32 | 40/48/64 | 56/80/96 |
| Inline margins | inline-margin | 16/16/16 | 16/24/32 | 20/32/48 |

Use these values only for components the task requires. Preserve [minimum target sizes](controls.md) regardless of density.

To register a profile, enter the name, context of use and only decisions that differ from [global base](preferences.md). Specify the property, value and where it applies. Omit inherited properties. Register explicitly when a resource should be deactivated.
