# Main and secondary navigation

Use [profile approved for this area](profiles.md) and mobile-first breakpoints. Apply these rules unless explicitly instructed otherwise. Register the exception only in the requested scope without further confirmation. If there is no applicable profile or explicit choice, ask which navigation pattern to use.

## Structure by profile

| Profile | Mobile | Tablet | Desktop |
|---|---|---|---|
| Landing page | Header + drawer | Horizontal Header | Horizontal Header |
| Institutional | Header + drawer | Horizontal Header | Horizontal Header |
| SaaS | Bottom navigation bar | Drawer | Sidebar |
| Dashboard | Bottom navigation bar | Drawer | Sidebar |
| Administrative | Header + drawer | Drawer | Sidebar |
| E-commerce | Bottom navigation bar | Horizontal Header | Horizontal Header |
| Portfolio | Header + drawer | Horizontal Header | Horizontal Header |
| Documentation | Header + drawer | Drawer | Sidebar |

## Visual dimensions in CSS pixels

| Element | Identifier | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| Header height | header | 56 | 64 | 72 |
| Application internal header height | app-header | 56 | 56 | 64 |
| Expanded sidebar width | sidebar | — | — | 256 |
| Width of the sidebar collected | sidebar-collapsed | — | — | 72 |
| Bottom navigation height | bottom | 64 | — | — |
| Visual height of the item | item | 48 | 44 | 40 |
| Navigation icon | icon | 20 | 20 | 20 |
| Menu icon | hamburger | 24 | 24 | — |

The dash indicates that there is no default dimension in this context. Add the required safe areas without subtracting them from the above measures. Respect [areas of interaction](controls.md), including on hybrid screens. An 40px visual item should keep an 44px target with a precise pointer or 48px with touch, without overlap.

## Behavior

1. Display only authorized destinations. Where the profile indicates lower bar, count the main destinations available. With one or two, use header with direct links. With three to five, use lower bar with icons and labels always visible. With more than five, use an [drawer](surfaces.md). No destinations, do not create empty items or bars.
2. Do not use burger menu on desktop when there is enough space. Avoid excessive levels of menus. Do not hide essential actions exclusively in context menus.
3. Continue the preference of expanded or collected sidebar. When collecting, keep accessible names and tooltips available by focus and hover. When resizing, preserve the active page and sidebar preference.
4. Identify the current page with aria-current="page". Preserve direct access by URL, return and advance from browser. Ensure complete keyboard operation and visible focus.

## Visual classification

- **Allowed** — minimalist navigation, discrete indication of the active page, subtle background on the active item, icons accompanied by text and collapseable sidebar.
- **Conditional** — transparent header. Confirm the conditions of use if not yet defined.
- **Restricted** — hide the header during scrolling.
- **Forbidden by default** — floating navbar in pill format, glassmorphism, gradients, overly highlighted central button on the bottom bar, slider animated indicators, icons that increase in selection, excess partitions and decorative groupings.

## Breadcrumbs

From three hierarchical levels, show the location on the site structure. On your phone, only display the link to the immediately top page with left arrow. Use the top level URL even when the visitor has arrived by external link. On the tablet, compress intermediate levels if necessary, keep them accessible. On the desktop, display the full track when it fits.

Use 14px text, weight 400 for links and 500 for the current page. Use an 8px gap and a 16px ChevronRight separator. Underline links on hover and retain visible focus. Omit a leading icon. Use a labeled navigation region and an ordered list. Hide decorative separators from assistive technology. Set aria-current="page" on the current page when present.

## Tabs

Use tabs for related panels in the same context and links to independent pages. Avoid nested tabs. Preserve selection in URL when pertinent. Apply [minimum areas of interaction](controls.md). The measurements below are visual.

| Element | Identifier | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| Tab height | tab-height | 48 | 44 | 40 |
| Font | tab-font | 14 | 14 | 14 |
| Weight | tab-weight | 500 | 500 | 500 |
| Bottom indicator | tab-indicator | 2 | 2 | 2 |
| Horizontal Padding | tab-padding | 12 | 16 | 16 |
| Spacing | tab-gap | 4 | 8 | 8 |

On the phone, allow local horizontal scrolling if necessary. Do not compress labels. Keep selection and focus visible. Use tablist, tab and tabpanel with updated names, relationships and aria-selected. Tab enters and exits the set. Horizontal arrows run through horizontal tabs. If activation is manual, Enter and Space select the tab. Avoid automatic activation if there is delay to load the panel.

- **Allowed** — solid bottom indicator and color change in active tab. Do not depend only on color.
- **Conditional** — contextual counters and icons with text. Ask for the conditions if they are not yet defined.
- **Restricted** — segmented tabs.
- **Forbidden by default** — pill-shaped tabs, animated sliders, gradients, and changes in font weight on selection.

These rules follow the same explicit exception policy as the main navigation.
