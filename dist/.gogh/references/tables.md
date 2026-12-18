# Data tables

Use the first matching rule unless the user [explicitly requests an exception](restrictions.md). In customization, ask for the style if it is still open. Do not add a card just to accommodate a table.

## Context style

| Situation | Style |
|---|---|
| Inside a card, dialog or drawer | Minimalist |
| High-density admin view | Minimalist |
| Standalone dashboard table | Contained |
| Embedded in editorial content | Contained |
| Product Comparison | Contained |
| Comparison of prices and plans | Contained |
| Main table of a page | Minimalist |

If the context is not covered, ask which style to apply. If a comparison is already in a card, preserve the existing frame and use the minimalist table inside it.

- **Minimalist** — no external edge, no shadow and no rounding. Use the same table background in the 1px header and horizontal partitions.
- **Contained** — use a single frame with 1px edge and rounded corners. Use subtle neutral background on 1px horizontal header and partitions. Do not use shadow. Keep rows and cells straight, without doubling borders next to the frame.

## Visual classification

| Level | Use |
|---|---|
| Recommended | Horizontal 1px partitions. Discreet hover only when the row itself is interactive. |
| Conditional | Header with neutral background in the contained version. Vertical partitions when needed to distinguish groups of columns. |
| Conditional | Alternate rows when helping to track extensive records. Fixed header when titles come out of view. Fixed columns when it is necessary to keep record identification during scrolling. |
| Prohibited by default | External shadows, rows in individual cards, decorative spacing between rows, gradients in the header, rounded corners in each row, decorative icons in all columns and colored badges indiscriminately. |

## Dimensions by density

Inherit [area density](profiles.md). Use Balanced in the absence of specific profile. Unless explicitly chosen, follow the tables in reference CSS pixels, with tablet from 768px and desktop from 1024px.

| Minimum height of rows and headers | Mobile | Tablet | Desktop |
|---|---|---|---|
| Compact | 48px | 44px | 40px |
| Balanced | 56px | 52px | 48px |
| Spacious | 64px | 60px | 56px |

| Padding of each side of the cell | Mobile | Tablet | Desktop |
|---|---|---|---|
| Compact | 8px | 12px | 12px |
| Balanced | 12px | 16px | 16px |
| Spacious | 16px | 20px | 24px |

Let the row grow with content. Ensure individual touch-to-touch targets of 48px and precise pointer 44px even in compact rows. Preserve focus and readability as WCAG 2.2 AA.

## Typography and alignment

Use Plus Jakarta Sans. Avoid headers entirely in capital letters and never reduce the font to fit columns.

| Element | Size | Weight | Color |
|---|---|---|---|
| Column Header | 14px | 600 | text-heading |
| Main content | 14px | 400 | text-body |
| Main row identifier | 14px | 500 | text-heading |
| Additional information | 12px | 400 | text-secondary |
| Numerical values | 14px | 400 | text-body |
| Monetary values | 14px | 400 | text-body |
| Total row | 14px | 600 | text-heading |
| pagination information | 14px | 400 | text-secondary |

| Content | Alignment |
|---|---|
| Alphanumeric texts, names and identifiers | Left |
| Dates, times and status | Left |
| Numbers, monetary values and percentages | Right |
| Isolated checkboxes and avatars | Center |
| Action buttons | Right |
| Column Header | Same content alignment |

1. Use font-variant-numeric with tabular-nums in the numerical columns when the font supports. Preserve the approved family. Keep decimal places consistent by column and format dates, times, currencies, and numbers using the project locale and time zone.
2. Avoid breaking dates, percentages and monetary values. Allow for breaking extensive descriptions. Never trump essential information without access to full content by keyboard, touch and pointer.

## Structure and styling

| Property | Default |
|---|---|
| Contained table corner radius | 8px |
| Minimalist radius | 0px |
| External border of the contained | 1px |
| Horizontal dividers | 1px |
| Vertical alignment | Centered |
| Icon and text | 8px |
| Main and complementary text | 4px |
| Contained header | surface-secondary |
| Minimalist header | Same background as the table |
| Interactive row hover | surface-hover |

## Responsive behavior by purpose

Use the first matching purpose unless the user explicitly chooses otherwise. Product comparison takes priority over product listing. Preserve the table type on resize. Never convert each row into a card automatically.

| Purpose | Mobile | Tablet | Desktop |
|---|---|---|---|
| Registers of users, customers, orders, listing of products and financial transactions | Expansion | Adaptive | Complete |
| Financial reports, product or plan comparison, statistical data and system logs | Scroll | Scroll if required | Complete |
| Sheets | Scroll | Scroll | Complete |

A full table shows all columns. When horizontal scrolling is needed, keep columns side by side and confine scrolling to the table. In an expandable table, move lower-priority details to an extra row. For adaptive tablet layouts, start with a full table and enable expansion only when needed. If essential content still does not fit, scroll the table region. Preserve the font size and cell padding.

| Priority | Information | Rule |
|---|---|---|
| P1 | Main identification | Always visible |
| P2 | Required for the task | Prioritize visibility |
| P3 | Complementary | Transfer to expansion when needed |
| P4 | Metadata and auxiliary information | Available in the expansion |
| Actions | Action Menu | Always accessible |

Ask when the purpose or functional priority is indefinite. When expanding, move first P4, then P3. Preserve P2 while it fits. Never discard information. Do not display an actuator without details.

### Row expansion

| Property | Default |
|---|---|
| Trigger | At the beginning of the row, Lucide ChevronRight when collapsed and ChevronDown when expanded, 16px |
| Content | 16px Padding, 12px range, surface-secondary background |
| Labels | 12px, weight 500 |
| Values | 14px, weight 400 |
| Transition | 200ms, respecting reduced motion |
| Simultaneous expansions | Allowed |

Use a native button with an accessible name that identifies the record, updated aria-expanded and aria-controls connected to the unique ID of the detail row. The icon is decorative. Allow Enter, Space, click and tap. Use a cell that covers the visible columns, including actions and trigger. Associate each label to the value. When collecting, remove the details from the navigation and accessibility tree. If the focus is inside them, return it to the button before hiding them.

### Horizontal scroll

| Level | Rule |
|---|---|
| Required | Limit the scroll required to the table region |
| Recommended | Native scroll bar |
| Conditional | First column or fixed header when helping to maintain context without covering data or focus |
| Allowed | Discreet indicator of surplus content |
| Prohibited by default | Horizontal scrolling of the page, permanently hide the bar by CSS, decorative side shadows and gradients |

Make the scrolling region keyboard accessible and tap. Give the region a handy name and focus visible when scrolling. Preserve filters, sorting, selection and page when resizing. Keep the expansion state by log identifier. When you return to the full table, show the values in the original cells without duplication and preserve focus in an equivalent position. Zoom in and follow WCAG 2.2 AA.

## Sorting

Unless explicitly instructed otherwise, use one column at a time. Preserve filters, records selected by ID and the reference order received. Do not change the original list.

| Interaction | Result |
|---|---|
| First activation or column change | Initial direction for the data type |
| Second activation of the same column | Reverse the sort direction |
| Third activation of the same column | Original order of the records that meet the filters |

| Type | First direction | Second direction |
|---|---|---|
| Text or name | A → Z | Z → A |
| Number | Lowest to highest | Highest to lowest |
| Currency or percentage | Highest to lowest | Lowest to highest |
| Date or Time | Latest First | Older first |
| Status | Functional order of the project | Reverse of the functional order |

If the functional status order is indefinite, ask the user before enabling it. Do not invent a hierarchy or deduce the type of a column by the first cell.

| Property | Default |
|---|---|
| Lucide Icon inactive | ArrowUpDown in text-secondary |
| Ascending and descending | ArrowUp and ArrowDown in text-heading |
| Size and position | 16px, right of the title, 8px gap |
| Background | Transparent at rest and surface-hover at hover |
| Rotation animation | None |

| Classification | Columns |
|---|---|
| Recommended | Name, identification, dates, times, numbers, currencies and percentages |
| Conditional | Status with defined functional order |
| Allowed | Categories |
| Discouraged | Extensive descriptions |
| Prohibited by default | Isolated Avatar, selection checkbox and action buttons |

1. Use a native button across the entire area of each orderable header. Keep the title and icon visible even on your phone, with visible focus and activation with Enter, Space, click and tap. Hide the assistive technologies icon. Do not display indicator in the other columns.
2. Apply aria-sort to the active th with ascending or descending. Remove the attribute when changing column or restoring the original order. Announce the change in an accessible way, preserving the focus. Respect WCAG 2.2 AA.
3. Use the project locale for text comparisons. Sort numbers and dates by their underlying values. Keep missing and null values last in either direction. Preserve the original order of tied values, even when sorting in reverse.
4. Return to the first page when you change the sorting. Preserve sorting when filtering and resize. In local pagination, order the filtered set before you crop the page. In pagination on the server, send the sorting to the server, including the restoration of the original order. Never reorder only the displayed page.
5. Multiple sorting requires explicit choice. Modular scripts/table-sort.mjs example covers simple sorting.

## Filters

Use the adaptive approach unless explicitly requested otherwise. Confirm with the user which filters are priority if this is not yet set. Consider the limits as maximum, without creating filters to fill in space.

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Text Search | Visible | Visible | Visible |
| Direct priority filters | None by default | Up to 1 | Up to 3 |
| Simple additional filters | Bottom sheet | Popover | Popover |
| Advanced filters | Bottom sheet | Drawer | Drawer |
| Indicator of active criteria | Visible | Visible | Visible |
| Clear Filters | Where applicable | Where applicable | Where applicable |

### When to apply

| Situation | Trigger |
|---|---|
| Local table search | XO |
| Remote suggestions | After 300ms without typing |
| Remote search in extensive set | Enter or search button |
| Simple filter directly visible | XO |
| Simple popover filter | XO |
| Bottom sheet or drawer filters | “Apply Filters” button |
| Cost-processing consultation | Explicit confirmation even in a simple filter |

Separate the draft of the applied filters. When opening a panel with confirmation, copy the current criteria. Only “Apply Filters” confirms the set. “Cancel” discards pending edits and keeps the previous results. For other exit forms with pending changes, follow the [surfaces](surfaces.md) rules. Do not confuse remote suggestions with sending the full search.

### Control choice

| Data | Component |
|---|---|
| Free text | Search field |
| Simple exclusive choice | Radio Group or Select as [selection rules](controls.md) |
| Multiple options | Checkbox Group or Multiselect |
| Large number of options | Combobox with search |
| Specific date | Date Picker |
| Date Range | Date Range Picker |
| Monetary or numerical interval | Minimum and maximum fields |
| Binary condition | Checkbox |
| Yeah, no or all | Radio Group |
| Multiple Status | Multiselect |

### Indication of the criteria applied

| Element | Default |
|---|---|
| Filter button | Outline, Lucide SlidersHorizontal of 16px |
| Count | Numeric Badge with the amount of active criteria |
| Applied filters | Removable Neutral chips below the toolbar |
| Spacing | 8px between chips, with row wrap |
| Clear Filters | Ghost Button |

Count applied criteria without including drafts. Three selected status count as a criterion. A minimum and maximum interval also counts as one. Do not count unrestricted options like “All”. Offer individual removal and joint cleaning. Assign names accessible to the removal controls and preserve focus after removing a chip.

### Filter restrictions

| Level | Resources |
|---|---|
| Recommended | Visible search, individual removal, joint cleaning and counting results |
| Conditional | Filters saved for recurring and dependent queries when options depend on another criterion |
| Restricted | Filters within each header, only with explicit authorization |
| Prohibited by default | Colors by category, decorative icons on each filter, ornamented panels, gradients, decorative shadows and unexplained filters |

### Applying filters

1. Combine different filter criteria with AND. Combine alternative values of one criterion with OR. Apply both bounds of a range together. Keep zero and false when they are valid choices.
2. When changing the criteria applied, return to the first page and preserve ordering. On local page, filter the full set before sorting and pagination. In remote, send the criteria to the server. Cancel obsolete queries and ignore delayed answers, including errors.
3. When appropriate, sync only applied and non-sensitive filters to the URL. Preserve the other parameters and restore the criteria when browsing through the history. Do not include personal or confidential data or serious drafts in the URL.
4. When there are no matches, use [empty filter status](empty-states.md) with the “Clean Filters” action. Preserve keyboard and touch controls, visible focus and accessible results ads as WCAG 2.2 AA.

## Pagination

Use the first applicable rule, except [explicit choice](restrictions.md). Do not invent the total when the server does not inform you.

| Background | Strategy |
|---|---|
| Unknown Total | Previous and Next as Available |
| Administrative tables, dashboards and registrations | Simplified |
| Reports, public research and product catalogues | Numbered |
| Transaction history and system logs | Simplified |
| Feeds and timelines | Load more |

In the simplified, display the current position and navigation controls. In the numbered box, include buttons for the pages. Under “Load more”, add records without replacing the previous ones and hide the button at the end. If a context decision is missing, ask.

### Records per page

| Property | Default |
|---|---|
| Initial quantity | 10 |
| Select Options | 10, 20, 30, 50 and 100 |
| Maximum default | 100 |
| “All” option | Forbidden by default |
| Change in quantity | Back to the front page |
| Persistence | Per table and user when available |

Preserve the amount on resize and between devices when preference is available. Restore only a valid option.

### Pagination appearance

| Property | Default |
|---|---|
| Position | Below the table, with upper space 16px |
| Text | Plus Jakarta Sans, 14px, weight 400, text-secondary |
| Active Page | Weight 600 and background surface-selected |
| Navigation buttons | Ghost with 4px radius, no shadow |
| Icons | Lucide 16px |
| Interval between buttons | 4px |

### Responsive behavior

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Visual height of the buttons | 48px | 44px | 40px |
| First and last page | Hidden | If they fit | Visible |
| Previous and Next | Visible | Visible | Visible |
| Current tab indication | Visible | Visible | Visible |
| Quantity selector | If it fits | Visible | Visible |
| Results count | Visible | Visible | Visible |
| Maximum visible numbered pages | 3 | 5 | 7 |

Keep the current tab between visible numbers. Reduce the number of numbered buttons or redistribute the controls if space is missing. Do not reduce the 48px targets to touch or 44px to precise pointer. Leave the pagination outside the horizontal scrolling region of the table.

### Pagination restrictions

| Level | Resources |
|---|---|
| Recommended | “Page 2 of 15” and “11–20 of 145 records” when totals are known |
| Allowed | Noninteractive ellipsis for omitted intervals |
| Conditional | Direct jump to specific page when useful in extensive sets. “Load more” for feeds and timelines. |
| Prohibited by default | Infinite scrolling in administrative tables, decorative floating pagination, circular buttons, gradient on active page, animated indicators sliding and decorative shadows |

### Page changes

1. Hide browsing when there are no records or only one page. Disable actions that are unavailable. Never show missing pages. If total decreases, return to the last valid page. Without total, only display the position and quantity known and respect the server's availability signals.
2. Preserve filters, sorting and ID selection during browsing. Return to the first page when you change the search, filters, sorting or page size. Do not confuse resize the screen with changing the chosen amount.
3. When appropriate, sync page and amount to URL. Validate parameters and restore status when going back or forwarding through history. Do not include sensitive data.
4. Paginate large datasets on the server. Use a [loading indicator](loading.md) in the affected region. Ignore stale responses. For cursor pagination, navigate using the cursors returned by the server.
5. Name the navigation region and iconographic buttons. In the numbered version only mark the current page with aria-current="page". Allow keyboard and tap, keep focus visible and announce position after update. Respect WCAG 2.2 AA.

## Selection and batch actions

Apply the following standards unless explicitly selected otherwise. Do not include non-functional selection.

| Situation | Control |
|---|---|
| A mandatory choice | Radio Button |
| Multiple records | Checkbox per eligible row |
| All eligibles from the current page | Checkbox in header |
| Part of eligibles on the selected page | Undetermined checkbox |
| All filtered results | Explicit additional action |
| No need for selection | None |

### Selection Range

1. Use stable and unique identifiers. Disable ineligible and exclude them from counts. The header marks or unchecks only the eligible ones on the current page, preserving the other pages. Disable it if there are no eligible ones. In native HTML, set indeterminate to the partial state.
2. With the selected page and more eligible results, show, for example, “The 10 records on this page have been selected. Select all 145 records.” Only extend the range after the second explicit action. Then show “All 145 records have been selected. Clear selection.” Adapt numbers and plural to the actual set.
3. In the remote page, confirm the filtered and eligible set on the server. If the total is missing, get it before offering global selection. Do not invent counts. Preserve individual selection while the range cannot be determined.
4. Book the row click for the main action. Interact with the checkbox or associated label cannot open the row. Ensure accessible names, focus, keyboard, tap and relevant count ads as per WCAG 2.2 AA.

### Selection appearance

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Visual checkbox | 20px | 20px | 18px |
| Minimum column width | 48px | 48px | 48px |
| Alignment | Center | Center | Center |
| Partial | Lucide Minus 14px | Lucide Minus 14px | Lucide Minus 14px |
| Selected row | surface-selected | surface-selected | surface-selected |

Preserve [checkbox rules](controls.md) and touch targets. Use background color as a selection booster.

### Batch Actions Toolbar

| Property | Default |
|---|---|
| Display | As long as there is selection for batch actions, above the table, instead of conventional toolbar |
| Surface | surface-secondary, 1px, 8px radius and shadowless |
| Padding | Horizontal 16px and vertical 8px |
| Interval between actions | 8px |
| Count | Plus Jakarta Sans 14px, weight 500 |
| Buttons | Ghost, with semantic red in destructive actions |
| Transition | 150ms Fade, respecting reduced motion |

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Count and Clear Selection | Visible | Visible | Visible |
| Directly visible actions | Up to 1 | Up to 2 | Up to 4 |
| Surplus | Bottom sheet | Dropdown Menu | Dropdown Menu |

Preserve search values and filters when switching the bars. When removing the contextual bar, keep focus on an available control.

### Persistence

| Event | Behavior |
|---|---|
| Page change, amount per page, sorting or width | Preserve by ID |
| Change of applied filters or new search | Clear selection, including global |
| Drafting or cancellation | Preserve |
| Success | Remove from selection only processed records successfully |
| Partial failure | Keep failed records selected |

### Classification and execution

| Level | Resources |
|---|---|
| Required | Counting and identification of partial selection |
| Recommended | Contextual Toolbar |
| Allowed | Explicit global selection |
| Conditional | Shift + click for intervals when there is stable order and alternative by keyboard and tap |
| Prohibited by default | Automatic selection, global silent selection, capsule decorative floating bar, category colored checkboxes and animated scale |

Before a destructive action, please inform how many records will be affected and apply the [confirmation levels](confirmations.md). Block duplicate submissions during processing. Report amounts of successes and failures, identify failures and offer a new attempt only for pending records.

## Implementation

1. Preserve the table semantic structure. Identify the table and associate headers to cells with th and scope or explicit associations for complex headers. In shadcn/ui projects follow [composition](preferences.md) rules.
2. If only one button or link in the cell is interactive, apply hover to the control. Preserve visible focus and keyboard operation. Make sure fixed elements do not cover content or focus with zoom and small screens.
3. Reuse the project tokens on both themes and the [area density](profiles.md). Preserve the [loading](loading.md), [error](errors.md) and [lack of data](empty-states.md) states.
