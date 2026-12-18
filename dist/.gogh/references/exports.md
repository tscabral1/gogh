# Data exports

Only add export controls when the task calls for them. Respect project permissions, established file formats, and explicitly approved exceptions. Ask “Who will use the export, and what do they need to do with it?” if the purpose is unclear. In custom mode, ask “Which formats, records, and columns should the export include?” Resolve outstanding choices individually.

## Choose the interface

| Situation | Default |
|---|---|
| One format with no extra settings | Download directly |
| Several formats | Dropdown Menu on larger screens and a bottom sheet on mobile |
| Column selection, date range, or advanced settings | Configuration dialog adapted to the available space |
| Large or slow export | Background processing with accessible status updates |

| Purpose | Format |
|---|---|
| Administrative spreadsheet | XLSX |
| Data exchange | UTF-8 CSV |
| Printable or readable report | PDF |
| Technical integration | JSON when needed |
| Existing text or XML workflow | TXT or XML only if required |
| Chart image | PNG or SVG when requested |

These are fallback choices for an existing export requirement. Do not enable every format by default. Confirm an unresolved format if the destination imposes specific requirements.

## Scope

1. Prefer explicitly selected records across all pages. Otherwise export the complete filtered set, or all authorized records when no filters are active. Export only the current page when explicitly requested. Preserve the active sort. State the scope and show a count when known.
2. Include authorized data columns hidden only by responsive layout. Exclude intentionally hidden columns by default. Always omit action menus, selection controls, and other interface-only cells. Recheck permissions on the server when applicable. Do not rely on column visibility for access control.
3. Preserve numbers, dates, and monetary types where supported. Treat untrusted text as text, including values that spreadsheet software might interpret as formulas. Use a tested writer appropriate to the destination and verify the file in the target application. CSV quoting alone does not prevent formula interpretation. If exact preservation and safe CSV interpretation conflict, use an agreed typed format.

## Controls and feedback

Place an outline “Export” button at the end of the toolbar. Use a 16px Lucide Download icon and an 8px gap. On narrow screens, retain an accessible name if only the icon fits. Localize interface labels to the project language.

Disable export when there is no eligible data. Prevent duplicate submissions. Use the approved loading and notification patterns. Show actual progress only when measurable. Never claim success before the file is ready. For failures, explain how to retry without losing the selection. Provide an accessible download link when preparation finishes asynchronously.

Use a descriptive filename such as customers-2026-12-15.xlsx. Do not include private details in filenames. Avoid branded button colors, decorative file icons, animated downloads, invented progress, and celebration effects. Preserve WCAG 2.2 AA keyboard access, focus, contrast, and status announcements.
