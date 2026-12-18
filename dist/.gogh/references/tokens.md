# Project tokens

Keep one source of truth for each approved value. Read the project configuration and current tokens first.

1. Reuse the existing token source. If none exists, store approved values in `project/tokens.json` inside the local skill folder. Use a flat JSON object with lowercase, hyphenated keys and string values including units.
2. Record each token's role, scope, and source in `project/config.md`. Use separate tokens where roles, themes, areas, or states differ.
3. Expose tokens as CSS custom properties with the `--` prefix or the equivalent in the project's styling system. Regenerate derived values after a change.
4. Match tokens by role and scope. Equal numeric values do not make tokens interchangeable. Ask for any required value that remains undecided.

## Modular resources

Start with the relevant heading. Paths to styles and token files are relative to the installed references folder. Scripts are relative to the skill root. Use only the files needed for the current decision.

- For a design question, use the relevant Markdown rule. Skip implementation files.
- For a value lookup or a non-CSS integration, read the matching JSON group if available. For example, radius.json contains the radius scale. Resolve referenced tokens only when their actual values are needed.
- For browser styles and responsive behavior, use the relevant CSS file and its dependencies. For example, radius.css also maps the scale to components. Adapt interactions.css.template before use.
- Read both formats only to compare them or when the implementation needs both. CSS may override baseline values within a theme, breakpoint, or component. Never treat a baseline as the final computed style.
- For a project override, follow the saved decision within its scope. These files provide defaults.

### Tables

For multiple selection, use scripts/table-selection.mjs. Keep selectedIds immutable. Each row needs a stable id and an eligible flag. Set totalEligible to the number of eligible rows in the filtered results. Bind pageSelection to checked, indeterminate, and disabled on the native checkbox. Use toggleRows for page or row selection, selectAllFiltered only after a second explicit action with all eligible IDs, and newSearch for a new query. For large remote datasets, track the filtered scope and excluded IDs on the server. Never treat a loaded page as the full result set.

Use data-selected="true" on selected rows and data-column="checkbox" on selection cells. Apply choices.css. Ignore selection-cell clicks in the row handler. Mark the bulk toolbar with data-gogh-batch and its count with data-batch-count. Use motion.css. Hide the regular toolbar without clearing filters. Lock selection while batchRunner is pending. The action receives IDs and returns only the IDs that succeeded. Apply update to the latest state. Treat null as a skipped request. On failure, preserve selection. The application provides confirmation, persistence, and access to the server.

For exports, scripts/table-export.mjs computes the scope and eligible fields. The application must enforce permissions, retrieve records, and write the file. See [exports](exports.md).

For pagination, use table.css and scripts/table-pagination.mjs. pageIndex starts at zero. Pass the filtered count or null, plus hasPrevious and hasNext for navigation without total. Pass room when there is room for conditional controls. In response, numbers contain pages from 1. Use data-gogh-pagination on the footer outside the table, data-page-controls on the group,.gogh-target[data-page-button] on Ghost triggers and an internal span for the visual region. Use data-table-page-info on count. The application provides persistence, history, cursors and server query.

For [filters](tables.md), scripts/table-filters.mjs uses filters as applied criteria map and draft as optional draft. Represent alternatives by lists, intervals per objects and “All” by absence. Pass key comparators to filterRows for textual search, dates and ranges. For remote requests, create a single latestFilters per table, pass the abort signal to the query and call cancel when dismounting. In the URL, publish only simple fields and previously authorized alternatives as public.

Use th[data-sortable] with button.gogh-target and SVG Lucide aria-hidden="true". The example scripts/table-sort.mjs receives columns with id, label and type. For status, provide order with all values in functional order. Pass the raw values by id or value(row), with dates and times converted to numerical time values. Tell the location in comparison. In remote pagination, send the status to the server and announce the change after confirming the response. bindSortHeader receives the current status and project drive function. Update all headers after the change and use the returned name to render the icon.

For [Responsive tables](tables.md), scripts/table-responsive.mjs provides tableLayout with screen width, purpose, columns with id and priority and fits function that measures real space in the container. If you return null, clarify the purpose or priorities. Apply visible and details to the header and lines. For true scroll, make the region named focus with tabindex="0". Re-evaluate the width after zoom, font change, and resize.

Use button.gogh-target[data-row-toggle] with SVG data-closed and data-open icons hidden from assistive technologies. Connect the bindRowToggle button to the tr[data-row-details] via aria-controls. Inside td with updated colspan, use dl with a div for each dt and dd pair. Preserve the state outside the DOM by the record ID and remove the link by dismounting the line.

For [tables](tables.md), use table.css after neutral.css, surface-colors.css, text-colors.css, typography.css, spacing.css, controls.css, borders.css and radius.css. Set data-gogh-density in the area with compact, balanced or spacious. Apply data-gogh-table="minimal" or "contained" to the immediate container of the table. Use data-interactive only on actionable rows and .gogh-target on controls. For the frame, follow the first matching row in the [table style guide](tables.md). If none matches, ask “Should this table use a minimalist or contained layout?”

Mark th and td of the same column with data-column using number, money, percentage, date, time, checkbox, avatar or actions according to function. For the others, the pattern is text. Use th with scope="row" or data-row-id on identifier, data-cell-detail on complement, data-icon-text on icon and text group, data-total on total line and data-table-page-info on pagination information.

### Charts

The scripts/chart-doughnut.mjs example receives categories with label, value, color and hoverColor already linked to each identity. Use width in CSS screen pixels and surface with the background color resolved. Use layout to limit the diameter and compose the optional center. Render the HTML legend and table from rows, formatting share as percentage. Only pass config to Chart.js when state is ready. See [charts](charts.md) for the other states.

For [Editorial palette](charts.md), use chart-editorial.css with data-theme at the root. Read --chart-editorial-1 through --chart-editorial-5 with getComputedStyle in the chart container. Pass the color values resolved to Chart.js and update them when changing the theme. Save the position by serial identity regardless of the display order.

### Toolbars and menus

For switching, import toggle.css after toolbar.css and its dependencies. Use data-gogh-toggle-group in the group and.gogh-target[data-gogh-toggle] on the aria-pressed button, involving visual content in a span. Mark exclusively iconographic buttons with data-icon-only. Preserve global focus styles. scripts/toggle.mjs demonstrates validation of the next value in controlled groups and the width limit. The component provides keyboard, state, and semantics.

Import toolbar.css after the same dropdown.css dependencies. Use data-gogh-toolbar in the bar, data-gogh-tools in each group, and.gogh-target[data-gogh-tool] in the Ghost buttons with an internal span for the visual line. Tick icon-only buttons with data-icon-only. For an optional separator within the 16px range, mark the next group with data-divider. Use an accessible component to manage focus, arrows, and surplus actions.

Use menubar.css with dropdown.css dependencies. Mark the horizontal bar with data-gogh-menubar and each title with .gogh-target[data-gogh-title] containing a span. Reserve the target height around the visual line. Use dropdown.css on the panels. scripts/menubar.mjs exemplifies the choice of presentation and title change. Measure real space after zooming, translation, and font change. Delete keyboard and focus to the approved accessible component.

For Context Menu, re-use dropdown.css. Apply data-gogh-dropdown only to the floating panel. The scripts/context-menu.mjs example chooses the surface for a contextual request. Set enabled only to the approved target with relevant actions and nativeContent as false only after deleting links, fields and selectable content. If you return native, preserve the browser event. Treat the visible button as shown in Dropdown Menu. On the tablet tap, open the sheet.

For action menus, import dropdown.css after neutral.css, typography.css, spacing.css, surface-colors.css, text-colors.css, controls.css, borders.css, radius.css, shadows.css and motion.css. Use data-gogh-dropdown on the panel anchored from 768px. On both surfaces use .gogh-target[data-gogh-action] on the control and a direct span to the visual line. Link --gogh-destructive to the theme's accessible red in the data-destructive items. Use the approved menu component for focus, keyboard and positioning.

### Overlays

For general popovers, import popover.css after surfaces.css, typography, spacing, themes, borders, corner radii, shadows and motion. Apply data-gogh-surface="popover" and data-gogh-general only to the common surface. Mark title and description with data-popover-title and data-popover-description. In the positioner, configure bottom, start, 8px distance and fit by collision. Use --available-width and --available-height with the useful space. In scripts/popover.mjs, popoverStep models opening, editing, confirmation of discard and closing. Preserve the state of the fields during confirmation.

Before importing tooltip.css, load neutral.css, typography.css, spacing.css, radius.css, shadows.css, surfaces.css and motion.css. Use data-gogh-tooltip on the positioned surface, data-open only during the opening and data-side as the final position. Set the library positioner with 8px remote and safe pointer passage. The transparent pseudo-element covers the vertical range of top and bottom positions. When the component manages the path, preserve its native mechanism. scripts/tooltip.mjs exemplifies the times with enter/exit on the trigger, enterTip/exitTip on the tip and focus/blur on the keyboard. Do not duplicate events or library delays.

### Badges and avatars

For counters, import badges.css and its dependencies plus primary.css. In scripts/badge-count.mjs, badgeCount(total, {confirmedNews, needsDot}) returns null when hidden. Keep data-gogh-count-host="inline" or "overlay" in the stable container. Overlaying sets --count-surface with the real background. In the non-interactive child, use data-gogh-count with shape and text content. Use data-context="unread" for unread messages and notifications or "cart" for the cart. The rest is neutral. When the accessible control name already includes total or new information, use aria-hidden="true" on the child. Do not match data-gogh-count with data-gogh-badge.

Use badges.css with typography.css, spacing.css, neutral.css, surface-colors.css, text-colors.css, semantic-colors.css, radius.css and borders.css. In an informative element, set data-gogh-badge as neutral, outline, success, error, warning or info. Omit data-size to default or use sm or lg. Do not apply these attributes to chips.

For presence, use avatarPresence({enabled, permitted, status, overlapping, showInStack}) from scripts/avatar.mjs. Enforce permissions at the data source. Show presence only when enabled and permitted are both true. For overlapping avatars, also require showInStack to be true. If the result is null, remove the indicator and its description. Localize the returned label for the product. Use data-gogh-person with the same data-gogh-avatar identifier in the external container and set --presence-surface with the surrounding real color. Import semantic-colors.css. Place the indicator as the brother of the photo, with data-presence equal to the status, role="img" and aria-label with the state located when there is no equivalent description. Use SVG Lucide Clock for away and Minus for busy, with aria-hidden and currentColor. The CSS provides online and offline circles. The external edge of 2px preserves the symbol dimension. In overlapping groups, dispose of the container when the presence is hidden.

Use avatarGroup(people, width, total) of scripts/avatar.mjs with screen width and participants in the project order. For partial lists without total, pass null. Recalculate when changing the width or data. Use avatars.css with data-gogh-avatar="group" on avatars and counter. For overlap, use data-gogh-avatar-group="info" in the container and set --avatar-group-surface with the color of the real background. For individual actions, use data-gogh-avatar-group="actions" and wrap each avatar into a.gogh-target control of controls.css. Keep external actions outside the information stack.

For avatars, import avatars.css with the typography, radii, surfaces and text tokens. Use data-gogh-avatar with the purpose identifier on the visual surface and add data-organization to logos. Use data-avatar-user in the SVG Replacement User. Preserve the original library trace. Keep focused on external control. scripts/avatar.mjs offers avatarContent({photo, name, failed, locale}) for personal avatars. Pass failed=true when the image fails and reset when changing the photo.

### Uploads, times, and dates

For the upload area, use upload.css with typography, spacing, borders and surfaces. Use .gogh-upload, data-upload-icon in SVG and data-dragging="true" only during drag over the area. In scripts/upload.mjs, pendingUploadRules identifies to-dos in format, maxBytes and maxFiles. Use null only for confirmed absence of restriction. Pass uploadProgress the actual measurement of a file, with loaded, total and lengthComputable. The function does not send files or confirm success.

For times in pt-BR, scripts/times.mjs provides clockInput for the input event on text fields and validateTime to validate. Enable data-seconds and the seconds option only if necessary. For duration, use duration and inform the minutes separated by a colon. Pass allowed for project restrictions. pickerMinutes suggests the selector minutes. timeSession receives a simple object of confirmed values and a set validation function. Use edit, confirm, cancel or Escape. Create a session at each opening.

In scripts/dates.mjs, calendarLayout you get width from the screen, useful available, touch, range and actual gap between months. Pass measurements in pixels. If manual is true, skip the grid. In popover, use data-gogh-calendar and --gogh-calendar-width with the required width including edges and focus clearance. calendarSession gets a list of confirmed dates and the range and allowed options, function that checks the validity and limits of each civil date YYYY-MM-DD. Use pick, confirm, cancel or Escape. Only record the result when you finish.

For full dates in pt-BR, scripts/dates.mjs offers maskBRInput for input event in text fields, validateBR(text, {min, max, required}) and rangeBR(start, end, options). Supply limits in DD/MM/YYYY format. Validate on blur or submission. Preserve the original entry in case of error. Return valid dates as YYYY-MM-DD. Do not reuse this input format for other locales, partial dates, or times.

### Selection and search

For multiselect, use chips.css with font tokens, space, text, surface and radius. Apply .gogh-chips to the line,.gogh-chip to the visual part and data-remove-icon to the SVG. In scripts/selection.mjs, chipLayout receives width from the screen, available from the line, widths from the selections in order, actual summary measurement via measureSummary and gap in pixels. If fit is false, free space for the summary. Separately check the vertical space for targets. No X space, remove by list and recalculate with the measurements without button.

To estimate the space of Select, scripts/selection.mjs offers selectLayout({width, above, below, heights, touch}). Pass the width of the screen, the free spaces above and below the field, the heights of the options in pixels and the touch capability. The returned height includes padding and edges. Recalculate when resizing and hold the keyboard of the official base.

For switches, use switch.css with neutral.css, surface-colors.css, typography.css, spacing.css, motion.css and controls.css. In the native model, use label.gogh-switch.gogh-target with input type="checkbox" role="switch" and a span with the label. Sort children by context. For help, use aria-labelledby in the label text and aria-describedby in the description, referencing IDs from input. Adapt to the approved base without creating a second control. scripts/switch.mjs offers bindSwitch(input, save, reportError) as an example for native control. It avoids simultaneous clicks while saving. Make sure you reject in case of failure and reportError inform the error acceptably.

Use choices.css as a visual reference for the approved base. Load the control styles, typography, motion, spacing, colors, corner radii and edges. In .gogh-choices, each label.gogh-choice involves native input, the checkbox decorative SVGs (Check with data-check and dash with data-mixed, both aria-hidden), the label span and optional description.gogh-field-helper connected by aria-describedby. For short options that fit, data-inline in the group allows up to three side by side. Adapt the selectors to the official component preserving the keyboard. Only customize --choice-fill and --choice-check with authorized highlight and contrast checked.

In JavaScript, scripts/selection.mjs displays selectionControl({purpose, source, count}). Use consent, immediate-toggle, single or multiple for purchase. For lists, report static, dynamic or remote in source and, in statics, the total of options in count. The function returns the default or null for uncovered cases. Apply the explicit choices of the project with priority.

For remote suggestions, scripts/search.mjs offers suggestions(request, render, onError). Send the cancellation signal to the request. Call update with current text and cancel when closing, clearing or dismounting. Use searchEscape in the field keydown. Share the cleaning routine with the X button and restore focus. For local lists and tables, filter directly.

### Fields, validation, and labels

Use controls.css with the typography, spacing, borders, corner radii, surfaces and text tokens. In textarea, set data-gogh-textarea with the table identifier, rows with minimum and --textarea-available with local useful height, discounting virtual keyboard, secure areas and actions. Update this measure by changing the visible area. Use floating-label.css with textarea followed by the label within.gogh-field and example placeholder or space.

The CSS model uses field-sizing: content. If the target browser does not support it, recalculate the height with scrollHeight plus edges after restoring automatic height, respecting limits and manual setting. Test the behavior in the target browser.

For counters, scripts/counter.mjs accepts `counter({used, limit, kind, mandatory, field, masked})`. Pass the server-compatible count, limit (null if missing), type technical or editorial and whether the limit is mandatory. Use field for password, bio, description or comment and masked for masks. Check blocked before sending. Apply explicit exceptions before using module patterns.

Import counter.css with typography, spacing, text and semantic colors styles. In .gogh-feedback, place the help and.gogh-counter with data-tone and data-visible as tone and visible. Use text inside bdi dir="ltr". Reserve --counter-width by the width of a full count. Omit the element to deleted fields. Keep the limit accessible separately from the visual count.

For instruction below the field, use .gogh-field-helper with typography.css, spacing.css and the theme text colors. Place the instruction after the control container to preserve the floating label position. The style already includes upper margin 4px. Avoid adding container gap.

For remote suggestions, pass as fifth hints the {close} object that hides and clears the list. Use visibleOptions with screen width, internal height available, touch capability, identity key and height measured per item. Recalculate when changing the visible area. If the component does not provide navigation, use suggestionKey with initial index -1. Do not duplicate the component keyboard. By clicking off, cancel the pending search and close the list.

If you use JavaScript, scripts/required.mjs offers requiredIndicators([true, false]) to get the warning and the markers in the order of the fields. Pass true to mandatory and false to optional. Recalculate to each rule change.

For text input from a floating label line, import floating-label.css after text, surfaces, and motion styles. In .gogh-field, place the input followed by the associated label. Use placeholder with example or space if there is no example, as the model uses :placeholder-shown. Adjust --label-inset according to the content indentation. Do not apply this model to independent search, permanent masks, or controls without placeholder support. In the composite controls, derive the position of the actual state of the component.

### Theme and surface tokens

Use semantic-colors.css or semantic-colors.json for [semantic colors](themes.md). With data-theme at the root, match, for example, --status-error with --status-error-foreground. In the interaction model, combine `data-gogh-control="destructive"` and `data-gogh-active="bg"` with semantic-colors.css and motion.css to apply the destructive button states.

Use shadows.json or shadows.css with the effective theme set at the root. Apply data-gogh-shadow with the [shadow table](shadows.md) identifier on the visual surface. Check that library styles do not reintroduce elevation during interaction.

Use radius.json or radius.css. Apply data-gogh-radius with the component identifier. For end-to-end image, use image-full. For skeleton, use the shape identifier represented. In the switch, bind --gogh-switch-height to the actual external height of the rail. For adjusted internal corners, apply the approved token to the internal element.

For Neutral, combine neutral.css, borders.css and controls.css. Use --border-width for common lines and --border-indicator-width for active tab. Apply --border-field in fields and bind --gogh-hover-border to --border-field-hover. The outline consumes --color-focus. Do not apply edges globally to all elements.

With Neutral, import text-colors.css next to neutral.css. Mark each real background with data-gogh-surface-color using the token suffix (page, card, secondary, hover, selected etc.). Update the markup according to the state and also mark the nested surfaces. Apply data-gogh-text with the function suffix (heading, body, secondary, helper, label, link, disabled or on-primary). In fields, use data-gogh-placeholder. For links use data-gogh-link="inline" in paragraphs or "nav" in navigation and breadcrumbs.

With the Neutral, load neutral.css and surface-colors.css to the backgrounds, or use the corresponding JSONs. Use the [table of themes](themes.md) semantic tokens, such as --surface-page and --surface-card. The surfaces.css file contains dimensions of the overlays and remains independent of the colors.

In the Neutral monochrome pattern, use neutral.css and primary.css together. Link background and text from the --primary and --primary-foreground button. In the primary component use --gogh-hover-bg: var(--primary-hover). data-theme selectors follow the theme boot. In custom projects, replace only locally approved values.

When Neutral is confirmed, use neutral.json or neutral.css as a reference scale. Link the semantic tokens approved to these values by theme. Do not load the default palette in projects that refused it.

For HTML, adapt scripts/theme.js to the project and load it as a classic script at the beginning of the head, without async or defer, before the style sheet. In the script element, set data-theme-key with a project unique key. Link the selector to window.GoghTheme.set('light') and read window.GoghTheme.mode. Use :root[data-theme="light"] and :root[data-theme="dark"] to the approved semantic values. In frameworks, integrate the existing mechanism without initializing the theme twice.

To test a pair of solid and opaque sRGB colors, run `node scripts/contrast.mjs "#777777" "#ffffff"` in the skill folder, replacing the two example colors. The report shows the ratio and results for the 4.5 and 3. Select the limit according to the function. For transparencies, images or variable backgrounds, evaluate the colors effectively rendered in the region with the lowest contrast.

### Navigation and feedback

Use navigation.json or navigation.css for visual navigation dimensions. The responsive variable --gogh-nav-{identifier} has only value in the predicted widths. For the minimum total height of the bottom bar use --gogh-nav-bottom-safe, which already sums up the lower secure area.

Use surfaces.json or surfaces.css for size limits. Apply data-gogh-surface with the table identifier or sheet for bottom sheets. Integrate positioning, internal scrolling, secure areas, keyboard and closing to the project component.

The optional scripts/toasts.mjs example offers createToasts(render, device, tabletLimit). Use mobile, tablet or desktop. Omit tabletLimit to use the standard of 2. Call show with unique id per operation and undo when applicable. Link pause(id, motive, active) to hover and internal focus with separate motifs, close to closing and resell to the width changes. Implement the accessible undo alternative out of the queue.

For JavaScript submissions, the optional scripts/loading.mjs example offers createSubmission(render). Create an instance per action. Use Busy for aria-busy and reference and visible lock to display the indicator. Call submit with a function that starts the operation and returns the promise. Treat errors and messages accessible in the component. Do not share the instance between independent actions.

### Motion and focus

Use motion.json or import motion.css before interaction styles. For transitions use adaptive variables such as --gogh-motion-fast and curves such as --ease-color. Adaptive variables zero durations when there is a preference for reduced motion. Review keyframes and scripts separately.

In the interaction model, mark buttons with data-gogh-variant using the shadcn/ui variant. For disabled state, import neutral.css, text-colors.css and borders.css. Set data-theme at the root and mark the actual surface of transparent buttons in the ancestor. The variant attribute does not disable the action.

In interactions.css.template, use data-gogh-control with the hover identifier. For each color effect, link the approved token of the component to the corresponding local variable (--gogh-hover-bg, --gogh-hover-border or --gogh-hover-color). For pressing, use data-gogh-active with bg, border or color and bind --gogh-active to the approved token. Only integrate the rules with these defined links. Disable controls with semantics and blocking of appropriate events.

The focus CSS is included in controls.css. When integrating, review the library focus rules and connect the approved color token for each theme.

### Sizing, spacing, and typography

Use controls.json or controls.css. Apply `--gogh-size-{id}` to the visual surface and `.gogh-target` to the hit area. When navigator.maxTouchPoints is positive, set `data-gogh-touch` at the root to cover touch screens without a thick pointer indication. Use `.gogh-inline-link` along with the target class only for links in body text.

Use `references/density.json` with the spacing scale or import spacing.css and density.css together. See [profiles](profiles.md). In CSS, use the `--gogh-{density}-{id}` responsive variable. For example, on a compact dashboard, use `gap: var(--gogh-compact-fields)` between fields. Media query selects the correct value.

Use the `references/spacing.json` scale or import `references/spacing.css`. Link each approved function to a scale variable. Check the actual value of framework utilities before using them.

Use typography.json for structured type values or typography.css for the approved classes. With direct CSS, copy normal.css, its WOFF2 file, and LICENSE from assets/fonts/ to the project. Import normal.css and typography.css. Add italic.css and its WOFF2 file only if needed. With a native font loader, avoid duplicate @font-face declarations. The included font files cover Latin characters.

Example only. Assume the project approved `space-panel` for panel padding.

- Correct CSS — `padding: var(--space-panel);`
- Incorrect — `padding: 17px;` ignores the function token.
- Incorrect — `padding: var(--space-menu);` uses the wrong function.

## Optional automatic verification according to environment

Use project validators when available. For simple CSS with names identical to those of JSON and Node.js available, run from the skill folder:

```sh
node scripts/check-tokens.mjs project/tokens.json path/styles.css
```

The script compares CSS statements found with JSON values and signals references to missing tokens of the given statements. Include all relevant definitions and uses files. Use distinct names by theme. The script does not interpret cascade, themes with the same name, CSS generated at runtime or unit equivalence. Manually review literal uses, scope and purpose. No tools, do manual comparison and report limitation.
