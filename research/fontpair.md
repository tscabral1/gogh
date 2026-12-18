# Fontpair — measurements of 12/14/2026

[Home](https://fontpair.co/) and [CSS consulted](https://fontpair.co/assets/index-Cp7uZTd5.css). Type scale approved exclusively with Plus Jakarta Sans. Layout measures continue only as reference.

## Declared scale

Titles and interface use Plus Jakarta Sans with alternatives system-ui, -apple-system and sans-serif. Eyebrow, meta and micro styles use the monospace font variable, Geist Mono. The table groups fluid sizes by minimum, preferred value and maximum in CSS. The pixel column assumes 1 rem equal to 16 px.

| Style | CSS Size | Track in px | Weight | Between | Letters in Zug |
|---|---|---|---|---|---|
| Display | clamp(2.75rem, 6vw, 4.5rem) | 44–72 | 700 | 1.02 | -0.04 |
| H1 | clamp(2.25rem, 4.5vw, 3.5rem) | 36–56 | 700 | 1.08 | -0.04 |
| H2 | clamp(1.875rem, 3.5vw, 3rem) | 30–48 | 700 | 1.12 | -0.04 |
| H3 | clamp(1.375rem, 2vw, 1.75rem) | 22–28 | 700 | 1.20 | -0.03 |
| H4 | clamp(1.125rem, 1.4vw, 1.25rem) | 18–20 | 700 | 1.25 | -0.02 |
| H5 | 1rem | 16 | 700 | 1.30 | -0.015 |
| Large Lead | clamp(1.375rem, 2.2vw, 1.875rem) | 22–30 | 400 | 1.40 | -0.015 |
| Lead | clamp(1.125rem, 1.6vw, 1.5rem) | 18–24 | 400 | 1.45 | -0.01 |
| Big body | 1.125rem | 18 | 400 | 1.60 | normal |
| Body | 1rem | 16 | 400 | 1.60 | normal |
| Small body | 0.875rem | 14 | 400 | 1.50 | normal |
| Label | 0.875rem | 14 | 500 | 1.20 | normal |
| Eyebrow in high box | 0.75rem | 12 | 500 | 1.20 | 0.18 |
| Meta | 0.75rem | 12 | 400 | 1.35 | 0.01 |
| Micro | 0.6875rem | 11 | 500 | 1.30 | 0.04 |

## Page Check

Chrome with windows of 390, 768 and 1440 px wide and 960 px high. The main title is an HTML H1 with Display class. The effectively rendered font was Plus Jakarta Sans Bold in three widths. The other values are computed styles of the components or rules declared in the style sheet.

| Element | 390 px | 768 px | 1440 px | Weight |
|---|---|---|---|---|
| Main title | 44 | 46,08 | 72 | 700 |
| Main description | 22 | 22 | 30 | 400 |
| Open button | 18 | 18 | 18 | 500 |
| Section Title | 30 | 30 | 48 | 700 |
| Title of third level | 22 | 22 | 28 | 700 |
| Search field | 16 | 16 | 16 | 400 |
| Runned text | 16 | 16 | 16 | 400 |
| Font pair caption | 12 | 12 | 12 | 600 |

At the opening, the vertical intervals measured were 28 px from the title to the description and 48 px from the description to the group of buttons. The group uses gap of 12 px. Each main button has 48 px of height and 40 px of lateral filling. The section has 24 px of lateral filling. These values belong to this composition.

To repeat the measurement, run `node research/fontpair.cjs` with Playwright and Chrome available. The script looks up the live page. Results can change.
