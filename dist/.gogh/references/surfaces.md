# Overlays

Use the [mobile-first breakpoints](profiles.md). Apply the following standards unless explicitly instructed otherwise. Record the [exception](restrictions.md) only in the requested scope. Do not arbitrarily choose the size of the modal or drawer if the required variant is still undefined.

## Choosing for the task

| Purpose | Mobile | Tablet | Desktop |
|---|---|---|---|
| Simple Confirmation | Centered dialog | Dialog | Dialog |
| Destructive confirmation | Centered dialog | Dialog | Dialog |
| Short form | Bottom sheet | Modal | Modal |
| Extensive form | Dedicated page | Dedicated page | Dedicated page |
| Advanced filters | Bottom sheet | Drawer | Drawer |
| Record details | Fullscreen | Drawer | Drawer |
| Action Menu | Bottom sheet | Dropdown Menu | Dropdown Menu |
| Selection of options | Bottom sheet | Popover | Popover |
| Media View | Fullscreen | Modal | Modal |
| Side navigation | Drawer | Drawer | Sidebar |
| Auxiliary information | Bottom sheet | Popover | Popover |

The line “Select options” is for an independent selection surface. For an [Select field](controls.md), open the list next to the field including on your phone.

Prioritize dedicated pages for complex streams. By resizing, preserve data, selection, and context without duplicate controls.

## Limits

| Surface | Identifier | Maximum width |
|---|---|---|
| Confirmation dialog | dialog | 400px |
| Small Modal | modal-sm | 480px |
| Medium Modal | modal-md | 640px |
| Large Modal | modal-lg | 800px |
| Extralarge Modal | modal-xl | 960px |
| Default Drawer | drawer | 400px |
| Large Drawer | drawer-lg | 560px |
| Popover | popover | 320px |
| Tooltip | tooltip | 280px |

Exceeding width to the popover [calendar](dates.md). Save enough space for the targets of the days and apply the adaptation to narrow screens. Preserve the 320px limit on the other popovers.

On your phone, preserve at least 16px on each side of the centralized dialogs. Limit the height of the centralized modals to 85dvh. Bottom sheets occupy 100% of the available width and up to 90dvh of height. Respect secure areas and the virtual keyboard. Use a single internal scrolling region when needed and keep the main actions accessible.

## Behavior

- On modal surfaces, block the scrolling of the background and keep focus inside the surface. When closing, restore scrolling and [focus to the trigger](controls.md). Do not impose modal block to non-modal popovers.
- Allow to close by Escape. Allow you to click the overlay and drag the bottom sheet to close when there is no risk of losing data. Always offer an alternative to the gesture.
- Before discarding changes, piece [Level 2 confirmation](confirmations.md). To not stack modals, display confirmation on the same surface and preserve the draft. Cancel or press Escape in this confirmation returns to the edit. Discard only after confirmation.
- In case of error, keep the surface open and follow [error policy](errors.md).

## Tooltips

Unless you choose otherwise, apply the four tables. Prioritize a short text that adds useful information. Avoid redundant or indiscriminate tooltips.

| Situation | Treatment |
|---|---|
| Button exclusively with icon | Recommended Tooltip |
| Truncated text | Tooltip with full content |
| Existing keyboard shortcut | Tooltip allowed |
| Short supplementary information | Tooltip allowed |
| Self-explanatory text button | Dispensing tooltip |
| Essential instruction | Permanent auxiliary text |
| Interactive content | Popover |
| Extensive explanation | Popover or Help Panel |

| Property | Value |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 12px (0.75rem) |
| Weight | 500 |
| Line height | 1.5 |
| Horizontal Padding | 8px (space-2) |
| Vertical Padding | 4px (space-1) |
| Maximum width | 280px |
| Rounding | 4px (radius-sm) |
| Gap from trigger | 8px |
| Shadow | shadow-sm |
| Border | None |
| Indicator arrow | None |

| Element | Light theme | Dark theme |
|---|---|---|
| Background | neutral-900 | neutral-50 |
| Text | neutral-50 | neutral-900 |

| Event | Time |
|---|---|
| Initial hover wait | 400ms |
| Keyboard focus opening | XO, no wait |
| Entry | 150ms |
| Output | 150ms |
| Delay after leaving the trigger | 100ms |

1. Prioritize the position above. Reposition if necessary to keep the text inside the visible area without covering the trigger. Allow line wrap. When the explanation does not fit, use appropriate accessible help.
2. Use only opacity fade, no scale, bounce or displacement. With reduced motion, eliminate animation. Do not delay focus indicator.
3. Preserve the focus on the trigger. Escape the tooltip without closing the surface that contains it. Do not reopen until new interaction. Cancel pending opening if interaction ends before 400ms.
4. Allow to move the pointer to the tooltip, including slowly by the 8px gap. Protect the path and cancel the lock on entry. Keep open while there is a focus of keyboard or pointer on the trigger or tooltip, unless explicitly dispensed.
5. Use role="tooltip" and associate the description to the aria-describedby trigger, preserving the other references. Keep a standalone accessible name. Do not include links, buttons, fields or other focus items in the tooltip.
6. On touch screens, make available the necessary information by visible text or actionable help, without depending on hover or prolonged pressed states. Apply the surface rule to content that requires interaction.

## Popovers

Unless the user explicitly chooses otherwise, follow the tables below. The first identifies the component by the task. On the phone, preserve the adaptations to bottom sheet specified at the beginning of this document. Also preserve the specific rules of [calendars](dates.md), [selectors and suggestions](controls.md).

| Background | Component |
|---|---|
| Short supplementary information | Tooltip |
| Extensive supplementary information | Popover |
| Help with links | Popover |
| Additional simple [tables](tables.md) filters | Bottom sheet on mobile and popover on tablet and desktop |
| Other simple filters | Popover |
| Advanced filters | Drawer |
| Action Menu | Dropdown Menu |
| Fast editing of few fields | Popover |
| Complex form | Modal or dedicated page |
| Destructive confirmation | Dialog |

Use quick editing for a local setting connected to the trigger. For an independent short form, preserve the short form rule. If the form is extended, use dedicated page.

| Property | Value |
|---|---|
| Default Width | 280px |
| Maximum width | 320px |
| Internal Padding | 16px |
| Gap from trigger | 8px |
| Background | surface-dropdown |
| Border | 1px |
| Rounding | 8px (radius-lg) |
| Shadow | shadow-md |
| Title | 14px, weight 600 |
| Text | 14px, weight 400 |
| Space between title and text | 4px |
| Space between sections | 16px |
| Indicator arrow | None |

| Event or property | Default |
|---|---|
| Opening | Click, tap or keyboard |
| Preferential position | Below the trigger |
| Alignment | Start of the trigger |
| Entry | 200ms |
| Output | 200ms |
| Animation | Opacity Fade |
| Background Overlay | None |
| Page scroll lock | No |

1. Never automatically open by hover. Reposition as available space and limit the dimensions to the visible area. Do not apply blur, glassmorphism, gradients or scale. Respect reduced motion.
2. Close by Escape, outside click or trigger reactivation. Before discarding changes, keep the draft and ask for confirmation on the surface itself as per the rule of behavior. If the user gives up discard, return to editing with the values intact.
3. Do not imprison focus on a non-modal popover. Restore focus to the trigger when appropriate without stealing the focus of an external user-chosen control. When adapting to a modal surface, apply the focus and scrolling rules of the resulting surface.
4. Keep only one popover open in each context. Do not annihilate popovers by default. Solve any pending changes before switching popover.

## Dropdown Menu

Use to execute actions on an object. To choose the value of a field, use Select. Keep essential actions accessible outside the menu.

| Device | Surface | Minimum visual height | Opening |
|---|---|---|---|
| Mobile | Bottom sheet | 48px | Tap or keyboard |
| Tablet | Dropdown Menu Enclosed | 44px | Tap, click or keyboard |
| Desktop | Dropdown Menu Enclosed | 40px | Click, tap when available or keyboard |

Book individual targets without overlay of at least 48px in touch and 44px with precise pointer. The frame below is only for the anchored menu. On your phone, preserve the bottom sheet and its focus rules.

| Property | Default |
|---|---|
| Width | Automatic by content, up to 320px and limited to available space |
| Menu Padding | 4px |
| Item | Horizontal 12px, 4px radius |
| Text | Plus Jakarta Sans, 14px, weight 400 |
| Functional icon | Lucide 16px, distance from 8px text |
| Surface | surface-dropdown, 1px edge, 8px, shadow-md radius |
| Movement | 150ms Fade, respecting reduced motion |

| Classification | Resources |
|---|---|
| Recommended | Group by purpose. Highlight destructive actions in red and name them clearly. |
| Allowed | Functional icons consistent by group, separators between groups and shortcuts implemented. |
| Prohibited by default | Decorative icons, emojis as icons, separator among all items, hover opening, cascaded submenus, gradients, decorative transparencies, scale and jumps. |

1. Open below the trigger, aligned to the end end. Reposition when space is missing and allow internal scrolling if necessary.
2. Give the icon button accessible, including the object when there are several equal buttons. Please enter the aria-expanded opening and the aria-haspopup type as per the actual surface.
3. In the anchored menu, Enter or Space opens and focuses on the first item. Use vertical arrows to scroll, Home and End to extremes, Enter or Space to run and Escape to close and return focus to the button. Preserve visible focus. In the sheet use buttons accessible by Tab.
4. Put destructive actions last, separated when needed. Apply the approved [confirmations](confirmations.md). Close the menu before opening the confirmation.

## Context Menu

Use as a shortcut to object actions. Offer them all also by a visible, accessible and identified control. Never block the native menu globally. Even in an enabled area, preserve it in links, text fields, text editors, and selectable content. Off a target with relevant actions, keep browser behavior.

| Background | Default |
|---|---|
| Landing pages, institutional sites, blogs, articles, forms and conventional e-commerce | Prohibited |
| Conventional Dashboards | Discouraged |
| Table records with Kanban actions and tables | Allowed |
| Interactive file, graphic editor or diagram and canvas managers | Recommended |

Apply the rating to the specific object. An eligible table on a dashboard does not allow you to replace the menu on the entire panel. If in doubt, preserve the native menu and ask.

| Property | Inherited Dropdown Menu Pattern |
|---|---|
| Width and position | Automatic up to 320px, at pointer coordinates, repositioned to avoid cuts |
| Padding | 4px on panel and horizontal 12px on item |
| Typography | Plus Jakarta Sans, 14px, weight 400 |
| Icons | Lucide 16px, with 8px up to text |
| Radii | 8px on the panel and 4px on the item |
| Surface | surface-dropdown, 1px and shadow-md border |
| Movement | 150ms Fade, respecting reduced motion |

| Device | Opening and surface | Minimum visual height |
|---|---|---|
| Mobile | Action button opens bottom sheet | 48px |
| Tablet | Tap opens bottom sheet. Right-click or trackpad opens Context Menu | 44px |
| Desktop | Right-click opens the context menu | 40px |

1. Consider the input that started the action at each event, including by switching between touch and mouse. The extended touch is optional where there is support. Never require it. Preserve the minimum targets of 48px for touch and 44px for precise pointer.
2. On the keyboard, accept the contextual menu key or Shift + F10 when available. Use the object focused as anchor. On the mobile keep the sheet. Apply keyboard navigation from the surface displayed. Escape closes and restores focus to source.
3. Open only one contextual menu at a time. Apply Dropdown Menu visual and confirmation rules, including the standard ban on cascaded submenus. In the bottom sheet preserve its frame and dimensions.

## Menubar

Book the menu bar for application commands. Keep the profile [main navigation](navigation.md) itself.

| Background | Default |
|---|---|
| Landing pages, institutional sites, blogs, articles and conventional e-commerce | Prohibited |
| Conventional Dashboards | Discouraged |
| Administrative systems | Conditional to the need to group frequent commands |
| Document or charts editors, spreadsheets, IDEs, development tools and professional applications with many commands | Recommended |

| Property | Default |
|---|---|
| Visual height | 44px on tablet and 40px on desktop |
| Securities | Plus Jakarta Sans, 14px, weight 500, no icons or arrows |
| Items | Horizontal Padding of 12px, distance of 4px and 4px radius |
| Toolbar | Match the main surface background, 1px bottom border only, no shadow |
| Dropdown panels | Inherit Dropdown Menu |

| Device | Presentation | Opening |
|---|---|---|
| Mobile | Menu button without persistent bar | Bottom sheet |
| Tablet | Persistent bar fits, otherwise button | Adapt to space and input. Prefer sheet with touch and anchor panel with precise pointer. |
| Desktop | Persistent horizontal bar | Dropdown Menu |

Never use horizontal scrolling in the bar. If you lack space, including zoom or translation, gather commands into an accessible menu without losing features. Preserve targets without overlaying 48px for touch and 44px for precise pointer, making additional space available to visual height when needed.

| Classification | Resources |
|---|---|
| Recommended | Simple and family titles, grouping by function and real shortcuts according to the operating system |
| Allowed | Functional icons within menus |
| Conditional | A single additional level of submenu where indispensable |
| Prohibited by default | Decorative icons, emojis, capsules, permanent individual backgrounds, gradients, glassmorphism, decorative shadows and animated sliders |

1. Open by click, tap or keyboard. Only allow you to switch titles to hover while a main menu in the bar is open. Keep only one main menu open. Switching to hover and additional submenu level are exclusive exceptions from Menubar.
2. In the horizontal bar use menubar with accessible name, menuitem in titles, aria-haspopup and aria-expanded updated. Tab and Shift + Tab come and go. Horizontal arrows run through titles. Vertical arrows open and run items. Home and End go to extremes. Enter and Space open or run. Escape closes the current level and returns focus to source. Preserve visible focus and WCAG 2.2 AA.
3. In the compact version use the semantics of the button and surface displayed. Preserve keyboard access to all commands when changing the layout.

## Visual classification

- **Allowed** — dark overlay without blurring, discrete button closing, objective title in the header and drag indicator in bottom sheets.
- **Restricted** — Backdrop bluff.
- **Forbidden by default** — glassmorphism, decorative gradients, modal over other modal, decorative floating elements, giant icons in header, zoom and bounce.

See the rules of [motion](motion.md), [colors](themes.md), [borders](borders.md), [radii](radii.md) and [elevation](shadows.md).
