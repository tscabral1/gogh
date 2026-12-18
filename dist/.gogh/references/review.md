# Interface review

Review only the affected components and shared styles. Always include accessibility, responsive behavior, and final checks. Record each applicable result as passed, failed, or untested. State what you observed. Never count a code inspection as a browser test.

## Tailwind and data tables

- Check the [Tailwind integration](tailwind.md) when applicable. Verify the production build, semantic tokens, class detection, theme selector, responsive thresholds, keyboard focus, and reduced motion. Reject unapproved decorative utilities.
- Check [data exports](exports.md) with selected records across pages, filters, sorting, restricted fields, mobile layouts, empty results, cancellation, and failures. Open the result in the intended application.
- Test partial selection, no eligible rows, page selection, and explicit expansion to all filtered results. Check that checkbox clicks do not trigger row actions. Verify stable IDs, selection resets on new queries, counts, cancellation, duplicate submission prevention, and partial failures.

- In [pagination](tables.md), zero test, one or several pages, last incomplete and total page unknown. Check the limits on each width, quantity change, history restore, ID selection and accessible indication of the current page.

- Test the [filters](tables.md) at all three breakpoints, including immediate application, draft, cancellation, joint cleaning and individual removal. Check counting by criterion, AND between criteria, OR between alternatives, ranges, first page, sorting, empty state, URL privacy and out of order responses.

- Test ascending, descending, and original order. Switch columns and verify stable ties, missing values, localized text, numeric values, and status order. Check aria-sort, announcements, keyboard and touch controls, page resets, and selection.

- Resize [tables](tables.md) with multiple open lines, selection and active filters. Check sorting, pagination, complete details, keyboard, touch, focus, no horizontal scrolling on the page and read without obstruction by fixed columns.

- Validate the three table densities in each breakpoint, with and without controls. Check minimum height, padding, description expansion, header alignment, decimal places, locale, time zone, typography, and access to complete values.

- In [tables](tables.md), check context, single frame, header, 1px partitions and hover only on interactive lines. Keyboard test, zoom and read with associated headers on both themes.

## Charts

- In [Doughnut](charts.md), absence test, total zero, negative, natural order, percentages, five and six categories. Check the identity of colors after sorting. Check center, separators and legend on both themes and zoom.
- In the charts, check units, location, focus and touch access, reduced motion, synchronized table and summary. Check for drag and zoom alternatives when present.

- In [bars](charts.md), check the base at zero, the external corners of positive and negative values, straight junctions in piles and width limits. Test rankings, time order, long labels and contrast on hover.

- In the line graphs, check out the monotonic curve or straight segments for discrete data, chronological order and interruption in missing data. Test keyboard reading and touch, the distinction between colorless series and the absence of initial animation.

- Check the charts colors on both themes and after filters or reordering. Check the identity of the series, the use of Neutral, highlight, history and semantic colors, the color independent signals and contrast of the essential elements against the adjacent colors.

- Check [graph type and limits](charts.md), purpose, data origin, order, zero in the bars, number of categories and series, reading on the phone, abstract and accessible table.

- Check the chart library in this priority order — explicit choice, established library, Chart.js. Check that shadcn/ui integration has entered a second library without request.

## Toolbars, menus, and overlays

- Toggle and Toggle Group test with keyboard and touch, single and multiple selection, last mandatory option, empty group allowed and width change. Check stable names, aria-pressed, focus and identification of the colorless asset.
- Check the [shadcn/ui composition](preferences.md) on the installed base, including accessible titles, groups and triggers without nested buttons. For charts, check keyboard, labels, summary and data table.

- In [Toolbar](controls.md), test the priority of actions, access to surplus, zoom, targets, Tab, arrows, text editing and visible focus. Check the active state and accessible names without depending on the tooltip.

- In [Menubar](surfaces.md), zoom test, long titles, touch, keyboard and focus. Check that hover only exchanges open menus, that there is at most one extra level and that all commands remain accessible without horizontal scrolling.

- Check [Context Menu](surfaces.md) on and off the object, including links, fields and selectable text. Switch touch and mouse on the same tablet. Check visible access to all actions, keyboard, Escape, focus, screen limits and a single open instance.

- Test [Dropdown Menu](surfaces.md) in narrow screen, tablet and desktop. Check the switch for bottom sheet, viewport limits, unoverlaid targets, keyboard, focus return, accessible names and destructive confirmation.

- Check the [popovers](surfaces.md) per click, tap and keyboard. Test repositioning, Escape, outside click, trigger reactivation, confirmation of dismissal, focus return and free scrolling. Check mobile adaptation and preservation of specialized components.

- [tooltips](surfaces.md) test near the edges, focusing on keyboard, Escape, reduced motion and slow crossing of the range. Check the independent accessible name and the alternative available to touch.

## Badges and avatars

- Check counters with zero, 9, 10, 99, 100 and unknown quantity. Check for confirmed novelty, accessible name with total real, stable control size, border only overlap and absence of independent focus.

- Check the [badges](badges.md)s on both themes. Check the status source, the contrast of each variant, the unique edge of the outline and the unique 6px padding of the small badge. Test selection and removal on the chips.

- Check presence with authorized, missing and private data. Check removal of visual and textual status when you lose access, the four distinct signals, the absence in overlapping cells and the separation of 2px in both themes.

- Check the [groups of avatars](avatars.md). Valid order and real totals, limits of 3, 4 and 5, counter only with known surplus and access to the list. Edge test on surface color and separation of clickable targets.

- Check [avatars](avatars.md) at all three breakpoints. Valid photo test, image failure, composite name, unique name, missing identification and organization logo. Check the initial scale and User icon, alignment and preservation of accents. Check targets, focus and screen readers get the name once.

## Uploads and dates

- Check [upload](upload.md) with keyboard and tap without dragging. Check the rules before selection, individual removal, measured or undetermined progress, confirmed completion, file failure, and file recovery.

- Check [times and durations](dates.md) in all three sizes. Test minutes out of step, clock limits, duration above 24 hours, actual availability, cancellation, keyboard and accessible column names.

- Test the calendar with touch, precise pointer, zoom and keyboard. Check the useful width, ungrided access, the first regional day and the distinction between focus, today and selection. Check single date closing, interval confirmation and cancelation without loss of selection.

- Check the [purpose and local date format](dates.md). Test typing, pasting, cleaning, February 29, limits and inverted intervals. Check keyboard, focus, mask label and consistency between calendar and value typed.

## Selection, fields, and search

- In the multiselect, check the limits of 1, 2 and 3 chips, the total hidden in +N and the recalculum with long names and zoom. Test removal by keyboard and list, cleaning when applicable, keeping the list open and no overlap between targets.

- In Select, validate the opening above and below without overlapping, scrolling and the limits of 6, 8 and 10 items. Test search for letters, arrows, Enter, Space, cancellation with previous value, disabled option and optional field cleaning.

- Check the [switches](controls.md) on both themes. Test stable and clickable label, Space, focus, minimum area, circle position, reduced motion and reversal with warning after failure.

- Check checkboxes and radio buttons on both themes, including disabled states and undetermined checkbox. Test click on label, keyboard, touch targets, aligned descriptions and vertical layout by default.

- Check [selection component choice](controls.md) for the purpose, origin and total amount of options. Check for consent without presumed marking, immediate changes versus subsequent confirmation and preserved search in dynamic or remote lists.

- Check suggestions without duplicates and without initial selection. Test two characters, arrows, Enter with and without highlight, Escape and click outside. Review the limits of 5, 6 and 8 options, field width, virtual keyboard and minimum targets.

- Test [search for context](controls.md) with keyboard and tap. Check the focus after cleaning, the order of Escape, the activation timing and the discard of obsolete results. Check if the field holds position and dimensions.

- Check the empty and filled textarea, with pasting, line break and deletion. Check the limits by purpose, manual desktop setting, virtual keyboard, cursor, scroll, notch and external counter.

- Check the counter at 80%, 90%, 100% and just above, also when deleting. Test long text pasting, server count, mandatory upload lock and recovery. Check if the help remains readable and if there are no ads on each key.

- Check the helper text with and without focus, after error and after correction. Check the order field, instruction and error, association by aria-describedby, interval of 4px and full reading on small screens.

- Check [contextual obligation](errors.md), even in tie and after conditional changes. Check the explanation of the asterisk, the accessible name and state, the position of the markers in the clipping and the absence of obsolete warnings.

- Check the label position by component. Textarea test on RTL, empty masks, monetary symbols, selections after clearing internal search and the accessible name of the independent search after typing.

- Check the empty floating label, in focus, filled, invalid and after cleaning. Test the cutout on both themes, auto-filling, value restoration, accessible name, immediate focus and movement reduction. Check that the height remains stable and that the example only appears with the floating label.

## Buttons and components

- Check the position and intervals of the groups of buttons on your phone and from 768px. Test long labels, zoom, RTL, order of reading and keyboard, visibility of essential actions and safe focus on destructive confirmations.

- Test buttons disabled with keyboard, mouse and touch. Check the reason for unavailability, lack of drive and ghost contrast and link on the real background. Distribute unavailability, reading and progress.

- Check the [semantic colors](themes.md)s on both themes and in each state. Check function, contrast, color independence and colorless comprehension.

- Check [button hierarchy](controls.md) by context, including in dialogs. Check if the secondary action uses `outline`, the complementary one uses `secondary` and the isolated icons have an accessible name.

- Check the authorizations for external sources and own components, licenses, compatibility and need of added dependencies. Check if external styles preserve tokens and accessibility and whether decorative effects have specific authorization.

- Check if the shadcn/ui components use the registered base. Check for exchange or mix of bases, inclusion of experimental or beta versions without authorization, or loss of native accessibility behaviors.

- Check the use of shadcn/ui in the areas covered. For another way, check the explicit user decision and scope. Review inherited styles and behaviors of the components. After updates, compare local customizations before and after, search for duplicates and keyboard test and focus.

## Visual design

- Check the [iconography](icons.md) in the project. Check that the same function maintains the same symbol and if ambiguous actions have a visible label. Review SVG origin, library consistency, function size, proportional trace, contextual color, official tags, accessible names and touch targets. Check if deviations have explicit authorization.

- Check the [elevation](shadows.md) on both themes at rest, hover, focus and pressed states. Revise inherited shadows, filters and animations. Validate contrast without counting the shadow.

- Check [radius per component](radii.md) in all states and widths. Check internal corners, switches, bottom sheets, keletons and full width images.

- Check [borders and dividers](borders.md) at rest, hover, focus and disabled. Measure the contrast of the essential boundaries and focus on the real background and check that the thickness remains stable.

- Check [text hierarchy](themes.md) in nested backgrounds, hover and selection. Measure the contrast of rendered placeholders, including inherited opacities. Check underlined permanently in paragraphs and only on hover in navigation.

- Check backgrounds and surfaces on both themes. Check that the selection remains identifiable without color and that the hover respects the function of the component. Do not consider subtle differences between surface and page enough to recognize a form field.

- Check the [themes](themes.md)s on first visit and after charging. Test system changes in all three modes and register the contrast of each theme separately.

## Accessibility, navigation, and feedback

- Apply [WCAG 2.2 AA review](accessibility.md) to full flow. Report barriers, affected screens, tests performed and gaps. List separately A/AA violations, additional requirements and exceptions maintained, without deleting accepted findings.
- Check the trail in direct access, arrow navigation in the tabs, visible selection and header alternative with only one or two destinations.

- Validate [navigation](navigation.md) with different permissions, keyboard, direct URLs, back and forth. Check labels, secure areas, current page indication and sidebar persistence on resize and reopen.

- In [overlays](surfaces.md), check for resizing, virtual keyboard, scrolling, focus and access to actions. Escape, overlay and gesture testing with and without changes. Confirm that an error does not close the surface.

- Review the [confirmation level](confirmations.md) of each action by the possibility of recovery and by the extent of loss. Check safe initial focus, Escape without effects and block critical action with empty or incorrect identifier.

- Check the [notifications](notifications.md)s with keyboard, tap, hover and multiple simultaneous operations. Test pause, resume, close, alternative to undo, colorless reading and no overlap with active controls.

- Test [validation](errors.md) before interaction, when leaving a field, on submission with one or several errors and during correction. Check focus, association of messages, data preservation, recovery and absence of internal details.

- Validate [empty states](empty-states.md) with first access, search, filters, permissions and failure. Check if each message matches the cause, remains in the affected area and only offers available actions.

- Test [loading](loading.md) with fast operation, slow, failure, cancellation and resubmission. Check dimensions, accessible status, real progress, data preservation and absence of global blockage in local actions.

## Interaction and responsive layouts

- Check [rules of movement](motion.md) with and without reduced motion. Test repeated actions and reversal before termination. Validate exceptions only in the requested scope.

- Check the hover table on compatible devices and the absence of hover dependency on touch. Check for immediate pressed states, cursors, disabled controls, layout and font weight stability and exclusive use of approved tokens.

- Browse the Tab and Shift+Tab interface. Also test click, typing and focus return after closing dialogs. Check order, visibility, absence of cuts and duplications and 3:1 contrast on each theme.

- Check the [controls](controls.md) with touch, precise pointer and both together. Measure the actionable target on both axes separately from the visual size. Test keyboard, zoom and checkbox and radio labels.

- Start with the mobile layout. Check the main flow, touch, keyboard, readability and possible cuts or horizontal scrolling of the page. Test before and after transitions in 767/768 and 1023/1024px. Check if touch targets do not shrink below the minimum or overlap.
- Check margins, fills and intervals on mobile, tablet and desktop. Compare each use with the token approved for the function. Check if space-micro was restricted to microspacing.

- Confirm the rendered family, approved weights and no artificial synthesis. Check that only required local sources have been requested and that the characters of the content are covered.

## Final checks

- For each visual choice or altered interaction, identify the decision authorizing it.
- Check [restrictions](restrictions.md), including in inherited styles from libraries. For each exception, check the authorization and scope.
- Compare tokens with code definitions and uses. Search arbitrary values, including utility classes, inline styles and chart settings. Check the function and area of each token.
- Run the applicable checks described in [tokens](tokens.md). Investigate alerts before editing. Correct confirmed violations and repeat revision.
- Check if the library has introduced styles or behaviors that the user has not chosen.
- Check the applicable states, including focus by keyboard, error, loading and no data.
- Check that the content remains readable and the actions remain accessible in the predicted widths.
- Inform which checks were executed and which ones were pending. Distinguish code review from tests run in a browser.
