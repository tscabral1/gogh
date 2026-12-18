# Controls and interaction

Use viewport width to select visual sizes and input capability to select target sizes. Density does not affect either decision. All dimensions are in CSS pixels. Follow [mobile-first breakpoints](profiles.md).

## Button hierarchy and variants

Apply to all themes and widths, except [explicit exception](restrictions.md). Preserve typography, dimensions, corner radii, interaction states and approved touch targets.

| shadcn/ui Variant | Appearance | Function |
|---|---|---|
| `default` | Solid background | Main Action |
| `outline` | Transparent with 1px border | Secondary action |
| `secondary` | Subtle neutral background | Supporting action |
| `ghost` | Transparent without border | Discreet actions and tools |
| `destructive` | Semantic red | Destructive action |
| `link` | Link Appearance | Discreet textual action |

In Gogh tables, “secondary button” and the `secondary` interaction and shadow identifier correspond to `outline` variant of shadcn/ui. Do not apply these rules to the `secondary` complementary variant by name coincidence.

- **Allowed by default** — use at most one primary action per interaction context. Use objective labels with action verbs. Add an icon when easy to understand. Book buttons only with icon for conventional and recognizable actions and follow [accessible iconography](icons.md).
- **Conditional** — follow the positioning table for total width on mobile forms, fix buttons when the action needs to remain accessible and group only directly related actions.
- **Forbidden by default** — competing primary actions, gradients, glow, decorative shadows, pills outside of approved exceptions, indiscriminate decorative icons, automatic arrows, scale animations, displacement or glow, decorative all caps and distinct colors without semantic meaning.

For destructive actions, follow the [confirmation levels](confirmations.md). The visual variant does not change the level.

## Button placement and grouping

Unless the user explicitly chooses otherwise, start with the mobile layout and use the tablet and desktop column from 768px. In horizontal streams, start and end follow the reading direction. In left-to-right layouts, start is left and end is right. In RTL, mirror the horizontal layout and preserve the vertical order.

| Background | Mobile | Tablet and desktop |
|---|---|---|
| Simple form | Primary in total width | Primary at start |
| Two-action form | Primary above secondary | Secondary before primary |
| Common Confirmation Dialog | Primary above secondary | Group aligned to end |
| Destructive dialog | Cancel above Delete | Cancel before Delete |
| Registration steps | Back at the beginning and Next at the end | Same layout |
| Toolbar | Visible priority actions | Grouping by function |

Use the most specific line. In destructive dialogs, keep the initial focus on the safe alternative and follow [confirmation policy](confirmations.md).

| Spacing | Reference measure | Token |
|---|---|---|
| Side-by-side related buttons | 8px | space-2 |
| Stacked buttons | 12px | space-3 |
| Different action groups | 16px | space-4 |
| Last field and group of buttons | 24px | space-6 |

- Stack when space is missing, including zoom or long labels. Use the vertical range instead of adding the two ranges. Avoid overly pushing off related actions.
- Keep the same height between group buttons. Allow line breaking and joint growth. Never truncate important labels.
- Preserve the logical order of reading and browsing by keyboard in each layout. Check Tab and Shift+Tab after reorganizing the group. Do not use positive tabindex.
- Avoid more than three actions directly visible in dialogs. Keep essentials visible without hiding them in menus.

## Toolbar

Use for direct access to related tools. Apply these rules unless the user requests an [explicit exception](restrictions.md). Use Toolbar semantics only with at least three related controls. For one or two actions, keep common buttons.

| Background | Default |
|---|---|
| Landing pages and institutional sites | Prohibited |
| Conventional forms | Discouraged |
| Dashboards | Allowed |
| Data tables | Recommended when needed |
| File managers, text editors or charts, worksheets and professional applications | Recommended |

| Property | Default value |
|---|---|
| Typography | Plus Jakarta Sans, 14px, weight 500 |
| Lucide Icons | 20px isolated or 16px next to text |
| Spacing | 8px between icon and text, 8px between controls and 16px between groups |
| Padding bar | 12px on the sides and 8px vertically |
| Controls | Ghost with 4px radius, Toolbar specific |
| Surface | Match the main surface background, 1px bottom border, no shadow |
| Vertical separator | 1px width by 20px height |

| Device | Visual height of controls | Other equity | Organization | Horizontal scroll |
|---|---|---|---|---|
| Mobile | 48px | Bottom sheet | Compact | Avoid |
| Tablet | 44px | Dropdown Menu | Adaptive | Avoid |
| Desktop | 40px | Dropdown Menu | Complete | Forbidden by default |

Keep priority and frequent actions visible across all widths. Preserve targets from at least 48px to touch and 44px to precise pointer. When missing space, group secondary actions into “More actions” as [surfaces](surfaces.md). Preserve all features and focus when resizing.

| Classification | Resources |
|---|---|
| Recommended | Functional grouping, buttons tooltips only with icon and active tool indication |
| Allowed | Separators between distinct groups and menu for surplus shares |
| Conditional | Fixed bar during scrolling or floating contextual when task requires continuous or local access |
| Prohibited by default | Borders on all buttons, permanent individual colored backgrounds, decorative multicolored icons, decorative floating capsule, glassmorphism, gradients, decorative shadows and animated sliders |

1. Give the bar and icon button a name. Enter the selected tool with neutral background, visual signal beyond the appropriate color and semantic status, such as aria-pressed for alternation buttons.
2. Use role="toolbar" with a Tab stop. Tab and Shift + Tab come and go. Use the arrow keys of the bar axis to navigate between the controls. Preserve visible focus and normal operation of the controls.
3. Avoid text fields in the bar. If indispensable, include only one at the end and preserve arrow keys for editing the text.
4. Avoid covering content or focus with fixed or floating bars. Check zoom, keyboard and [accessibility](accessibility.md) as WCAG 2.2 AA.

## Disabled buttons

Except for explicit exception, use the tokens below with Neutral in all variants, including destructive. Keep 100% opacity on the button and content.

| Property | Light theme | Dark theme |
|---|---|---|
| Background | neutral-50 | neutral-800 |
| Text and icon | neutral-500 | neutral-400 |
| Existing border | neutral-200 | neutral-700 |

- Preserve the transparent `ghost` and `link` background. Check the contrast on the actual surface and apply the [context text](themes.md) settings. Do not create a border where there was no one.
- Use not-allowed cursor. Suppress hover, press effects and animations. Prefer disabled on native buttons. If you need aria-disabled="true", block the action also in the mouse, touch, and keyboard handlers, including the implicit upload. Preserve visible focus when applicable.
- If the reason is not evident, explain it in visible text associated with the control. Do not depend only on tooltip.
- Differentiate unavailability, read-only and [loading](loading.md). During upload, block duplicates and maintain progress feedback.
- Avoid disabling upload only because there are incomplete or invalid fields. Allow the attempt and use [validation](errors.md) to guide the correction before sending data. Preserve [critical confirmation](confirmations.md) conditions.

## Toggle and Toggle Group

Use these rules for tools and display modes, save [explicit exception](restrictions.md). For form data, follow the selection tables below.

| Task | Component |
|---|---|
| Activate bold or italic alone | Toggle |
| Combine text formatting | Multiple Toggle Group |
| Alignment, list or grid, graph period | Single Toggle Group |
| Permanent Preferences of immediate effect | Switch |
| Exclusive choice in form | Radio Group for few options |
| Multiple choice in form | Checkbox Group for few options |
| Navigation between content sections | Tabs |

| Property | Default |
|---|---|
| Text | Plus Jakarta Sans, 14px, weight 500 |
| Lucide | 20px isolated, 16px next to the text, 8px gap |
| Horizontal Padding | 12px |
| Ranges | 4px in group, 8px among independent tools in Toolbar |
| Control | Ghost, 4px radius, no border or shadow by default |
| Transition | 150ms for colors, respecting reduced motion |

| Status | Background | Text and icon |
|---|---|---|
| Idle | Transparent | text-secondary |
| Hover inactive | surface-hover | text-body |
| Active, including with hover | surface-selected | text-heading |
| Focus | Preserve Status | Outline of focus approved |
| Disabled | Transparent | text-disabled |

| Device | Visual height and minimum width | Maximum recommended | Guidance |
|---|---|---|---|
| Mobile | 48px | 3 | Horizontal |
| Tablet | 44px | 5 | Horizontal |
| Desktop | 40px | 5 | Horizontal |

Keep individual interactive areas from at least 48px to touch and 44px to precise pointer. If you exceed the limit or lack space, use task-compliant selection, preserving values and multiplicity.

| Classification | Resources |
|---|---|
| Recommended | Active neutral background, target text and button tooltip only with icon |
| Allowed | Functional Icons |
| Conditional | Variant with border when needed to recognize control |
| Prohibited by default | Capsules, animated slider, gradients, internal or external shadows, scale and color different by option |

1. Declare single or multiple selection and if the group is required. If required, preserve the last selection when trying to remove it. Allow replacing it in a single action. If optional, accept the empty group.
2. Give the group and each button a name. Keep the label stable. Use aria-pressed and a visual signal beyond color, as a persistent internal contour on the active. Do not confuse this signal with focus.
3. Allow Enter and Space, keyboard navigation according to the component and visible focus. Block disabled actions. Preserve [WCAG 2.2 AA](accessibility.md).

## Selection component choice

Unless you choose the user explicitly, apply the first line compatible with the corresponding table. Prioritize official accessible components of shadcn/ui and the approved base. Preserve labels, keyboard navigation, touch targets and behaviors defined for each control.

### Single selection and individual controls

| Situation | Component |
|---|---|
| Accepted terms or consent | Checkbox |
| Configuration on or off with immediate effect | Switch |
| Dynamic or Remote List | Combobox with search |
| 2 mutually exclusive options | Radio Group |
| 3 to 5 options | Radio Group |
| 6 to 10 options | Select |
| More than 10 options | Combobox with search |

### Multiple selection

| Situation | Component |
|---|---|
| Dynamic or Remote List | Multiselect with Search |
| 2 to 5 options | Checkbox Group |
| 6 to 10 options | Multiselect without search |
| More than 10 options | Multiselect with Search |

- For dynamic or remote lists, keep searching even when few items are available. In static lists, count the set of options before filtering. Do not change the component while the person type.
- Never assume consent. Do not preselect the first option without functional justification. Do not use switch if the change depends on later confirmation or checkboxes for mutually exclusive choices.
- Keep the options of the small groups listed in the tables visible. Do not replace controls with decorative clickable cards. Avoid indiscriminate emojis, flags and decorative icons in the options.
- For multiselect, use the multiple selection of the official Combobox when compatible, with or without search according to the table. Follow the origin policy of the components. If you miss a decision needed for a case without matching, ask only for it.

## Single-select field

Unless explicitly chosen otherwise, use the shadcn/ui accessible Select with the approved base. Avoid the operating system selector when the custom alternative is accessible. If there is a barrier, follow [informed exception](accessibility.md). The list belongs to the field at all widths.

| Field property | Value |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 16px (1rem) |
| Weight | 400 |
| Label | Notched floating label |
| Icon on the right | Lucide ChevronDown |
| Icon size | 16px |
| Horizontal Padding | 12px (space-3) |
| Border and rounding | Like input, 1px and radius-md |

| List of options | Mobile | Tablet | Desktop |
|---|---|---|---|
| Minimum visual height per option | 48px | 44px | 40px |
| Maximum visible options | 6 | 8 | 10 |
| Horizontal Padding by Option | 12px | 12px | 12px |
| Internal Padding of the list | 4px | 4px | 4px |
| Distance from field | 4px | 4px | 4px |
| Width in relation to the field | 100% | 100% | 100% |

| Element | Appearance |
|---|---|
| List Background | surface-dropdown |
| Border | 1px |
| Rounding | radius-lg |
| Lift | shadow-md |
| Options text | 14px, weight 400 |
| Selected option | surface-selected, weight 500 |
| Selection indicator | Check from Lucide, 16px on the right |
| Hover | surface-hover |
| Option disabled | text-disabled |

1. Open below by default. Open above when there is no space below. If no side is left of the list, use the side with more space and scroll internally. Never cover the field. In Base UI, use alignItemWithTrigger=false and sideOffset=4 on the positioner. Consider the view area, including with virtual keyboard.
2. Limit only the visible height. Keep all scroll-accessible options. Preserve minimal touch-up 48px targets and precise hand 44px. Reduce the visible amount before reducing targets.
3. Do not select the first option automatically. Distinguished browsing and selection highlight confirmed. Allow you to locate by initial letters, navigate with arrows, and confirm with Enter or Space. Escape cancels without changing the previous choice. Preserve the accessible focus and ignore disabled options in the confirmation.
4. Offer an accessible wipe action in optional fields. Update the floating label after clearing. Do not enter partitions between all options. Do not rotate ChevronDown or add decorative animations.

## Multiselect with chips and summary

Unless the user explicitly chooses otherwise, keep the floating label with clipping and show the selections in a line of chips. Use the space available after booking the search, opening and cleaning of the field when applicable. Limits are maximum, not mandatory quantities.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Displayed Chips | 1 | 2 | 3 |
| Visual height | 24px | 24px | 24px |
| Chip spacing | 4px | 4px | 4px |
| Horizontal Padding | 8px | 8px | 8px |
| Text size | 12px | 12px | 12px |
| Remove Icon | 14px | 14px | 14px |

| Element | Appearance |
|---|---|
| Background | surface-secondary |
| Text | text-body |
| Weight | 500 |
| Rounding | 4px (radius-sm) |
| Border | None |
| Shadow | None |
| Remove Icon | Lucide X |

1. Display the largest number of chips that fit to the limit, reserving space for `+N`, where N is the total of hidden selections. Omit the summary if N is zero. If no chip fits, only display the summary and keep all selections accessible in the list. Recalculate when resizing, zoom, font or selection. Avoid indiscriminate vertical growth, multicolored pills and chips.
2. Keep the list open when dialing or unchecking. Display a checkbox by option. In a listbox, use the option itself as target and expose your selection status. Visual checkbox should not create another interactive control within the option.
3. Allow individual keyboard browsing and removal, including by the list. Make full cleaning available when applicable. Identify each removal action by the option name and preserve logical focus after removing.
4. The 24px chip is not the touch area. Ensure touch-up 48px targets or precise pointer 44px without overlap. If there is no space for these targets, skip X and keep individual removal from the list.

## Appearance and interaction of checkboxes and radio buttons

Use these rules on all profiles, unless you choose explicitly otherwise. For these controls, the specific measures of the indicator, label and range prevail over generic icon rules, labels and density.

| Property | Checkbox | Radio button |
|---|---|---|
| Mobile and tablet | 20px | 20px |
| Desktop | 18px | 18px |
| Border | 1px | 1px |
| Rounding | 4px (radius-sm) | Circular (radius-full) |
| Selected indicator | Lucide Check | Internal circle |
| Indicator size | 14px | 8px |
| Distance from label | 8px | 8px |
| Label Plus Jakarta Sans | 14px, weight 400 | 14px, weight 400 |

| Status | Light theme | Dark theme |
|---|---|---|
| Unscheduled background | White (#FFFFFF) | neutral-900 |
| Unmarked edge | neutral-500 | neutral-400 |
| Borders on hover | neutral-600 | neutral-300 |
| Selected background from checkbox | neutral-900 | neutral-50 |
| Check | White (#FFFFFF) | neutral-900 |
| Internal radio circle | neutral-900 | neutral-50 |
| Background disabled | neutral-100 | neutral-800 |

- Only replace the highlighted filler when the user has set it for these controls. Check the contrast of the indicator in both themes. Preserve the distinction between states even when disabled.
- Make the entire label clickable. Ensure targets of at least 48 × 48px with a touch or 44 × 44px with a precise pointer. Line the auxiliary description below the beginning of the label text.
- Stack the options by default. Allow a horizontal line only for up to three short options with enough space. Do not wrap each option in card, box or decorative edge.
- Preserve focus and native keyboard. Support the undetermined checkbox and expose its state to assistive technologies. In native HTML, use the undetermined checkbox property.
- Use discrete 150ms transitions for state change, with immediate focus and reduced motion as [movement policy](motion.md). No shadows, glow or scaling animations.

## Switches

Use only for immediate effect settings. Do not use for consents, confirmations or destructive actions. Respect the user's explicit choices in the approved scope.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Track width | 44px | 44px | 40px |
| Track height | 24px | 24px | 22px |
| Circle diameter | 20px | 20px | 18px |
| Internal spacing | 2px | 2px | 2px |
| Distance from label | 12px | 12px | 12px |
| Label size | 14px | 14px | 14px |
| Weight of label | 400 | 400 | 400 |

| Element | Light theme | Dark theme |
|---|---|---|
| Track off | neutral-500 | neutral-500 |
| Track on | neutral-900 | neutral-50 |
| Circle Off | White (#FFFFFF) | neutral-950 |
| Circle connected | White (#FFFFFF) | neutral-900 |
| Track disabled | neutral-200 | neutral-700 |
| Circle disabled | neutral-400 | neutral-500 |

| Background | Left-to-right layout |
|---|---|
| Settings and preferences | Label on the left and switch on the right |
| Forms | Switch on the left and label on the right |
| Settings Lists | Line up the switches vertically to the right |
| Auxiliary description | Below the label |

- Keep the label text fixed and clickable. Associate the description to the control. Display the state on or off to assistive technologies. Allow to switch with Space and preserve focus. Ensure the full target of 48px for touch or 44px for precise pointer.
- Update the state immediately. If the operation fails, restore the last confirmed state and report the error as [error policy](errors.md). Preserve the position of the circle corresponding to the state even when disabled.
- Differentiate the states by the color and position of the circle. Move it horizontally in 150ms with ease-in-out. Respect reduced motion. Do not use shadows, gradients, glow, elastic effects, icons, emojis or text within the rail.
- Use the highlight color only if explicitly authorized for the switch. Check the contrast on the actual surface and follow [informed exception](accessibility.md) if necessary.

## Labels by component

Unless explicitly chosen otherwise, identify the control function and apply the corresponding line. Keep a name accessible in all states.

| Component | Default Label |
|---|---|
| Simple text | Floating |
| Email | Floating |
| Password | Floating |
| Telephone | Floating |
| Number | Floating |
| Monetary values | Floating |
| URL | Floating |
| Textarea | Floating |
| Select | Floating |
| Multiselect | Floating |
| Autocomplete | Floating |
| Date and time | Always raised with a visible mask |
| Standalone search | Placeholder and persistent accessible name |
| Checkbox | Side |
| Radio button | Side |
| Switch | Side |
| File uploads | Fixed top |
| Slider | Fixed top |
| Rich Text Editor | Fixed top |

- If the mask remains visible, keep the label high in the same blank and focusless clipping. This rule prevails over floating behavior. For date and time without mask visible, follow the type of control used.
- In the empty and focusless textarea, place the label on top at the beginning of the line according to the direction of reading.
- In select, multiselect and autocomplete, consider the focus of the composite control, the typed text and the actual selection. Keep the label high while there is some selection, even if the internal search is empty.
- In monetary fields, make room for the currency symbol without overlaying the label or value.
- In the independent search, display the placeholder while the field is empty. Associate an accessible name that persists after typing, for example by a visually hidden label. Do not use the placeholder as the only name.
- Do not force fluctuation on incompatible controls. If there is no approved alternative, please refer to the user.

## Notched floating labels

In bordered text fields, use the behavior of Google's outlined fields, unless the user explicitly chooses otherwise. Keep the typography, colors, corner radii and dimensions of Gogh. The reference defines the label behavior.

This specific pattern prevails over the generic label size. Use Plus Jakarta Sans, weight 500 in both positions. Inside, use 16px (1rem). On the edge, use 12px (0.75rem). Reserve 4px on each side of the raised text for the clipping.

| Status | Label position | Upper edge |
|---|---|---|
| Empty without focus | Inside the field, at the beginning of the line | Continuous |
| Focused, even empty | Reduced and centralized on the top edge | Cut under label |
| With value, even without focus | Remains reduced on the edge | Keep the clipping |

1. Use a single label that is visible and associated with the control. In HTML, link label and field by for and id. Preserve the accessible name in both positions. Placeholder does not replace the label and cannot override it.
2. Use the focus **or** the presence of value to raise the label. Check the actual value from the first rendering, including for restored data, auto-fill, pasting, programmatic changes and zero number. The validity of the field does not determine the position.
3. If the user deletes the content during editing, keep the label high until you lose focus. Only return to the inside and close the clipping when the field is empty and focusless.
4. Adjust the cut-off to the width of the rendered label. Do not let lines cross the text. Check zoom, RTL and both themes. Preserve the touch area and save space to avoid collisions with neighboring content, messages and fields.
5. Only animate the position and size of the 150ms (motion-normal) label with ease-in-out (ease-state) in both directions. Do not change the height of the field, do not move the form and do not use glow, shadow or decorative scale. The focus indicator remains immediate. With reduced motion, use 0ms. Follow [movement policy](motion.md).
6. Show the fill example only with the empty field and the already floating label. Hide it before the downside of the label and once there is value.

## Search by context

Use these patterns unless explicitly instructed otherwise. Independent search keeps persistent accessible name even with hidden placeholder. For icons, use the approved library in the project. The names below are from Lucide.

| Property | Default |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 16px (1rem) |
| Weight | 400 |
| Initial icon | Search to the left in left-to-right layouts |
| Clear action | X to the right in left-to-right layouts |
| Size of both icons | 16px |
| Horizontal Padding | 12px (space-3) |
| Interval between icon and text | 8px (space-2) |
| Borders and rounding | Similar to inputs, 1px and radius-md |
| Default Placeholder | Search... |

| Background | Trigger |
|---|---|
| Local list | XO |
| Local table | XO |
| Remote suggestions | After 300ms without typing |
| Remote search in extensive set | Enter or search button |
| Global application search | Follow the project configuration. If missing, ask. |
| Public search for products | Suggestions after 300ms without typing |

1. Use contextual placeholder when possible, such as “Searching for customers...” or “Searching for products...”. Preserve the approved height and touch targets. Keep Search visible. Show a single X button with accessible name “Clean Search” only when there is content. When cleaning, return focus to the field.
2. Allow to scroll through suggestions on the keyboard. With the list open, Escape closes the list and preserves the text. With the list closed and content, Escape cleans. Consume the event only when performing one of these actions, while avoiding closing the dialog containing the search.
3. Restart 300ms waiting for each change in remote suggestions. This wait does not trigger the full search in extensive sets. Cancel obsolete queries, discard delayed answers and preserve text during loading. When cleaning, cancel timers and pending suggestions. Follow [loading](loading.md) and [search without results](empty-states.md) rules.
4. Do not display fictitious shortcuts. Do not use pill, decorative shadow or gradient. Do not expand or move the field when you are focused.

## Search suggestions and autocomplete

Unless the user explicitly chooses otherwise, use the table from the smallest width. Tablet starts at 768px and desktop at 1024px.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Maximum suggestions | 5 | 6 | 8 |
| Minimum visual height per item | 48px | 44px | 40px |
| Horizontal Padding | 12px | 12px | 12px |
| Space between icon and text | 8px | 8px | 8px |
| Functional icon | 16px | 16px | 16px |
| Distance from field | 4px | 4px | 4px |
| List width | 100% of the field | 100% of the field | 100% of the field |

| Element | Appearance |
|---|---|
| Background | surface-dropdown |
| Border | 1px |
| Rounding | radius-lg, as dropdown |
| Lift | shadow-md, as dropdown |
| Main text | 14px, weight 400 |
| Complementary text | 12px, weight 400 |
| Corresponding Excerpt | Weight 600, no colored background |
| Hover | surface-hover |
| Selected Item | surface-selected |

1. For remote suggestions, wait for two characters and the 300ms pause. Below this minimum, cancel the query and close the list. Do not impose the minimum on local filtering or full search.
2. Show only relevant suggestions. Remove duplicates before applying the limit. Reduce the amount as high as really available, considering virtual keyboard, text break and 48px targets with touch or 44px with precise pointer. Do not shrink targets to fit more options.
3. Open without autoselect. Use up and down arrow keys to scroll through options. Keep focus on the field and enter the active option in an accessible way. Enter only confirms the highlighted option. Without highlight, preserve the send behavior of the search.
4. Close when clicking outside or pressing Escape. Preserve the query when closing and prevent pending replies from reopening the list. Follow the Escape order set in the search.
5. Do not separate all items with partitions or add decorative icons to each line. Images, badges and avatars require functional need. Do not display recent or popular searches without explicit authorization.

## Multiline text (textarea)

Unless the user explicitly chooses otherwise, use the purpose of the field at all widths. If no line applies, ask for the initial and maximum heights in lines.

| Use | Identifier | Initial lines | Automatic limit |
|---|---|---|---|
| Short comments | comment | 2 | 6 |
| Biographies | bio | 3 | 8 |
| Descriptions | description | 4 | 12 |
| Remarks | notes | 4 | 12 |
| Contact messages | contact | 5 | 15 |
| Long texts | long | 8 | 20 |
| Messages composition in chats | chat | 1 | 6 |

| Property | Value |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 16px (1rem) |
| Weight | 400 |
| Line height | 1.5 |
| Horizontal Padding | 12px (space-3) |
| Vertical Padding | 12px (space-3) |
| Width | 100% container including borders and padding |
| Borders and rounding | Similar to inputs, 1px and radius-md |

- Count visual lines, including those generated by text break. Grow with typing and pasting. Recalculate when loading values, resizing and deleting content. Reduce to the initial height, respecting manual adjustment. Some padding and bordering to lines. Height limit does not limit characters.
- Enable internal scrolling only when the content exceeds the available height. Respect the space with open virtual keyboard. Preserve the cursor position, page selection and stability.
- Allow manual vertical resizing only on desktop (from 1024px). Never allow horizontal resizing. Do not animate height. Do not use monospace font without explicit authorization.
- Preserve the floating label with notch. Focus alone does not change height. Keep [counter](errors.md), help and errors out of the editable area.

## Visual dimensions

| Control | Identifier | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| Small button | button-sm | 40 | 36 | 32 |
| Default button | button | 48 | 44 | 40 |
| Big button | button-lg | 56 | 52 | 48 |
| Default input | input | 48 | 44 | 40 |
| Select | select | 48 | 44 | 40 |
| Search field | search | 48 | 44 | 40 |
| Checkbox | checkbox | 20 | 20 | 18 |
| Radio | radio | 20 | 20 | 18 |
| Action icon | action-icon | 20 | 20 | 20 |
| Menu item | menu-item | 48 | 44 | 40 |

In textual controls, use the measurements as min-height of the visual surface. Allow zooming, line breaking and content. For checkboxing, radio and icon, use the measurement in both visual dimensions.

## Minimum interactive area

- Available touch, including on a laptop with mouse and touchscreen — 48 × 48px.
- Precise pointer without touch — 44 × 44px, except links inserted in body text.

Detect the touch capability regardless of the width. If available, match any-pointer: coarse with navigator.maxTouchPoints. In doubt, preserve 48px. Never reduce visual control to fit at the minimum target.

Save space in the flow to the full target without overlapping. The additional area needs to respond to activation. An inert shell does not count. Use, for example, a native button with internal visual surface and a label associated with checkbox or radio. In native fields keep the entire area of functional interaction. Do not annihilate interactive controls.

Ensure access via the keyboard and an alternative to hover. Check the edges of the targets, click on the labels and no collisions after reorganizing the interface.

## Hover by component

| Component | Identifier | Effect |
|---|---|---|
| Primary button | primary | Background |
| Destructive button | destructive | Background |
| Secondary button | secondary | Background and border |
| Ghost button | ghost | Background |
| Navigation link or breadcrumb | link | Underline |
| Clickable Card | card | Border |
| Information card | info | None |
| Interactive table row | row | Background |
| Menu item | menu | Background |
| Actionable icon | icon | Color |
| Entry field | input | Border |
| Control disabled | disabled | None |

Start without hover. Enable it only when there is real support. Links in paragraphs remain underlined even without hover, as [text hierarchy](themes.md). Change only the colors specified in a subtle way, using state-approved tokens. Do not change typographical weight, dimensions, position or flow. When there is border, preserve your thickness. See [effect restrictions](restrictions.md).

In actionables, use pointer cursor and immediate feedback at :active, including by touch, without decreasing the component. Pressing prevails over hover. Use only the approved token for the state property pressed. If you miss this decision, ask. Preserve the edit cursor in text fields. In disabled, use not-allowed, suppress interaction effects and prevent action, including with aria-disabled. ARIA attributes alone do not block events.

Use [Colors approved by theme](themes.md). If you lack a value required for the variant or state, ask. Use [durations and curves approved](motion.md). Keep focus indication independent of the other states.

## Focus and keyboard

In all profiles, use a single solid 2px contour, away 2px, following the corners of the component. Requires a minimum 3:1 contrast between the same pixels in the states with and without focus. Check all backgrounds and themes. Use [border policy](borders.md)'s semantic color `--color-focus`. Preserve visibility with the highlighted color of the system while the token is missing. Do not declare the contrast validated without measuring.

- Use :focus-visible to track the navigation by keyboard. Do not force the ring into buttons after common mouse click. Keep an indication during field editing, including after clicking.
- Do not remove the indicator without accessible replacement. Avoid duplicate rings, glow, gradient, decorative shadow and focus animations. Delete properties from the transition contour. Remove conflicting focus effects from the library without erasing structural shadows.
- Reserve space for the outline. Check for overflow cuts, overlays and fixed headers.
- Preserve the logical order of Tab and Shift+Tab. Avoid positive tabindex. Remove native controls disabled from the sequence with disabled. In compound controls, respect the keyboard pattern of the component and prevent improper activation.
- When opening a modal dialog, move the focus inside it and keep browsing there. When closing, return the focus to the trigger when appropriate. If it ceases to exist, move the focus to the next logical point of the flow.

### Focus CSS

```css
:root {
  --gogh-focus-width: 2px;
  --gogh-focus-offset: 2px;
}

:focus-visible,
:where(textarea, input:not([type]), input[type="text"], input[type="email"],
  input[type="search"], input[type="tel"], input[type="url"], input[type="number"],
  input[type="password"], [contenteditable]:not([contenteditable="false"])):focus {
  outline: var(--gogh-focus-width) solid var(--color-focus, Highlight);
  outline-offset: var(--gogh-focus-offset);
}
```
