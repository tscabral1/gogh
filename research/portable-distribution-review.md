# Portable edition review

The portable edition contains the opening workflow and 32 guides. Word counts use whitespace-separated text, including Markdown. Counts do not predict a particular model's token use.

The previous and revised copies have identical heading sequences, table rows, quoted interview questions, and fenced code. Only the portable document changed inside the distribution. The modular installer and files were compared byte for byte.

| Section | Previous words | Revised words | Decision |
|---|---:|---:|---|
| Gogh Portable | 1307 | 1289 | Clarified text-only setup, resumption, and use of excerpts. |
| Project configuration | 394 | 382 | Removed assumptions about a local skill folder. |
| Accessibility | 536 | 536 | Kept unchanged. |
| Existing interfaces | 383 | 383 | Kept unchanged. |
| Design Preferences | 1877 | 1877 | Kept unchanged. |
| Specialized profiles | 342 | 342 | Kept unchanged. |
| Controls and interaction | 5979 | 5805 | Removed repeated overrides and clarified selection, layout, and label rules. |
| Design restrictions | 601 | 601 | Kept unchanged. |
| Visual references | 195 | 195 | Kept unchanged. |
| Design interview | 599 | 599 | Kept unchanged. |
| Project tokens | 134 | 118 | Kept the flat JSON format and scoped names without requiring local paths. |
| Interface review | 2699 | 1680 | Condensed repeated checks while preserving each topic, numeric boundary, and reporting rule. |
| Motion | 322 | 289 | Shortened repeated scope and exception wording. Retained the component rules. |
| Loading | 393 | 376 | Shortened repeated scope and exception wording. Retained the component rules. |
| Empty States | 391 | 371 | Shortened repeated scope and exception wording. Retained the component rules. |
| Errors and validation | 1267 | 1254 | Shortened repeated scope and exception wording. Retained the component rules. |
| Confirmations and notifications | 428 | 398 | Shortened repeated scope and exception wording. Retained the component rules. |
| Confirmation of destructive actions | 312 | 292 | Shortened repeated scope and exception wording. Retained the component rules. |
| Overlays | 2645 | 2590 | Shortened repeated scope and exception wording. Retained the component rules. |
| Main and secondary navigation | 921 | 899 | Shortened repeated scope and exception wording. Retained the component rules. |
| Themes and visitor preferences | 1395 | 1395 | Kept unchanged. |
| Borders and dividers | 443 | 431 | Shortened repeated scope and exception wording. Retained the component rules. |
| Corners and rounding | 542 | 542 | Kept unchanged. |
| Shadows and elevation | 428 | 403 | Shortened repeated scope and exception wording. Retained the component rules. |
| Iconography | 469 | 469 | Kept unchanged. |
| Date, time and duration fields | 1322 | 1288 | Shortened repeated scope and exception wording. Retained the component rules. |
| File uploads | 443 | 434 | Shortened repeated scope and exception wording. Retained the component rules. |
| Avatars and profile photos | 1090 | 1080 | Shortened repeated scope and exception wording. Retained the component rules. |
| Badges, tags and status indicators | 684 | 669 | Shortened repeated scope and exception wording. Retained the component rules. |
| Chart types and limits | 2317 | 2274 | Replaced script mentions with direct configuration guidance. |
| Data tables | 3870 | 3843 | Removed the sorting script reference and clarified original order and selection. |
| Tailwind CSS | 750 | 713 | Made theme mappings independent of modular stylesheets. |
| Data exports | 494 | 494 | Kept unchanged. |

## Checks

The text-only walkthrough covered default setup, Tailwind v4 without an installation, six categories in a parts-of-total chart, and resuming an accent decision without files. The resume wording now distinguishes an unknown history from incomplete information about a known setup. No external model benchmark was run.

For limited context, keep the opening workflow, the current project record, and the applicable section. Retain the accessibility and exception rules when applying changes. Request missing information before deciding.

## Maintenance

Build the distribution with scripts/build.mjs. The portable edits are exact paragraph substitutions in scripts/portable-edits.json. The build stops when a source paragraph no longer matches. When the modular review checklist changes, also review scripts/portable-review.md. Run the distribution and language tests before packaging.
