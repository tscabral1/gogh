# Date, time and duration fields

Apply to all profiles and widths, unless explicitly selected otherwise. Register exceptions in the approved scope. Confirm the purpose and regional configuration if there is no data required. Do not deduce the project language by the language of the conversation.

## Choose by purpose

| Purpose | Component |
|---|---|
| Date of birth | Manual entry with mask |
| Document dates | Manual entry with mask |
| Historical dates | Manual entry with mask |
| Appointments | Manual entry and calendar |
| Reservations | Calendar with manual input |
| Due dates | Manual entry and calendar |
| Period filters | Date Range Picker |
| Travel intervals | Date Range Picker |
| Selection of month and year | Month Picker |
| Year only | Year Picker |

## Appearance

| Property | Default |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 16px (1rem) |
| Weight | 400 |
| Full date in Brazilian Portuguese | DD/MM/YYYY |
| Calendar opening icon | Lucide CalendarDays |
| Icon position | Right in left-to-right layouts |
| Icon size | 16px |
| Label | Floating above the field with a notch while mask is visible |
| Border and rounding | Similar to inputs, 1px and radius-md |

1. Use the locale’s date order and separators. Request only the precision needed. Do not require a day if the field asks only month and year. Allow typing and paste. Insert the tabs during typing without preventing deleting, editing or replacing snippets.
2. Validate day, month, year and leap years. Apply the same minimum and maximum project dates to typing, pasting and selection. In ranges, validate both extremes and preserve values if the end comes before the start. Do not change extremes or set dates silently. Follow [error policy](errors.md).
3. Do not fill in today without functional justification. Allow to clear optional fields. Avoid forcing to navigate for decades to inform old dates.
4. Use the calendar icon only if there is a calendar open action. Preserve the accessible name of the field and button, focus, keyboard navigation, [touch targets and labels](controls.md). Keep the state synchronized between input and selector.
5. Apply the approved Gogh tokens and components. Follow [order of selection of components](preferences.md). Do not add libraries without explicit authorization.

## Calendar

Start with your phone. From 768px use tablet and from 1024px use desktop. Unless you choose otherwise, apply the tables below.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Surface | Bottom sheet | Popover | Popover |
| Months visible for single date | 1 | 1 | 1 |
| Months visible for interval | 1 | 1 | 2 |
| Day cell size | 40px | 36px | 32px |
| Internal Padding | 12px | 16px | 16px |
| Space between weeks | 4px | 4px | 4px |
| Day font size | 14px | 14px | 14px |
| Month and year font size | 16px | 16px | 16px |

| Element | Appearance |
|---|---|
| Background | surface-dropdown |
| Common day | text-body |
| Current day | 1px edge and weight 600 |
| Selected day | Primary background and primary-foreground text |
| Inside the selected range | surface-selected |
| Start and end of interval | Same style of the selected day |
| Day unavailable | text-disabled |
| Other month's day | text-helper |
| Hover | surface-hover |

### Available space

1. Distinguish the visible day cell from its interactive target. Reserve seven columns with no overlap. Each target must be at least 48px wide and tall for touch or 44px for precise pointers. A touch week needs 336px before padding. A calendar popover may exceed 320px only to fit the grid and required spacing.
2. Subtract safe margins, borders, and the gap between months from the available width. Reduce horizontal padding in 4px steps as needed. If two months cannot fit, show one navigable month and preserve the range. Never shrink targets or clip focus indicators.
3. If one month still cannot fit, use accessible manual input. Provide separate start and end fields for ranges. Preserve values, direct month and year access, restrictions, and confirmation. Recheck after resize or zoom. Respect [surface limits](surfaces.md).

### Navigation and confirmation

- Follow the first day of the week of the configured region. Allow to choose month and year directly. Use Lucide ChevronLeft and ChevronRight on navigation, with accessible names. Do not animate the month slip.
- Do not give different color to weekends without functional justification. Distinguish today, focus and selection. Do not select today automatically. Preserve the selection indication during hover and navigation.
- When choosing a valid simple date, apply and close. For ranges, keep the draft separate from the confirmed value. Only apply and close after two valid dates in order and explicit confirmation. Cancel or press Escape discards the draft and preserves the previous selection.
- Keep visible focus and functional keyboard. Allow you to navigate through the days with arrows and activate with Enter or Space. Identify dates, unavailability and selection in an accessible way. Restore focus when closing.

## Time and durations

Unless the user explicitly chooses otherwise, follow the three tables. Differentiate one hour of the day, an interval between two times and an elapsed duration.

| Purpose | Component |
|---|---|
| Single time | Manual entry with mask |
| Appointments | Time Picker with manual input |
| Reservations | Selection of available times |
| Business hours | Two time fields |
| Time interval | ♪ Time Range Picker ♪ |
| Date and time | Date Picker and Time Picker integrated |
| Duration | Specific length field |

| Property | Default |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 16px (1rem) |
| Weight | 400 |
| Brazilian format | HH:mm in 24 hours |
| Icon | Lucide Clock |
| Icon position | Right in left-to-right layouts |
| Icon size | 16px |
| Label | Floating above the field with a notch |
| Border and rounding | Like input, 1px and radius-md |

| Selector | Mobile | Tablet | Desktop |
|---|---|---|---|
| Surface | Bottom sheet | Popover | Popover |
| Selection | Columns of hours and minutes | Columns of hours and minutes | Columns of hours and minutes |
| Visual height of option | 48px | 44px | 40px |
| Default Minute Step | 5 minutes | 5 minutes | 5 minutes |

1. Adapt the view to the project region. In Brazil, use 00:00 to 23:59. Include seconds only when needed. Enter separators automatically. Do not fill in the current time.
2. Accept one minute typing accuracy, unless you have a functional restriction. Preserve 09:07 when reopening the selector without rounding. Show only times available in reservations. Do not deduce windows, intervals or scheduling rules by the selector's step. If these rules are necessary and unknown, ask.
3. Allow longer than 24 hours. Do not apply the clock time limit to the duration. Validate minutes and seconds from 00 to 59. Preserve invalid entries to [correction](errors.md). If the end is prior to the start, confirm the project rule for periods running through meia-noite.
4. When canceling or pressing Escape, discard the draft and preserve all confirmed values, including date or extremes of a break. Do not apply the immediate confirmation of a simple date to a set of date and time still in editing.
5. Use [minimum areas and the approved focus](controls.md), including in 40px columns. Identify columns and values selected in an accessible way, allow keyboard operation and return focus when closing. Avoid interactive analog clocks and circular selectors.
