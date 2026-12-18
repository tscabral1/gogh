# Design interview

Use this checklist in custom mode. Ask one question at a time in US English. Skip settled decisions and unrelated topics. In a partial interview, cover only the requested categories. If a feature is optional, confirm that the user wants it before discussing details. Each numbered question starts a topic. Treat the rest of that line as a checklist. Ask separately about each applicable property. If the user accepts the defaults for a whole category, skip its remaining questions. For items 24–26, verify the results without requesting permission to perform each check. Record explicit choices and any defaults the user accepts.

## Project and tools

1. What should visitors be able to do here? Identify audiences, tasks, pages, and flows.
2. Which brand rules and visual references should I follow? Check required elements, exclusions, and project constraints.
3. Which styling system should I use? Check the framework, [Tailwind](tailwind.md), components, shadcn/ui base, theming, and permitted changes individually.
4. Which libraries should I keep or use? Cover icons, charts, tables, forms, dates, animation, and specialized features as needed.

## Visual design

5. Which fonts should I use for each role? Confirm sources, fallbacks, weights, sizes, line heights, tracking, alignment, and line length.
6. Which palette should I use? Follow the setup questions. Cover themes, contrast, opacity, semantic states, and data colors.
7. How dense should the layout be? Check units, spacing scale, dimensions, margins, padding, and gaps.
8. How should surfaces look? Cover backgrounds, textures, borders, dividers, corner radii, elevation, gradients, and blur. Never suggest prohibited effects by default.
9. Which assets should I use? Confirm logos, favicons, icon sizes and strokes, photography, illustration, crops, and aspect ratios.
10. Which interactions should include motion? Check triggers, duration, easing, scrolling, autoplay, and reduced motion.

## Layout and navigation

11. What should people see first? Confirm content order, sections, columns, containers, maximum widths, and overlays.
12. How should the layout adapt as the screen gets wider? Check breakpoints, touch input, zoom, orientation, and print.
13. How should people move between sections? Cover headers, footers, sidebars, menus, tabs, breadcrumbs, links, search, and current location.
14. Which action is primary in each view? Confirm secondary and destructive actions, shortcuts, placement, and button styles.

## Input and feedback

15. What information should each form collect? Check labels, examples, hints, required fields, masks, autofill, and validation.
16. How should people enter or select each value? Check single and multiple selection, switches, dates, times, uploads, editors, and steps.
17. Which tasks need an overlay? Confirm dialogs, drawers, tooltips, triggers, dismissal, focus, cancellation, and unsaved changes.
18. How should the interface communicate progress and outcomes? Check alerts, notifications, confirmations, undo, failures, and recovery.

## Content and data

19. What language and tone should the product use? Check capitalization, action labels, plurals, numbers, currencies, time zones, and dates.
20. How should people browse and manage records? Check lists, cards, tables, filters, sorting, selection, pagination, bulk actions, and [exports](exports.md).
21. What should each chart help people understand? Confirm chart types, scales, axes, legends, labels, interaction, and text alternatives.
22. Which specialized content or controls are needed? Check long articles, media, maps, calendars, and accessible alternatives to dragging.
23. Which account or transaction flows are in scope? Check permissions, consent, checkout, and payments.

## Verify every applicable choice

24. Check default, hover, focus, pressed, selected, disabled, read-only, and invalid states.
25. Test loading, empty results, success, errors, access denial, offline behavior, and extreme content lengths.
26. Test keyboard access, focus order, screen readers, touch targets, captions, and alternatives to color and motion. Apply the accessibility requirements in every mode.
