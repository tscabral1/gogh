# Interface review

Review affected components and shared styles. Always check accessibility, responsive layouts, and the final items. Record observations as passed, failed, or untested. Distinguish code inspection from browser testing.

## Tailwind and data tables

- Verify production utilities, semantic tokens, theme switching, breakpoints, keyboard focus, reduced motion, and unapproved decoration.
- Open exports in the target application. Check cross-page selection, filters, order, restricted columns, mobile layouts, empty results, cancellation, and failures.
- Test partial, empty, page, and explicit all-filtered selection. Verify independent checkbox clicks, stable IDs, query resets, counts, cancellation, duplicate prevention, and partial failures.
- Paginate empty, single-page, multipage, incomplete, and unknown totals. Check responsive limits, size changes, history, selected IDs, and accessible current-page indicators.
- Test immediate and draft filters, cancellation, clearing, individual removal, counts, ranges, AND across criteria, OR within each, page reset, sort retention, empty results, URL privacy, and stale responses.
- Sort both ways and restore original order. Switch columns. Check ties, missing values, locale, numbers, status order, aria-sort, announcements, keyboard, touch, page resets, and selection.
- Resize with multiple expanded rows, selections, filters, sorting, and pagination. Check focus, complete details, sticky columns, and table-only scrolling.
- Test all three densities at each breakpoint with and without controls. Verify height, padding, descriptions, aligned headers, precision, locale, time zone, typography, and complete values.
- Verify context, single frame, 1px dividers, interactive-row hover, keyboard access, zoom, and header associations in both themes.

## Charts

- Verify library priority (user, project, Chart.js). Check for unintended dependencies from shadcn/ui.
- Check purpose, source, chart type, units, locale, order, series and category limits, mobile readability, synchronized summary and accessible table, keyboard, touch, reduced motion, and alternatives to drag and zoom.
- Check both themes, contrast against adjacent colors, noncolor cues, and stable series identity after filtering or sorting. Verify Neutral, accent, historical, and semantic roles.
- Doughnuts — missing, zero, negative, 5 and 6 categories, natural order, percentages, center, separators, legend, and zoom.
- Bars — zero baseline, exposed corners for both signs, square stack joints, thickness, rankings, chronology, long labels, and hover contrast.
- Lines — monotone curves or discrete straight segments, time order, gaps, distinct series without color, and no entrance animation.

## Toolbars, menus, and overlays

Test keyboard, touch, visible focus, accessible names, and viewport fit throughout. Check titles, grouping, triggers, and nested buttons against the installed component base.

- Toggles — single and multiple selection, required last option, optional empty state, resizing, stable labels, aria-pressed, and noncolor cues.
- Toolbars — priorities, overflow, zoom, targets, Tab, arrows, text editing, active states, and names independent of tooltips.
- Menubars — long titles, zoom, hover switching only after opening, one submenu level, and reachable commands without horizontal scrolling.
- Context menus — inside and outside targets, native links, fields, selections, hybrid input, visible alternatives, Escape, and one open instance.
- Dropdowns — all widths, mobile sheets, separate targets, focus return, and destructive confirmation.
- Popovers — click, repositioning, Escape, outside click, repeated trigger, discard confirmation, focus return, free scrolling, mobile adaptation, and specialized controls.
- Tooltips — edges, keyboard focus, Escape, reduced motion, slow pointer crossing, independent names, and touch alternatives.

## Badges and avatars

- Counts — zero, 9, 10, 99, 100, and unknown. Check confirmed updates, full accessible totals, stable sizes, borders only on overlays, and no separate focus.
- Badges — status source, contrast in both themes, outline-only border, 6px padding only on small badges, chip selection and removal.
- Presence — authorized, missing, private, and revoked data. Remove visual and spoken indicators together. Verify four signals, overlap restrictions, and 2px separation in both themes.
- Groups — order, true totals, limits of 3, 4, and 5, known overflow only, list access, surface-colored borders, and separate targets.
- Avatars — all widths, valid and failed photos, single and compound names, accents, missing identity, logos, initials, User icon, alignment, targets, focus, and one spoken name.

## Uploads and dates

- Upload without dragging by keyboard and touch. Verify rules before selection, individual removal, measured or indeterminate progress, confirmed completion, per-file errors, and recovery.
- Times — all widths, off-step minutes, clock limits, durations over 24 hours, availability, cancellation, keyboard, and named columns.
- Calendar — touch, pointer, zoom, keyboard, available width, manual fallback, local week start, distinct focus/today/selection, single-date dismissal, range confirmation, and lossless cancellation.
- Dates — purpose, locale, typing, paste, clearing, February 29, limits, reversed ranges, focus, masks, and consistency with calendar values.

## Selection, fields, and search

- Multiselect — 1, 2, and 3 visible chips, accurate +N, long names, zoom, keyboard and list removal, clearing, open list, and separate targets.
- Select — above/below placement, scrolling, limits of 6, 8, and 10, typeahead, arrows, Enter, Space, cancel and restore, disabled options, and optional clearing.
- Switches — both themes, stable clickable labels, Space, focus, target size, thumb position, reduced motion, rollback and warning on failure.
- Checkboxes and radios — both themes, disabled and mixed states, label clicks, keyboard, touch, description alignment, and vertical layout.
- Check control choice against purpose, source, and option count. Verify explicit consent, immediate versus confirmed changes, and preserved remote or dynamic search.
- Suggestions — no duplicates or preselection. Test two characters, arrows, Enter with and without a highlight, Escape, outside click, limits of 5, 6, and 8, field width, virtual keyboard, and targets.
- Search — keyboard, tap, focus after clearing, Escape order, timing, stale results, and stable layout.
- Text areas — empty and filled, paste, wrapping, deletion, growth limits, desktop resize, virtual keyboard, caret, scrolling, notch, and external counter.
- Counters — 80%, 90%, 100%, and just over, including deletion and long pastes. Check server parity, hard limits, recovery, readable hints, and no per-keystroke announcements.
- Helper text — focus, errors, correction, field/instruction/error order, aria-describedby, 4px gaps, and narrow layouts.
- Required markers — ties, conditional changes, asterisk explanation, accessible name and state, notch fit, and stale warnings.
- Labels — component rules, RTL text areas, empty masks, currency symbols, selection after search clearing, and persistent search names.
- Floating labels — empty, focused, filled, invalid, cleared, autofilled, and restored states. Verify both themes, notch, accessible name, immediate focus, reduced motion, stable height, and examples only when raised.

## Buttons and components

- Test grouping and spacing on mobile and from 768px. Check long labels, zoom, RTL, reading and keyboard order, essential actions, and safe confirmation focus.
- Disabled buttons — prevent keyboard, mouse, and touch activation. Explain why. Distinguish disabled, read-only, and loading states. Measure ghost and link contrast on the actual background.
- Verify semantic colors, contrast, and noncolor cues in both themes and every state.
- Verify action priority in context and dialogs, outline for secondary actions, secondary for supporting actions, and accessible icon-only names.
- Check authorization, scope, licenses, compatibility, dependencies, and decorative exceptions for external or custom components and alternatives to shadcn/ui.
- Verify the approved base, stable releases, native accessibility, tokens, and inherited behavior. After updates, compare local variants, detect duplicates, and retest keyboard focus.

## Visual design

- Icons — consistent symbols, visible labels for ambiguity, SVG provenance, approved library and exceptions, size, stroke, color, official brand marks, accessible names, and targets.
- Elevation — both themes and all states. Inspect inherited shadows, filters, and animation. Measure contrast without shadows.
- Radii — all states and widths, inner corners, switches, bottom sheets, skeletons, and full-width images.
- Borders — normal, hover, focus, disabled, stable thickness, and essential boundary and focus contrast.
- Text — nested surfaces, hover, selection, placeholder opacity, persistent paragraph link underlines, and hover-only navigation underlines.
- Surfaces — both themes, noncolor selection, role-specific hover, and identifiable fields even with subtle background differences.
- Themes — first visit, reload, system changes in all three modes, and separate contrast results.

## Accessibility, navigation, and feedback

- Apply WCAG 2.2 AA to complete flows. Report affected screens, tests, gaps, A/AA failures, additional requirements, and accepted exceptions separately. Keep unresolved findings.
- Verify breadcrumbs on direct entry, tab arrows, visible selection, headers with 1 or 2 destinations, permissions, keyboard, direct URLs, browser history, labels, safe areas, current page, and sidebar persistence.
- Overlays — resize, virtual keyboard, scrolling, focus, reachable actions, Escape, backdrop and gestures with and without edits. Errors must keep the overlay open.
- Confirmations — loss and recovery, safe initial focus, harmless Escape, and blocked critical actions with missing or incorrect identifiers.
- Notifications — keyboard, tap, hover, concurrent operations, pause, resume, dismissal, undo alternatives, noncolor cues, and unobstructed controls.
- Validation — before interaction, blur, single and multiple errors on submission, correction, focus, message association, preserved input, recovery, and no internal details.
- Empty states — first use, search, filters, permissions, and failures. Match the cause, affected area, and available actions.
- Loading — fast, slow, failed, canceled, and repeated operations. Verify dimensions, accessible status, real progress, retained data, and local blocking only.

## Interaction and responsive layouts

- Test motion preferences, rapid repetition, interrupted transitions, and scoped exceptions.
- Verify hover on supported devices and independence from hover on touch. Check immediate press feedback, cursors, disabled controls, stable layout and weight, and approved tokens.
- Test Tab, Shift+Tab, clicks, typing, and focus restoration. Check order, visibility, clipping, duplicate focus indicators, and 3:1 contrast in both themes.
- Measure both target dimensions separately from visual size. Test touch, precise pointers, hybrid input, keyboard, zoom, and checkbox and radio labels.
- Start mobile-first. Test primary flows at 767/768 and 1023/1024px. Check readability, clipping, page overflow, target size, and overlap.
- Compare margins, padding, and gaps against role tokens at all widths. Reserve space-micro for microspacing.
- Verify rendered fonts, weights, character coverage, local requests, and no synthetic styles.

## Final checks

- Trace each visual and interaction change to an approved decision. Check inherited styles, prohibitions, and exception scope.
- Compare token definitions, values, roles, and scope with utility classes, inline styles, and chart settings. Investigate discrepancies before editing.
- Verify keyboard focus, errors, loading, empty states, readability, and reachable actions at applicable widths. Fix confirmed failures and retest. Report remaining gaps.
