# Chart types and limits

Use the [chart library selection order](preferences.md) — explicit choice, established project library, then Chart.js. Follow these rules unless the user requests an [explicit exception](restrictions.md) in the requested scope. In customization, confirm the choices still open. Preserve the [accessibility](accessibility.md) requirements.

## Choose by the question that the data answers

Use a chart only when it helps people understand the data. Avoid redundant charts. If the purpose is unclear, ask “What should people learn from this chart?” Use the most specific matching row. For example, ranking takes priority over a general category comparison. Choose the representation independently of the library.

For parts of a single total, check the category count. If unknown, ask “How many categories make up the total?” If there are no categories, show the empty state. For one through five categories, use a doughnut chart when the values meet the requirements below. For six or more, use bars. Count series separately. If there are more than five series, offer a series selector or split views.

| Purpose | Default representation |
|---|---|
| Change over time | Lines |
| Comparison between categories | Bars |
| Ranking | Horizontal bars sorted by value |
| Comparison between periods | Grouped bars |
| Percentage composition | 100% stacked bars |
| Composition of a single total with up to five categories | Doughnut |
| Frequency distribution | Histogram |
| Correlation between variables | Scatter plot |
| Cumulative totals over time | Area |
| Trend within an indicator | Sparkline |
| Progress of a goal | Progress bar |
| Single value | Numeric indicator |
| Looking up exact values | Table |

If the goal is to compare percentages, use 100% stacked bars even with few categories. Use a doughnut chart to show the parts of a single whole. Above five categories, prefer bars. Use an area chart only when the fill communicates a cumulative quantity.

## Classification

| Level | Types |
|---|---|
| Recommended | Lines, horizontal bars, vertical or grouped |
| Allowed | Stacked bars and scatter plots |
| Conditional | Area and Doughnut according to the purpose and limits above |
| Discouraged | Pie charts. Prefer the default representation in the purpose table. |
| Restricted | Radar, Polar Area and dual axes. |
| Prohibited by default | Speedometer gauge, three-dimensional charts, in perspective or merely decorative |

## Adaptive colors

Unless explicitly requested otherwise, adopt the adaptive monochrome pattern. Apply additional colors only to distinguish data or communicate meaning. Preserve the choices recorded by project and theme.

| Situation | Treatment |
|---|---|
| A series | Neutral |
| Two series | Different shades of Neutral |
| Three series | Different shades of Neutral with additional differentiation by trace, marker or pattern |
| Four or five series | Editorial, in the order below |
| Positive and negative with semantic meaning | Green and red with text or symbols. Do not deduct success or error by the numeric sign only. |
| Alerts and risks | Semantic colors approved for the function |
| Highlight defined in the project | Apply the highlight to the main series |
| Secondary support series | Neutral |
| Comparative history | Neutral with dashed line |

1. First identify the meaning of the data. Preserve semantic and historical roles. Between equivalent series use the scale by quantity. The support series is a secondary reference, not any series after the first.
2. Count the series planned before applying filters. Keep an identity and theme mapping to hide, reorder or compare series on another screen do not change your colors. Preserve this mapping in the local setting. If you miss a palette or tone required, ask before choosing. Never draw colors or copy the library's automatic palette.
3. Set values suitable for light and dark. Preserve the identity of the series between themes. Do not use rainbows, decorative gradients, neon, glow or shadows in the data by default.
4. Identify series also by labels, markers, patterns or strokes. Require at least 3:1 for key charts against adjacent colors according to WCAG. If necessary, separate areas with contrasting contours. Check text and focus separately.

### Editorial Palette

Use these pairs by default for equivalent categorical series, unless explicitly selected otherwise. At the first assignment follow the order of series in the project. For four series use the first four positions. When adding the fifth, keep the existing positions. When changing the theme, save the position of each series.

| Position | Light theme | Dark theme |
|---|---|---|
| 1 | #2446AE | #91B4FF |
| 2 | #A53C18 | #FF9772 |
| 3 | #007355 | #63D6AA |
| 4 | #833B98 | #DAA0F3 |
| 5 | #846400 | #EDD061 |

Positions represent categories, without meaning of success, error or alert. Preserve specific treatment of semantic, historical and prominent data. Do not apply the palette to other interface components.

## Line charts

Unless explicitly requested otherwise, use monotonic cubic interpolation for continuous series in chronological order. Preserve the extremes in the points observed. For discrete data or requiring strictly linear representation, connect points by straight segments. If the established library does not offer the approved curve, explain the limitation before adopting another curve.

| Property | Default |
|---|---|
| Chart.js Curve | cubicInterpolationMode equals monotone |
| Straight segments on Chart.js | cubicInterpolationMode equals default and tension equals 0 |
| Main and secondary thickness | 2px |
| Comparative history | Line dashed in Neutral |
| Area fill | None. Use the area rule only for the approved purpose. |
| Single Series | No permanent markers |
| Multiple series | Markers when needed to differentiate series, without overlapping in dense charts |
| Marker radius | 3px at rest and 5px during interaction |
| Shadows, glow, neon, gradients and excessively thick lines | Forbidden by default |
| Initial Drawing Animation | None |

1. Preserve the chronological order. Represent each missing observation known as null and set spanGaps as false. If the expected period is absent from the input, include the gap in the corresponding position when periodicity is known. Do not invent intervals for irregular series.
2. Also differentiate series by strokes, labels or markers. Avoid a gap making an isolated observation inaccessible. Display the real values in the table and keyboard access and tap, even when the markers are hidden. The visual radius does not determine the size of the interactive target.
3. In the modular distribution, scripts/chart-line.mjs exemplifies Chart.js line options. Apply the opening options to the chart creation. Preserve the project's motion rules in the updates. Use the color tokens set out above.

## Bar charts

Unless [explicit instruction](restrictions.md) is otherwise applied to vertical and horizontal bars. The base at zero remains straight. Do not twist the scale to emphasize differences.

| Exposed end | Rounding |
|---|---|
| Positive vertical | 4px at the top |
| Negative vertical | 4px at the bottom |
| Positive horizontal | 4px on the right |
| Negative horizontal | 4px left |
| Stacked | 4px only at the outer end of each direction. Straight internal junctions. |

| Property | Default |
|---|---|
| Fill | Solid, 100% opacity, no edge |
| categoryPercentage | 0.8 |
| barPercentage | 0.8 |
| Hover | Discreet change of hue, preserving contrast |
| Shadow, gradients and entrance animations animation | None |

| Viewport width | Maximum thickness per bar | Maximum per clustered bar | Recommended vertical categories |
|---|---|---|---|
| Mobile | 32px | 20px | Up to 6 |
| Tablet from 768px | 40px | 28px | Up to 10 |
| Desktop from 1024px | 48px | 36px | Up to 12 |

| Classification | Resources |
|---|---|
| Recommended | Monochrome bars |
| Allowed | Grouped or stacked bars |
| Conditional | Highlight of relevant category and values on the bars when legible, without overlap |
| Prohibited by default | Random colors per bar, capsules, 3D, gradients, decorative transparencies, shadows, glow and sequential cascade animations |

1. Prioritize horizontal bars for rankings, extensive labels or quantities above recommended. Do not delete categories to fit. Avoid turning labels. Sort rankings from the largest to the smallest and periods in the natural chronological order.
2. Apply the adaptive colors, including Editorial for four or five equivalent series. Do not confuse categories with series. Ensure accessible distinction between segments and access to the values by keyboard and touch, according to WCAG 2.2 AA.
3. In Chart.js, use Numeric borderRadius 4 and borderSkipped equals start. Use maxBarThickness without forcing fixed thickness. Recalculate the limits by resizing. The modular scripts/chart-bar.mjs example receives the screen width in CSS pixels, the number of categories and the grouping, stacking, ranking and long labels options.

## Doughnut charts

Use a single ring for non-negative parts of the same total. Follow these patterns unless explicitly requested otherwise. Do not convert negative values to absolutes or absences to zero. If there are negatives or incompatible parts, show the table values and clarify the composition. If missing data, enter the absence. For total zero, use [empty state](empty-states.md) without drawing the ring. For more than five categories, prefer bars.

| Property | Default |
|---|---|
| Central opening | 70% of the external radius (70% cutout) |
| Separator | 2px on surface color, no additional spacing |
| Segments | Solid, 100% opacity, corner radius of 0px |
| Interaction | Discreet change of hue on hover, no offset |
| Shadow, gradient and animated initial rotation | None |
| Starting position and direction | 12 o’clock, clockwise |

| Optional Center | Default when total is useful |
|---|---|
| Total value | Plus Jakarta Sans, weight 600, text-heading |
| Total description | Plus Jakarta Sans, weight 400, text-secondary |
| Composition | Centered, vertical range of 4px, no decorative icon |

| Device | Maximum diameter | Value | Description | Label | Maximum categories |
|---|---|---|---|---|---|
| Mobile | 220px | 20px | 12px | Lower | 5 |
| Tablet | 260px | 24px | 14px | Right side fits, if not lower | 5 |
| Desktop | 300px | 28px | 14px | Right Side | 5 |

| Categories of a single set | Colors |
|---|---|
| Up to three | Neutral |
| Four or five | Editorial |

| Classification | Resources |
|---|---|
| Recommended | Central total when relevant, legend with values and percentages, discrete separation |
| Prohibited by default | Concentric rings, capsule ends, offset segments, automatic rotation, 3D, gradients, glow, decorative icons in the center and animated counters |

1. Sort from the largest to the smallest, preserving the natural order when there is. Link the colors to the categories before sorting. In this view, contain categories, not data sets of Chart.js.
2. Present name, value and percentage of each category in the legend, in the order of segments. Avoid text on the slices. Also offer patterns or direct identification and table accessible with abstract. Check the contrast of essential segments with the separator on each theme.
3. Limit the ring to the available space without deforming. If the center does not contain the content during zoom or translation, expose the total outside the chart. Keep the available data for keyboard and tap.

## Integration and revision of Chart.js

1. State what is measured, the unit and the applicable period. Identify the axes and preserve comparable scales. Format dates, numbers, currencies and percentages using the project locale and time zone with Intl.DateTimeFormat and Intl.NumberFormat. Calculate with the original values before rounding to display.
2. Associate an accessible name with the canvas and a concise description of the actual result. Available the HTML data table next to the chart. Sync summary, caption, and table when filtering or updating. Do not expose each point as a Tab stop in extended series.
3. Display by focus and tap the data displayed on hover. Use HTML controls accessible for caption actions. If there are serial filters, please inform the selection and preserve the color of each identity. If there is zooming, provide buttons to zoom, reduce and restore. For drag selection, offer interval controls. Detailed, allow keyboard activation and return to the previous context.
4. In the dispersion, differentiate groups by shape and label, with the two values in the table. For large volumes, evaluate aggregation or reduction of the points displayed. Identify the transformation, preserve access to the original data and do not hide gaps or relevant extremes.
5. Respect reduced motion, [motion](motion.md) policy, and loading, error and absence states. Announce relevant changes without interrupting reading. Do not announce each pointer movement.
6. Disable automatic color assignment when it conflicts with approved mapping. In the theme change, update colors and separators. Check readability on the phone, zoom and both themes. Do not add optional interactions if the task does not require them.

## Verification

1. Avoid more than five simultaneous series by default. When necessary, allow you to select series or split the view without discarding data. Count categories and series separately.
2. Preserve the chronological order in the time series. In bars, start the quantitative axis at zero for positive values. If there are negatives, keep the source of the bars at zero and extend the scale to include the actual values.
3. Never invent data, trends or percentages. If missing, indicate the absence. Do not convert absence to zero.
4. Prioritize reading on your phone. Provide textual summary and table accessible with values. Check keyboard navigation, contrast and series identification without only depending on color. Respect WCAG 2.2 AA.
