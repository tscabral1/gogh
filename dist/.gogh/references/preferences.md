# Design Preferences

Use [inventory](inventory.md) to identify necessary decisions. Ask only what is still missing to complete the request.

## Chart library

To choose the representation, see [chart types and limits](charts.md). The library choice is independent of the type.

If the task requires charts, follow the first rule applicable in any technology, including React and Next.js with shadcn/ui.

1. If the user specified a library, use the chosen one in the requested scope. Preserve charts in other areas.
2. If the project already uses a chart library, keep it. If there are several, use the one established in the area in question. If the choice remains ambiguous, ask.
3. Otherwise use Chart.js by default. In customizing this category, display Chart.js as default and ask which library to use if the choice is pending.

Do not automatically change the library because of the graph's framework, type or complexity. The shadcn/ui Chart component uses Recharts. With Chart.js, apply the Gogh tokens directly to the configuration and skip the Recharts wrapper. If there is technical incompatibility, explain the limitation and ask for user choice before adopting another library.

Follow [adaptive chart colors](charts.md) on both themes. Differentiate series also by labels, strokes or markers. Provide textual summary, accessible data table and keyboard access to interactive values. Give the canvas a suitable name. Do not copy sample colors or decorative effects.

## shadcn/ui Components

For [data tables](tables.md), choose the style by context. Use Table for simple structures. When you need an advanced grid, preserve the established solution or combine Table and TanStack Table in compatible React projects if features require. Do not add a dependency just for styling.

Check the configured base before adding or updating components. In a new project, explicitly select Base UI (`base`) in a stable release, unless the user chooses another base. Preserve native accessibility behaviors from the chosen base, including when adapting components from another source.

### Component selection order

Unless explicitly instructed otherwise, follow the order below. Stop at the first option that meets the need.

1. Reuse a project component or extend its shared variants.
2. Use an official shadcn/ui component.
3. Combine official components to meet the function.
4. If you need an external source, identify the source, component and need. Before copying or installing, wait for explicit permission for this source in the current scope. Register the choice in the local configuration.
5. If the previous options are insufficient or unavailable, develop a custom component from scratch only with explicit authorization for such development. The refusal of an external source does not authorize this alternative.

### shadcn/ui Composition

Apply to the compatible base when the task already requests the component. Use the local version API and maintain Gogh-specific visual and behavioral patterns. In other technologies, preserve function and semantics with platform equivalents.

| Need | Composition |
|---|---|
| Custom trigger | Use render on Base UI or asChild on Radix as support. Produce one interactive element, preserving events, focus and name. |
| Form | FieldGroup with Field. For related radios or checkboxes, FieldSet and FieldLegend. In InputGroup use InputGroupInput or InputGroupTextarea and InputGroupAddon for internal actions. Preserve the approved floating label. |
| Error or unavailability | data-invalid in Field and aria-invalid in invalid control. Associate message by aria-describedby. For unavailability, data-disabled in Field and disabled in control when applicable. |
| Alternance and tabs | Toggle or ToggleGroup with the limits of [controls](controls.md). Group TabsTrigger on TabsList. |
| Lists of options and actions | Put SelectItem on SelectGroup, DropdownMenuItem on DropdownMenuGroup and CommandItem on CommandGroup. |
| Overlayed surface | DialogTitle, SheetTitle or DrawerTitle as per the component. Keep accessible title even if visually hidden. |
| Card already planned | Separate header, title, description, content and footer according to actual content. Do not add cards for convenience. |
| Buttons | Use data-icon with inline-start or inline-end as per position. Resize the icon in the shared variant. When loading, compose Spinner with disabled when loading policy requests. |
| Feedback | Use Alert for warning, Empty state, Static Skeleton for predicted loading, Badge for identification and AvatarFallback for image failure. Respect the policy of each state. |
| Toast | Preserve local integration. In new compatible integration, use toast.add() from the Base UI or Sonner shadcn base in Radix. Keep the approved accessible limits and ads. |
| Partitions and ranges | Use Separator for real partitions and gap for spacing between elements. |

Use action button and link for navigation. Give the icon only button accessible. Avoid nested interactive elements. Check the result in the rendered HTML.

### Integration and updating

1. Before installing, check licenses, dependencies and compatibility with the approved project and base. Install only what is needed. Avoid duplicates and isolated styles. Authorization of a source does not release incompatible styles or external decorative effects. Discard them unless explicitly requested for the specific effect.
2. Center the styles in [Semantic tokens](tokens.md) displayed as CSS variables. Make the shadcn/ui variables point to the corresponding project tokens in each theme, without doubling values.
3. Apply Plus Jakarta Sans, the colors of the light and dark themes and the approved scales of spacing, dimensions, edges, rounding and shadows. Also check menus, dialogs and other elements rendered outside the main container.
4. Replace animations incompatible with [movement policy](motion.md). Preserve semantics, accessible states, keyboard operation, and focus management when customizing the presentation.
5. Before updating, compare the proposed version with local files. Incorporate changes preserving customizations. Never silently overwrite files or tokens. If there is conflict requiring changing an approved decision, show the difference and wait for the user to choose this point.
6. After the change, make [interface review](review.md) on both themes, starting with the phone. Register which checks could not be performed.

## Themes

Confirm the Neutral palette in the initial setting, including in default mode. If the user declines, ask which palette to use. Respect the choices already provided. Offer Light, Dark, and System according to [theme policy](themes.md). The default is System.

## Typography — single family

Use **Plus Jakarta Sans** from [Google Fonts](https://fonts.google.com/specimen/Plus+Jakarta+Sans) across the entire interface, unless the user explicitly chooses otherwise. Apply the same family to titles, texts, navigation, forms, tables, numbers, charts and code. Do not enter another family by function or by profile. If the user sets an exception, respect its scope.

Center the family in a single token. Differentiate the hierarchy by size, weight and spacing according to approved values. Check if native components and libraries respect the family, including charts. When possible, check the effectively rendered font.

Use exclusively the weights 400, 500, 600 and 700. Preserve the fluid limits in rem and vw. Do not replace the sizes with fixed values per device. A profile can adjust the scale only with explicit approval.

### Hosting and loading

Serve the source by the application itself. Priorize variable WOFF2 with `font-display: swap`. Use `font-synthesis: none` to prevent bold and artificial italics. Use the system source only as a temporary alternative. Fix loading failures.

- Next.js — use `next/font/local` and associate the variable generated with the family token.
- React with Vite and Vue — use locally packaged Fontsource or local files.
- Nuxt — use the local provider or application files.
- HTML, CSS and other environments — use `@font-face` with local files.

Choose a single mechanism. Do not duplicate imports. Avoid unnecessary weights, subsets and styles. Include the actual italic file only when used. Check project character coverage and save the license with redistributed files. Validate the rendered font and requests without relying on external source servers.

### Approved scale

Display is the main highlight when predicted in the composition. The semantic level of HTML does not require the use of Display. Interline without unit are multipliers. Keep Plus Jakarta Sans including in eyebrow, meta and micro.

| Style | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| display | clamp(2.75rem, 6vw, 4.5rem) | 700 | 1.02 | -0.04em |
| h1 | clamp(2.25rem, 4.5vw, 3.5rem) | 700 | 1.08 | -0.04em |
| h2 | clamp(1.875rem, 3.5vw, 3rem) | 700 | 1.12 | -0.04em |
| h3 | clamp(1.375rem, 2vw, 1.75rem) | 700 | 1.2 | -0.03em |
| h4 | clamp(1.125rem, 1.4vw, 1.25rem) | 700 | 1.25 | -0.02em |
| h5 | 1rem | 700 | 1.3 | -0.015em |
| lead-lg | clamp(1.375rem, 2.2vw, 1.875rem) | 400 | 1.4 | -0.015em |
| lead | clamp(1.125rem, 1.6vw, 1.5rem) | 400 | 1.45 | -0.01em |
| body-lg | 1.125rem | 400 | 1.6 | normal |
| body | 1rem | 400 | 1.6 | normal |
| body-sm | 0.875rem | 400 | 1.5 | normal |
| field-helper | 0.75rem | 400 | 1.5 | normal |
| label | 0.875rem | 500 | 1.2 | normal |
| eyebrow | 0.75rem | 500 | 1.2 | 0.18em |
| meta | 0.75rem | 400 | 1.35 | 0.01em |
| micro | 0.6875rem | 500 | 1.3 | 0.04em |
| nav | 0.875rem | 500 | 1.25rem | normal |
| hero-button | 1.125rem | 500 | 1.75rem | normal |
| search-input | 1rem | 400 | 1.5rem | normal |
| pair-caption | 0.75rem | 600 | 1rem | normal |
| feature-title | 1.375rem | 600 | 1.3 | -0.015em |

Use high-box eyebrow. The last five styles match navigation, main opening button, search field, font pair caption and feature title. Do not generalize layout measures of the reference page.

## Spacing

Use the tokens below for margins, fills and ranges. The only exception of 6px is the horizontal patterning of [small badge](badges.md). Px values are references to 1rem equal to 16px. Implement in rem without changing the browser root size preference. Do not invent intermediate steps, even if they are multiple of 4px.

| Token | Reference | Value |
|---|---|---|
| space-0 | 0px | 0rem |
| space-micro | 2px | 0.125rem |
| space-1 | 4px | 0.25rem |
| space-2 | 8px | 0.5rem |
| space-3 | 12px | 0.75rem |
| space-4 | 16px | 1rem |
| space-5 | 20px | 1.25rem |
| space-6 | 24px | 1.5rem |
| space-7 | 28px | 1.75rem |
| space-8 | 32px | 2rem |
| space-9 | 36px | 2.25rem |
| space-10 | 40px | 2.5rem |
| space-12 | 48px | 3rem |
| space-14 | 56px | 3.5rem |
| space-16 | 64px | 4rem |
| space-20 | 80px | 5rem |
| space-24 | 96px | 6rem |
| space-28 | 112px | 7rem |
| space-32 | 128px | 8rem |

Reserve space-micro exclusively for approved microspacing. Optical edges and settings follow independent rules. Do not apply this scale to the interline or to the spacing between letters.

Check the [densities](profiles.md)s before asking. Register the token of each function per component and context (cell, tablet and desktop). The scale does not allow you to choose freely between values. Ask only for yet undefined necessary associations.

## Recording a decision

Register context, exact choice, approved exceptions and a way to check the result. Separate decisions from a project from general preferences.
