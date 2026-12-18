# Distribution review

This review covers the 32 helper scripts in the previous modular release. It is development material. The portable edition requires no scripts.

A helper stays in the modular package if it provides an executable check, an accessibility or interaction safeguard, a working API configuration, or a calculation that is easy to get wrong when following prose alone. A lookup that only restates an existing decision table belongs with the development tests. No helper needs to be loaded into a model's context unless the task uses it.

## Development only

| Script | Why the installed skill can omit it | Installed replacement |
|---|---|---|
| chart-choice.mjs | Maps an already known purpose to a chart type. It cannot infer the purpose or render the chart. | The chart guide maps every purpose, separates series from categories, and covers missing counts and the five-category threshold. |
| table-style.mjs | Maps the table context and container to one of two frame choices. It does not render or measure anything. | The table guide lists the frame choices in order, honors explicit overrides, and asks when no row matches. |

Both original implementations remain in the source scripts folder for regression tests. Neither is imported by a retained helper.

## Included in the modular edition

| Script | Reason to keep |
|---|---|
| extract.mjs | Reads design evidence, groups repeated values and compares observations with the active policy without adopting them. |
| reference-browser.mjs | Samples computed styles from an explicitly selected page in isolated browser contexts. |
| content.mjs | Extracts candidate interface copy, checks editorial signals and flags claims for evidence review without a model. |
| visual.mjs | Local rendering, comparison, inspection and simulated stress samples. |
| styles.mjs | Structural source analysis and CSS color normalization. |
| journey.mjs | Local interaction assertions, accessibility and motion probes. |
| create.mjs | Deterministic component samples and framework hosts. |
| project-tools.mjs | Local adapters, rule metadata, architecture, Lite and reversible batches. |
| studio.mjs | Token adapters, benchmark cases and industry prompts shared with the helper. |
| workbench.mjs | Scoped refinement, export, agent review and consolidated verification. |
| guard.mjs | Compares tracked Git snapshots and creates optional local hook or GitHub Actions files on explicit request. |
| ux.mjs | Shares task review questions, control checks and evidence summaries across the local command and offline helper. |
| performance.mjs | Shares asset inventory, delivery checks, budget comparisons, browser measurement and compact reports with the offline helper. |
| engine.mjs | Shares ordered setup, decision validation, and static audit rules between the command and offline helper. |
| catalog.mjs | Delivers one component snippet or a runnable offline example without loading the full collection into chat. |
| browser.mjs | Runs opt-in Playwright layout checks, screenshots and axe-core in a local preview. |
| gogh.mjs | Runs local setup and audits without a browser or an LLM. |
| avatar.mjs | Handles presence permissions, overlapping groups, and Unicode initials. |
| badge-count.mjs | Validates totals, preserves the accessible count, and distinguishes an unknown count from a confirmed unread dot. |
| chart-bar.mjs | Maps responsive limits to Chart.js axes, stacking, and bar thickness. |
| chart-doughnut.mjs | Checks data quality, totals, and category limits before producing the chart and legend data. |
| chart-line.mjs | Provides working Chart.js settings for missing data, interpolation, and marker visibility. |
| check-tokens.mjs | Checks CSS against declared token values and reports missing references. |
| context-menu.mjs | Protects native browser interactions when the target or input method cannot safely use a custom menu. |
| context.mjs | Extracts exact headings and parent context for small context windows without reading project settings. |
| contrast.mjs | Computes contrast ratios and tests unrounded values against both thresholds. |
| counter.mjs | Separates counter visibility and warning thresholds from hard submission limits. |
| dates.mjs | Validates calendar dates and ranges and calculates whether touch targets fit. The input mask is locale-specific. |
| loading.mjs | Prevents duplicate submissions and clears the delayed indicator on success and failure. |
| menubar.mjs | Handles menu overflow, input method, and transitions between active menus. |
| popover.mjs | Keeps unsaved edits until the user explicitly confirms dismissal. |
| required.mjs | Counts mixed groups, handles ties, and returns markers in field order. |
| search.mjs | Cancels stale requests, filters duplicate options, and handles keyboard navigation. |
| selection.mjs | Measures chip and option layouts and manages selection state. |
| switch.mjs | Guards asynchronous saves and restores the confirmed state on failure. |
| table-export.mjs | Filters eligible columns and constructs the export scope. Server authorization is still required. |
| table-filters.mjs | Separates draft and applied filters, preserves valid false and zero values, and ignores stale results. |
| table-pagination.mjs | Calculates page ranges and handles unknown totals and size changes. |
| table-responsive.mjs | Uses available space to choose visible columns and binds accessible row expansion. |
| table-selection.mjs | Maintains selection by ID across pages and handles partial batch failures. |
| table-sort.mjs | Preserves ties, handles missing values, and exposes sorting to assistive technology. |
| theme.js | Applies the saved or system theme before first paint and tracks system changes. |
| times.mjs | Handles manual clock input and validation independently of picker increments. |
| toasts.mjs | Manages capacity, pause reasons, timers, and dismissal. |
| toggle.mjs | Rejects invalid or empty required selections and deduplicates values. |
| tooltip.mjs | Coordinates hover, focus, delayed opening, and dismissal. |
| upload.mjs | Separates unspecified limits from explicit unlimited values and checks progress measurements. |

## Upgrade scope

The installer only adds files. It does not remove files from earlier installations. Before removing an old helper from an existing project, check for direct imports in that project's code. Keep any helper that the application itself imports.
