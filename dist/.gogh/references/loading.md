# Loading

Apply these rules to all profiles and widths, unless explicitly instructed otherwise by the user. Record only the requested exception, respecting the scope and without requesting duplicate approval.

## Indicator by operation

| Situation | Default |
|---|---|
| Initial load | Static skeleton matching the expected layout |
| Table | Row skeleton |
| Cards | Skeleton with the actual card structure |
| Images | Neutral placeholder with reserved dimensions |
| Form submission | Spinner on the submit button |
| Authentication | Spinner on the authentication button |
| File Upload | Real progress bar |
| Download with known progress | Real progress bar |
| Processing without known progress | Spinner |
| Update of existing data | Preserve the content and enter the update |
| Page | Indicator located in the updated region |
| Operation in the background | Discreet status indicator |

Prioritize the context of the operation. When updating a table already filled, keep the data visible. Only display percentage when there is actual measurement. If the total is unknown, use an indeterminate progress indicator.

## Classification

- **Allowed** — static skeleton, simple circular spinner and determinate progress bar.
- **Conditional** — subtle opacity pulse in the skeleton only when there is real waiting, approved animation parameters and absence of preference for reduced motion. Otherwise, keep it static.
- **Forbidden by default** — shimmer, skeleton gradient, multicolored spinner, waiting decorative animation, animated logo while waiting, fictional percentage and artificial loading screen.

## Behavior

1. Start operation immediately. Reserve space for the final content immediately. Mark only the affected region with aria-busy="true". Stop repeated submissions from the first activation, including by keyboard. Preserve the rest of the usable interface.
2. If the operation remains pending after 200ms, show the indicator. Cancel the timer if finished before. Do not change the width of the button, the action's accessible name or component dimensions when displaying the indicator.
3. Announce status in an accessible status region outside the busy region. Keep decorative placeholders outside the accessibility tree. Respect [motion preferences](motion.md) and preserve information without animation.
4. When you complete, fail or cancel, immediately remove the indicator, clear the timer, restore aria-busy, and allow new submissions. Never impose a minimum display time. In case of error, show and announce the failure and allow recovery.
