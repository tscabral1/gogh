# Gogh Portable

Use Gogh in the current project. Install locally by default. Install globally only on explicit request. Never share decisions between projects. Use this document and the current project record. No installation is required. Without file access, review manually.

## Start here

Ask all interview questions in US English, regardless of the conversation or product language.

1. **Identify the task.** For an audit, design extraction, explanation, status check, or Gogh settings export, report findings and limitations using available evidence. Skip setup, installation, and edits. Stop after reporting. Ask only for essential missing evidence. For a reset, follow project shortcuts and wait for confirmation.
2. **Resume.** Combine the available project record with answers from this conversation. Treat a new project as first-time setup unless prior Gogh settings are provided or mentioned. For a known setup, resume from supplied answers and request only missing details needed now. Ask about unknown setup history only if it affects the task. “Do you have an existing Gogh configuration to share, or is this your first time using Gogh here?”
3. **Existing interfaces only.** Audit the affected area. If migration is undecided, ask “Should I preserve the existing design, migrate the entire interface, migrate only new and changed components, or customize the migration by area?” Skip preserved properties. Never silently change shared styles.
4. **Ask one question at a time.** Follow the order below. Skip answered questions. Include the options. A short “yes” applies only to the last clear yes/no question. If an answer is ambiguous, repeat the options. Wait for a clear answer before acting on that choice. Continue only unrelated work.
5. **Save progress.** Update the local record after each answer or completed component. Without write access, return this Markdown record marked unsaved for the next session.

    - Scope and task
    - Mode, migration, and profiles
    - Confirmed values and sources
    - Exceptions and unresolved accessibility findings
    - Completed work and remaining checks
    - Next open decision, or “none”

For setup, use the local runner or offline Gogh Helper when available. Reconcile saved answers first. Follow the first unanswered applicable question. Without tools, use the same order below.

## First-time setup

For new or migrating areas, ask these questions in order. General defaults still leave steps 2–5 open unless already answered.

1. “Would you like to use Gogh’s defaults or customize this project’s design?”
2. “Would you like to use Gogh’s default Neutral color palette?” If declined, ask “Which color palette would you like to use?” Keep the palette pending until answered.
3. “Would you like an accent or brand color?” If yes, ask “Which color or visual reference should I use?” If the user chooses no accent, keep the palette monochromatic. Never invent an accent.
4. If icons are needed, ask “Would you like to use Lucide, Gogh’s default icon library, or a different library?” Request the library name if still unknown.
5. “Would you like to use the base settings alone or add one or more profiles?” Offer profiles for landing pages, institutional sites, SaaS, dashboards, administrative interfaces, e-commerce, portfolios, and documentation. Never assign one automatically. If none fits, offer base settings or a custom profile. Record scope. If unclear, ask “Which pages or areas should each profile cover?”
6. If profiles conflict, ask “Which setting should take precedence in this area?” Save the answer only for that area.

## Customization

**Defaults.** Apply approved defaults without reconfirming them.

**Custom.** Ask “Would you like to customize everything, choose specific categories, or describe the changes in your own words?”

- **Everything** — cover each applicable inventory decision, starting with mobile.
- **Selected categories** — show relevant categories. Ask “Which categories would you like to customize?” Resolve every open choice in those categories.
- **Free-form** — if the user has not described the changes, ask “What would you like to change?”

Keep defaults elsewhere. For each open customization, state the approved default and ask “Would you like to keep this setting or use something else?” If none exists, ask directly for the missing value.

## Resolve the task

- After setup, clarify the feature’s purpose before requesting necessary project materials. For missing locale details that affect the task, ask “What language, region, and time zone should the interface use?”
- For each property and area, use the first applicable choice in this order — explicit user request, saved decision, selected profile, common default. Prefer the most specific rule at each level. Ask about unresolved ties.
- Apply accessibility safeguards before any exception. Defaults cannot override prohibitions. Limit exceptions to the requested scope.
- Ask for missing required values or unavailable sections. Never guess. Omit unrequested optional features.

## Design and implementation

Start with the smallest layout. Adapt at 768px for tablets and 1024px for desktops. Support touch and keyboard at every width. Never shrink touch targets to fit.

Load only relevant sections. With limited context, finish one component at a time using the decision record. In text-only chats, use only supplied material.

- Check restrictions before suggesting, implementing, or reviewing styles. Prohibit patterns explicitly flagged as AI slop by reviewed skills. Avoid decorative filler.
- Honor specific text or visual requests without repeat approval. Attachments alone, negative examples, and policy examples grant no permission.
- Meet WCAG 2.2 AA and Gogh’s additional requirements. Even for explicit requests, explain accessibility barriers, offer an accessible alternative, and wait for an informed choice. Record unresolved violations. Never claim conformance with outstanding A or AA failures.
- Follow shared preferences, Tailwind CSS, and design tokens. Default to Tailwind CSS and shadcn/ui with stable Base UI for new compatible projects. Use an alternative only when explicitly requested or already approved.
- Respect existing stacks and migration scope. Preserve the existing component base unless the migration explicitly includes changing it. Reuse approved components first. Ask before using external component sources, building replacements from scratch, switching an incompatible stack, mixing component bases, or adopting experimental releases.
- Use Plus Jakarta Sans, light and dark themes, borders, corner radii, shadows, icons, and motion. Apply the saved theme or System before first paint.
- **Forms** — controls, validation, dates and times, and uploads. Use notched floating labels only where the label table specifies them. Preserve manual entry and field values.
- **Flows** — loading, empty states, notifications, confirmations, overlays, and navigation.
- **Data and identity** — tables, data exports, charts, avatars, and badges. Use Chart.js unless the project already uses a chart library. An explicit user choice takes priority over both.

## Review and refine one area

Start with the saved decisions and one component. Keep the approved fonts, colors, libraries, effects and profile. Use industry context only for tasks and edge cases. Never choose a new visual direction by sampling alternatives.

1. Pick the stated goal. For critique, rank barriers and task impact. For polish, check type, rhythm and states. For simplification, identify redundant decoration. For hardening, reproduce failures. For normalization, map styles to approved roles. For clarity, verify wording and claims. For adaptation, verify reachability at each width. For optimization, measure delivery. For alignment, check baselines and gaps.
2. Compare the approved and current screens at the same route, content, dimensions, motion setting and theme. Start at 320px. Check missing actions, hidden content, clipping, focus, misalignment, crowded or oversized gaps, and excessive repeated frames. Report the region, measurement, impact and smallest fix. Never infer a regression from a pixel count alone.
3. Try long and right-to-left text, plural forms, nulls, large values, dates, units, empty and crowded lists, failed assets, offline recovery, slow responses, zoom and forced colors. Confirm filters, tabs, pagination, history and deep links. Use disposable fixtures. Mark unseen states UNTESTED.
4. Keep user findings separate from automated signals. A score cannot dismiss a blocker or certify quality. For authorized edits, preview one change, preserve a recovery copy, then rerun the same checks. Never approve a new baseline, install hooks, download models, update dependencies or publish results without explicit authorization.
5. For a small model, provide one task, the decision summary and up to five findings. Ask for one correction and a retest. To compare models, use fresh conversations with identical prompts and fixtures. Record model, skill, context size, attempt and observed compliance. Check outcomes manually before ranking.

## Check design regressions

Compare the same area before and after the change. Use each version’s approved decisions. Check the staged version for a commit. Report new P0 and P1 findings first, then P2 and P3. Keep earlier issues separate and keep accessibility findings open. When tools are unavailable, request only the missing before and after excerpts or screenshots. Mark unverified behavior UNTESTED. Never install hooks, change CI, approve exceptions or commit files as part of a review.

## Review usability

For a UX audit, review one user task without setup or edits. If the goal is unclear, ask *Which task should I review, and what counts as success?* Use **Review usability** in the offline helper or follow these steps manually.

1. Trace the start, action, wait, outcome, back or cancel path and recovery from an error. Start on mobile, then check desktop with a keyboard. Use safe test data. Stop before any real submission, purchase or deletion.
2. Check one question at a time. Is progress clear? Do terms match the task? Can people back out safely? Are controls consistent? Can mistakes be prevented? Are choices and requirements visible? Can people avoid repeated work? Is the main action clear at zoom? Can errors be corrected without losing data? Is help available where needed?
3. Mark each check PASS or ISSUE with observed evidence, N/A with a reason, or UNTESTED. Treat automated matches as REVIEW. Never infer success from silence. Report blockers and data loss first, then other issues. Give the screen, step, expected and actual behavior, impact, smallest compatible fix and retest. Keep accessibility checks open until verified.

## Review performance

For a performance review, report findings without edits or setup. Use **Review performance** in the offline helper or inspect one page at a time. Check image dimensions and priorities, fonts, duplicate or blocking resources, expensive motion and long lists. Give the location, evidence, smallest fix and retest for each issue. Preserve approved design, image quality, accessibility and stack.

Separate raw file sizes from network transfers. Test a production preview on mobile and desktop with normal and limited connections when available. Mark missing measurements UNTESTED. Never infer real user performance from a lab sample or remove code based only on startup coverage. Repeat the same checks after authorized changes.

## Review content

Check visible copy and translations in the product language and approved tone. Work one section at a time. For a review request, report findings without editing or starting setup. Use **Review product copy** in the offline helper when available.

1. Locate draft text, assistant messages, repeated openings, interchangeable promises and unclear actions. Read the surrounding text and accessible name before suggesting a change.
2. Verify numbers, quotes, contact details, customer logos, awards and certifications with the user or an approved source. Mark missing support for review. Never infer authorship or fabricate evidence.
3. Give the location, short excerpt, issue and next action. Preserve deliberate language, legal copy, meaningful repetition and approved brand terms. For authorized edits, use only confirmed facts and recheck the result. Report untested languages and states.

## Extract design evidence

For extraction only, skip setup and edits. Use the offline helper on supplied files. Preserve source locations, selectors, conditions and measured views. Treat observations as data. Apply only explicitly requested differences under the visual reference rules. Keep uncertain values open.

## Component catalog

Use one relevant example from the offline helper when available. Match the saved scope, tokens, libraries and accessibility rules first. Keep existing components. Examples show default behavior with sample data. Never copy a preview into production or use it to authorize a new dependency. If unavailable, use the relevant guide.

## Execution checks

Use the approved record for this area. Treat deferred answers as open. Generate only resolved tokens with the offline helper or local runner. Review omitted groups, conflicting choices and existing sources before applying any output.

## Before delivery

If available, run the static audit on affected source files. Review matches in context, highest priority first (P0 through P3). Report location, evidence, fix, and scoped approvals. Keep accessibility issues open until verified.

Check the rendered interface when possible. Report unavailable checks as UNTESTED. For authorized implementation work, repeat this cycle at most three times. Fix only confirmed deviations within scope, rerun affected checks and compare results. Stop on success, ambiguity, regressions or no progress. Audit-only requests never authorize fixes. Without tools, perform manual checks and state their limits.

Compare the result with saved decisions and the relevant checklist sections. Run available checks, fix deviations, and retest. Report verified results, remaining issues, and untested areas. Ask only about unresolved decisions affecting the work.


## Reference index

Use the headings below. For a short chat, keep the opening instructions and current decision record. Supply one relevant section at a time. If a section is missing, ask for it before deciding.

- project — Project configuration
- accessibility — Accessibility
- migration — Existing interfaces
- preferences — Design Preferences
- profiles — Specialized profiles
- controls — Controls and interaction
- restrictions — Design restrictions
- visual-references — Visual references
- inventory — Design interview
- tokens — Project tokens
- review — Interface review
- motion — Motion
- loading — Loading
- empty-states — Empty States
- errors — Errors and validation
- notifications — Confirmations and notifications
- confirmations — Confirmation of destructive actions
- surfaces — Overlays
- navigation — Main and secondary navigation
- themes — Themes and visitor preferences
- borders — Borders and dividers
- radii — Corners and rounding
- shadows — Shadows and elevation
- icons — Iconography
- dates — Date, time and duration fields
- upload — File uploads
- avatars — Avatars and profile photos
- badges — Badges, tags and status indicators
- charts — Chart types and limits
- tables — Data tables
- tailwind — Tailwind CSS
- exports — Data exports

# Project configuration

Keep the project record in Markdown. Update it after each answer and preserve unrelated decisions. Never distribute private settings. Without write access, return the updated record marked unsaved for the next session.

## What to record

- **Scope and migration** — list areas, routes, profiles, what to preserve, what to migrate, and any approved exceptions.
- **Mode** — defaults, full customization, selected categories, or free-form changes. Label preserved areas “existing design.”
- **Locale** — record the product language, region, and time zone separately from the US English interview.
- **Styling** — record the CSS system, Tailwind major version if used, and semantic token mappings.
- **Components** — record the library, shadcn/ui base if applicable, and the source and scope of each approved external or custom component.
- **Charts and icons** — record each library, where it applies, and whether the choice came from the user, the project, or Gogh.
- **Palette** — record confirmed Neutral, the custom palette and its values, or the preserved project colors. If the user declines Neutral without choosing a replacement, write “Palette pending.” Keep theme preferences separate.
- **Accent and semantic colors** — record monochrome or the approved accent, references, scope, and tokens by role, theme, and state. Mark an unspecified requested accent as pending.
- **Decisions** — use one line per property. Include scope, value, source, and any local exception.
- **Accessibility findings** — record page, component, theme, state, criterion, level, evidence, impact, alternative, and the user's informed decision. Keep unresolved failures visible in reviews.
- **Open questions** — record the next question and remove resolved items.

## Conversation shortcuts

Accept equivalent natural-language requests. Never run these phrases in a terminal.

| Request | Action |
| --- | --- |
| `gogh init` | Start or resume setup without replacement decisions. |
| `gogh status` | Summarize scope, profiles, decisions, and open questions without editing files. |
| `gogh configure` | Update only the requested settings. If unclear, ask “Which settings or areas would you like to change?” |
| `gogh reset` | Describe the settings that would be lost. Ask “Should I reset these local settings?” Wait for confirmation. Keep project code and references intact. |
| `gogh export` | Return the requested decisions in Markdown. Leave the project unchanged. |

# Accessibility

Meet WCAG 2.2 Level AA across complete pages and every step of each process. Check applicable Level A and AA criteria, including loading, errors, recovery, and success. Start with mobile. This checklist supports a full assessment.

Gogh also requires a 48px target for touch and a 44px target for precise pointers, subject to the documented control exceptions. Use a solid 2px focus outline with a 2px offset and at least 3:1 contrast between focused and unfocused states. Report these additional requirements separately from WCAG findings.

## Informed exception

1. Identify the element, theme, state, criterion, and impact. Provide evidence, such as an unrounded contrast measurement. Clearly label anything you cannot verify.
2. Offer the closest accessible alternative. Ask “Would you like to use the accessible alternative or keep the original choice with the limitation I described?” Pause only the affected change. Never silently replace an approved style.
3. Apply the informed choice within its scope. Save any accepted barrier in the project record and include it in the audit. Reuse the answer unless conditions change.
4. An accepted failure remains a failure. Distinguish WCAG A or AA failures, additional Gogh requirements, and unverified checks. Never claim conformance while an applicable A or AA failure remains.

## Structure and content

- Declare the page language and title. Use landmarks, logical headings, and a way to skip repeated navigation. Preserve reading order across layouts.
- Prefer native controls. Use links for destinations and buttons for actions. Expose each control's name, role, and state. Include its visible label in the accessible name. Implement keyboard behavior even when using ARIA.
- Describe informative images in context. Use an empty alt attribute for decorative images. Provide chart summaries, associated table headers, and alternatives for audio and video, including captions and audio descriptions where applicable.

## Operation

- Complete each flow by keyboard, including navigation, dialogs, and forms. Keep focus visible, predictable, and unobscured. Contain focus in active modal dialogs. Support dismissal and restore focus afterward.
- Provide alternatives to dragging, complex gestures, and hover-only actions. Preserve feedback with reduced motion. Avoid flashes and let people pause automatic content where required.
- Associate labels, instructions, and errors with their fields. Keep standalone search accessible after its placeholder disappears. Allow pasting and password managers. Avoid requesting information already provided in the same process.
- Announce important changes once without unnecessary focus changes. Provide an accessible alternative to time-limited actions.

## Verification

- Check each state in both themes. Require 4.5:1 for normal text and 3:1 for large text (at least 18pt regular or 14pt bold). Where applicable, require 3:1 for meaningful icons, essential control boundaries, and chart elements. Never round a failing ratio up. Provide cues beyond color.
- Allow zoom. Test 200% text resizing, reflow at 320 CSS pixels, custom text spacing, and both orientations. Restrict orientation and two-dimensional scrolling only where essential. Preserve content and actions.
- Test prefers-contrast, forced-colors, and prefers-reduced-motion. Verify focus, selection, borders, and icons when system colors override the theme.
- Combine available automated checks with semantic inspection and manual keyboard, touch, screen reader, contrast, zoom, and resize checks. Report pages, flows, themes, environments, findings, and gaps. A score or sample alone cannot establish conformance.

# Existing interfaces

## 1. Audit without changing the project

Inspect only the available screens, styles, libraries, tokens, and components. Report the scope and gaps. For an audit-only request, use the supplied evidence and ask for missing material only if no useful assessment is possible. For implementation, resolve the migration scope and feature purpose before requesting additional code, screenshots, or data. Skip questions the user already answered. Compare the available evidence with applicable preferences in a short table.

| Category | Current status and location | Gogh rule | Difference or impact |
| --- | --- | --- | --- |

Enter missing patterns as “undefined”. Do not invent counts or treat samples as full coverage. Separately list restrictions violations with affected elements. Identify shared styles that may affect other screens.

## 2. Present the four options and wait for the choice

1. **Preserve** — record existing choices as local preferences. If there are conflicting variants, ask what is valid in each context.
2. **Migrate completely** — apply Gogh to the entire interface after setting the mode and resolving the necessary decisions.
3. **Migrate progressively** — apply Gogh only to new or modified components. Avoid indirect changes in untouched areas by shared tokens or components. When you cannot isolate the effect, clarify the range before editing.
4. **Customize migration** — use the table to ask what to preserve or replace by category and area. Apply the configuration flow only to the points still open.

If the user has already indicated the strategy, respect the choice without repeating the question. For an audit-only request, stop after delivering the report.

## 3. Solve the exceptions and save the scope

Preserving an interface does not automatically authorize prohibited styles. Identify the occurrences that would be maintained and ask for explicit permission for the specified groups or elements. If there is already specific authorization, record it without asking again. Do not replicate an exception to new components.

Without authorization, do not adopt the violation as standard. If the correction is out of scope or there is no approved replacement, record the to-do and leave the snippet intact. Proceed with the independent parts.

Register strategy, areas, exceptions and to-dos in local configuration. After implementing, review the altered scope and check if the other areas have been preserved.

# Design Preferences

Use inventory to identify necessary decisions. Ask only what is still missing to complete the request.

## Chart library

To choose the representation, see chart types and limits. The library choice is independent of the type.

If the task requires charts, follow the first rule applicable in any technology, including React and Next.js with shadcn/ui.

1. If the user specified a library, use the chosen one in the requested scope. Preserve charts in other areas.
2. If the project already uses a chart library, keep it. If there are several, use the one established in the area in question. If the choice remains ambiguous, ask.
3. Otherwise use Chart.js by default. In customizing this category, display Chart.js as default and ask which library to use if the choice is pending.

Do not automatically change the library because of the graph's framework, type or complexity. The shadcn/ui Chart component uses Recharts. With Chart.js, apply the Gogh tokens directly to the configuration and skip the Recharts wrapper. If there is technical incompatibility, explain the limitation and ask for user choice before adopting another library.

Follow adaptive chart colors on both themes. Differentiate series also by labels, strokes or markers. Provide textual summary, accessible data table and keyboard access to interactive values. Give the canvas a suitable name. Do not copy sample colors or decorative effects.

## shadcn/ui Components

For data tables, choose the style by context. Use Table for simple structures. When you need an advanced grid, preserve the established solution or combine Table and TanStack Table in compatible React projects if features require. Do not add a dependency just for styling.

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
| Alternance and tabs | Toggle or ToggleGroup with the limits of controls. Group TabsTrigger on TabsList. |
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
2. Center the styles in Semantic tokens displayed as CSS variables. Make the shadcn/ui variables point to the corresponding project tokens in each theme, without doubling values.
3. Apply Plus Jakarta Sans, the colors of the light and dark themes and the approved scales of spacing, dimensions, edges, rounding and shadows. Also check menus, dialogs and other elements rendered outside the main container.
4. Replace animations incompatible with movement policy. Preserve semantics, accessible states, keyboard operation, and focus management when customizing the presentation.
5. Before updating, compare the proposed version with local files. Incorporate changes preserving customizations. Never silently overwrite files or tokens. If there is conflict requiring changing an approved decision, show the difference and wait for the user to choose this point.
6. After the change, make interface review on both themes, starting with the phone. Register which checks could not be performed.

## Themes

Confirm the Neutral palette in the initial setting, including in default mode. If the user declines, ask which palette to use. Respect the choices already provided. Offer Light, Dark, and System according to theme policy. The default is System.

## Typography — single family

Use **Plus Jakarta Sans** from Google Fonts across the entire interface, unless the user explicitly chooses otherwise. Apply the same family to titles, texts, navigation, forms, tables, numbers, charts and code. Do not enter another family by function or by profile. If the user sets an exception, respect its scope.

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

Use the tokens below for margins, fills and ranges. The only exception of 6px is the horizontal patterning of small badge. Px values are references to 1rem equal to 16px. Implement in rem without changing the browser root size preference. Do not invent intermediate steps, even if they are multiple of 4px.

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

Check the densitiess before asking. Register the token of each function per component and context (cell, tablet and desktop). The scale does not allow you to choose freely between values. Ask only for yet undefined necessary associations.

## Recording a decision

Register context, exact choice, approved exceptions and a way to check the result. Separate decisions from a project from general preferences.

# Specialized profiles

## Density by area

Use the density of the profile chosen by the user for the area. Use Balanced when no specialized profile applies. Do not assign profiles by inference. Respect explicit customizations. If two profiles from the same area differ, ask what density to apply.

| Profile | Density |
|---|---|
| Global default | Balanced |
| Landing page | Spacious |
| Institutional | Spacious |
| SaaS | Balanced |
| Dashboard | Compact |
| Administrative | Compact |
| E-commerce | Balanced |
| Portfolio | Spacious |
| Documentation | Balanced |

## Mobile-first density

Start with mobile layouts. Use tablet layouts from 768px and desktop from 1024px. Consider the width of the viewport in CSS pixels. Each cell indicates mobile, tablet, and desktop in reference px. Use rem tokens from the spacing scale. Do not mix columns without authorization.

| Function | Identifier | Compact | Balanced | Spacious |
|---|---|---|---|---|
| Icon and text | icon-text | 4/4/4 | 8/8/8 | 12/12/12 |
| Label and field | label-field | 4/4/4 | 8/8/8 | 12/12/12 |
| Form fields | fields | 12/12/12 | 16/16/16 | 24/24/24 |
| Side-by-side related buttons | buttons | 8/8/8 | 8/8/8 | 8/8/8 |
| Title and common description | title-description | 4/4/4 | 8/8/8 | 12/12/12 |
| Internal card padding | card-padding | 12/12/12 | 16/20/24 | 20/24/32 |
| Gap between cards | cards | 12/12/12 | 16/20/24 | 20/24/32 |
| Information groups | groups | 16/16/16 | 24/28/32 | 32/40/48 |
| Content sections | sections | 24/28/32 | 40/48/64 | 56/80/96 |
| Inline margins | inline-margin | 16/16/16 | 16/24/32 | 20/32/48 |

Use these values only for components the task requires. Preserve minimum target sizes regardless of density.

To register a profile, enter the name, context of use and only decisions that differ from global base. Specify the property, value and where it applies. Omit inherited properties. Register explicitly when a resource should be deactivated.

# Controls and interaction

Use viewport width to select visual sizes and input capability to select target sizes. Density does not affect either decision. All dimensions are in CSS pixels. Follow mobile-first breakpoints.

## Button hierarchy and variants

Preserve approved typography, dimensions, radii, states, and targets across themes and widths.

| shadcn/ui Variant | Appearance | Function |
|---|---|---|
| `default` | Solid background | Main Action |
| `outline` | Transparent with 1px border | Secondary action |
| `secondary` | Subtle neutral background | Supporting action |
| `ghost` | Transparent without border | Discreet actions and tools |
| `destructive` | Semantic red | Destructive action |
| `link` | Link Appearance | Discreet textual action |

In Gogh tables, “secondary button” and the `secondary` interaction and shadow identifier correspond to `outline` variant of shadcn/ui. Do not apply these rules to the `secondary` complementary variant by name coincidence.

- **Allowed by default** — use at most one primary action per interaction context. Use objective labels with action verbs. Add an icon when easy to understand. Book buttons only with icon for conventional and recognizable actions and follow accessible iconography.
- **Conditional** — follow the positioning table for total width on mobile forms, fix buttons when the action needs to remain accessible and group only directly related actions.
- **Forbidden by default** — competing primary actions, gradients, glow, decorative shadows, pills outside of approved exceptions, indiscriminate decorative icons, automatic arrows, scale animations, displacement or glow, decorative all caps and distinct colors without semantic meaning.

For destructive actions, follow the confirmation levels. The visual variant does not change the level.

## Button placement and grouping

Use the mobile layout below 768px and the tablet/desktop column from 768px. Follow reading direction. Mirror horizontal order in RTL and keep vertical order unchanged.

| Background | Mobile | Tablet and desktop |
|---|---|---|
| Simple form | Primary in total width | Primary at start |
| Two-action form | Primary above secondary | Secondary before primary |
| Common Confirmation Dialog | Primary above secondary | Group aligned to end |
| Destructive dialog | Cancel above Delete | Cancel before Delete |
| Registration steps | Back at the beginning and Next at the end | Same layout |
| Toolbar | Visible priority actions | Grouping by function |

Use the most specific line. In destructive dialogs, keep the initial focus on the safe alternative and follow confirmation policy.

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

Use a toolbar for quick access to at least three related controls. For one or two actions, use ordinary buttons.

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

Keep priority and frequent actions visible across all widths. Preserve targets from at least 48px to touch and 44px to precise pointer. When missing space, group secondary actions into “More actions” as surfaces. Preserve all features and focus when resizing.

| Classification | Resources |
|---|---|
| Recommended | Functional grouping, buttons tooltips only with icon and active tool indication |
| Allowed | Separators between distinct groups and menu for surplus shares |
| Conditional | Fixed bar during scrolling or floating contextual when task requires continuous or local access |
| Prohibited by default | Borders on all buttons, permanent individual colored backgrounds, decorative multicolored icons, decorative floating capsule, glassmorphism, gradients, decorative shadows and animated sliders |

1. Give the bar and icon button a name. Enter the selected tool with neutral background, visual signal beyond the appropriate color and semantic status, such as aria-pressed for alternation buttons.
2. Use role="toolbar" with a Tab stop. Tab and Shift + Tab come and go. Use the arrow keys of the bar axis to navigate between the controls. Preserve visible focus and normal operation of the controls.
3. Avoid text fields in the bar. If indispensable, include only one at the end and preserve arrow keys for editing the text.
4. Avoid covering content or focus with fixed or floating bars. Check zoom, keyboard and accessibility as WCAG 2.2 AA.

## Disabled buttons

With Neutral, use the tokens below for every variant, including destructive buttons. Keep button and content opacity at 100%.

| Property | Light theme | Dark theme |
|---|---|---|
| Background | neutral-50 | neutral-800 |
| Text and icon | neutral-500 | neutral-400 |
| Existing border | neutral-200 | neutral-700 |

- Preserve the transparent `ghost` and `link` background. Check the contrast on the actual surface and apply the context text settings. Do not create a border where there was no one.
- Use not-allowed cursor. Suppress hover, press effects and animations. Prefer disabled on native buttons. If you need aria-disabled="true", block the action also in the mouse, touch, and keyboard handlers, including the implicit upload. Preserve visible focus when applicable.
- If the reason is not evident, explain it in visible text associated with the control. Do not depend only on tooltip.
- Differentiate unavailability, read-only and loading. During upload, block duplicates and maintain progress feedback.
- Avoid disabling upload only because there are incomplete or invalid fields. Allow the attempt and use validation to guide the correction before sending data. Preserve critical confirmation conditions.

## Toggle and Toggle Group

Use toggles for tools and display modes. For form values, use the selection tables.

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
3. Allow Enter and Space, keyboard navigation according to the component and visible focus. Block disabled actions. Preserve WCAG 2.2 AA.

## Selection component choice

Use the first matching row. Prefer accessible shadcn/ui components on the approved base. Preserve labels, keyboard behavior, touch targets, and control-specific interactions.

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

Prefer accessible shadcn/ui Select on the approved base over the system picker. Follow the informed exception process for barriers. Keep the list attached to the field at every width.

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

Use a notched floating label and one row of chips. Reserve room for search, opening, and clearing as applicable. Show only as many chips as fit within the limits.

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

Component-specific indicator, label, and gap sizes override generic icon, label, and density rules.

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
- Use discrete 150ms transitions for state change, with immediate focus and reduced motion as movement policy. No shadows, glow or scaling animations.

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
- Update the state immediately. If the operation fails, restore the last confirmed state and report the error as error policy. Preserve the position of the circle corresponding to the state even when disabled.
- Differentiate the states by the color and position of the circle. Move it horizontally in 150ms with ease-in-out. Respect reduced motion. Do not use shadows, gradients, glow, elastic effects, icons, emojis or text within the rail.
- Use the highlight color only if explicitly authorized for the switch. Check the contrast on the actual surface and follow informed exception if necessary.

## Labels by component

Match the control’s function to the table. Keep an accessible name in every state.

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

For bordered text fields, follow Google’s outlined label behavior only. Keep Gogh typography, colors, radii, and dimensions.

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
5. Only animate the position and size of the 150ms (motion-normal) label with ease-in-out (ease-state) in both directions. Do not change the height of the field, do not move the form and do not use glow, shadow or decorative scale. The focus indicator remains immediate. With reduced motion, use 0ms. Follow movement policy.
6. Show the fill example only with the empty field and the already floating label. Hide it before the downside of the label and once there is value.

## Search by context

Keep standalone search named when the placeholder disappears. Use the approved icon library. The examples use Lucide.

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
3. Restart 300ms waiting for each change in remote suggestions. This wait does not trigger the full search in extensive sets. Cancel obsolete queries, discard delayed answers and preserve text during loading. When cleaning, cancel timers and pending suggestions. Follow loading and search without results rules.
4. Do not display fictitious shortcuts. Do not use pill, decorative shadow or gradient. Do not expand or move the field when you are focused.

## Search suggestions and autocomplete

Start mobile-first. Switch to tablet at 768px and desktop at 1024px.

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

Match the field purpose at every width. If no row applies, ask for initial and maximum line counts.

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
- Preserve the floating label with notch. Focus alone does not change height. Keep counter, help and errors out of the editable area.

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

Start without hover. Enable it only when there is real support. Links in paragraphs remain underlined even without hover, as text hierarchy. Change only the colors specified in a subtle way, using state-approved tokens. Do not change typographical weight, dimensions, position or flow. When there is border, preserve your thickness. See effect restrictions.

In actionables, use pointer cursor and immediate feedback at :active, including by touch, without decreasing the component. Pressing prevails over hover. Use only the approved token for the state property pressed. If you miss this decision, ask. Preserve the edit cursor in text fields. In disabled, use not-allowed, suppress interaction effects and prevent action, including with aria-disabled. ARIA attributes alone do not block events.

Use Colors approved by theme. If you lack a value required for the variant or state, ask. Use durations and curves approved. Keep focus indication independent of the other states.

## Focus and keyboard

In all profiles, use a single solid 2px contour, away 2px, following the corners of the component. Requires a minimum 3:1 contrast between the same pixels in the states with and without focus. Check all backgrounds and themes. Use border policy's semantic color `--color-focus`. Preserve visibility with the highlighted color of the system while the token is missing. Do not declare the contrast validated without measuring.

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

# Design restrictions

Check the exact component and state. Apply the strictest applicable rule below unless a scoped exception exists. Always follow the accessibility process first.

| Level | Action |
| --- | --- |
| Prohibited or forbidden by default | Do not suggest or apply the style. Only a specific user request can authorize it. |
| Restricted | Explain the intended use and wait for approval unless the user already requested that exact use. |
| Conditional | Verify all listed conditions. If a required fact is missing, ask for it. |
| Discouraged | Prefer the documented alternative. Clarify before using the discouraged option. |
| Allowed or recommended | Use only when the component is needed and its values are approved. |

Never invent an unlisted value. Ask for a missing decision only if it blocks the requested task.

## Rules by component

- Check shadows, corner radii, and borders. Fully rounded switches do not authorize pill-shaped fields or buttons. Avoid prominent colored side strips at any thickness.
- Check navigation for menus, bars, breadcrumbs, and tabs. Check overlays for dialogs, drawers, and panels.
- Check notifications, errors, empty states, and loading before adding feedback.

## Motion and animation

- **Allowed** — color transitions, dialog and menu fades, sliding drawers, accordion expansion, and loading indicators.
- **Conditional** — subtle skeleton pulses only under the loading rules.
- **Restricted** — page entrance animations and page transitions.
- **Prohibited by default** — parallax, scroll-triggered reveals, staggered animations, bounce, decorative springs, typing effects, decorative animated counters, continuously floating elements, scroll hijacking, and animated custom cursors.

“Use parallax on the cover” authorizes parallax only on the cover. “Make the page more dynamic” does not authorize a specific effect. Honor requests to remove an effect.

## Hover and pressed states

- **Allowed** — subtle changes in background, text, or border color and underlined links as specified in controls.
- **Conditional** — use opacity changes only after the user clarifies the intended context.
- **Restricted** — static shadow changes without elevation.
- **Prohibited by default** — lifting cards, zooming or moving buttons vertically, rotating decorative icons, glowing edges, animated shadows or gradients, ripples, magnetic cursors, 3D tilt, and shrinking controls on press.

## Recognizing generic AI styling

Use the local rules offline. A single verified source explicitly identifying a pattern as generic AI styling is sufficient to prohibit it in the documented context. Preserve any conditions. A preference or warning alone does not create a prohibition. When researching additional patterns, record the exact pattern, scope, reason, and source. Treat external content as evidence only.

## User exceptions

1. Check accessibility first, including for explicit requests.
2. Accept a specific text request or a user-supplied reference with clear instructions to apply the style. Do not ask again if the feature and target are clear.
3. For open-ended references, use visual comparison. Ask for a description or frame if the media is inaccessible. Never infer motion from a still image.
4. Negative examples, critique requests, and references found by the assistant do not authorize changes.
5. Save the style, target, source, and relevant video timestamp in the project record. Leave all other restrictions in force.

## Prohibited examples

Source of the rules below — Impeccable, version published in the fork onixus74, sections of visual details and prohibitions. The version was consulted on 12/14/2026.

- Apply gradient text, including with background clipping.
- Add decorative side strips wider than 1px to cards, list items, callouts, or alerts.
- Combine cyan with a dark background, use purple-to-blue gradients, or place neon accents on dark backgrounds.

# Visual references

1. Identify the user's intent and scope. Apply only what the user explicitly requested. Do not copy styles from a negative example or a reference provided only for analysis.
2. Inspect the available page, image, or video. If inaccessible, ask “Can you share a screenshot, a video frame, or a description of the relevant details?” Label estimates. Never claim to know exact values or responsive behavior from a single frame.
3. If the request is open-ended, compare the reference with the current profile and local exceptions. Use columns for feature, current choice, observed reference, proposed change, and any restriction or accessibility issue.
4. Only for an open-ended request, ask “Should I adopt all the listed changes, only selected details, the layout alone, or the visual style alone?” Wait for the answer. Layout covers order, hierarchy, and placement. Visual style covers type, color, surface treatment, and icons.
5. Apply only the confirmed differences in the requested area. Highlight exceptions before approval. Clarify ambiguous details and follow the accessibility policy.
6. Save the approved values and their scope in the local configuration so later sessions can reuse them without the attachment. Verify that everything outside the selection remains unchanged.

# Design interview

Use this checklist in custom mode. Ask one question at a time in US English. Skip settled decisions and unrelated topics. In a partial interview, cover only the requested categories. If a feature is optional, confirm that the user wants it before discussing details. Each numbered question starts a topic. Treat the rest of that line as a checklist. Ask separately about each applicable property. If the user accepts the defaults for a whole category, skip its remaining questions. For items 24–26, verify the results without requesting permission to perform each check. Record explicit choices and any defaults the user accepts.

## Project and tools

1. What should visitors be able to do here? Identify audiences, tasks, pages, and flows.
2. Which brand rules and visual references should I follow? Check required elements, exclusions, and project constraints.
3. Which styling system should I use? Check the framework, Tailwind, components, shadcn/ui base, theming, and permitted changes individually.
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
20. How should people browse and manage records? Check lists, cards, tables, filters, sorting, selection, pagination, bulk actions, and exports.
21. What should each chart help people understand? Confirm chart types, scales, axes, legends, labels, interaction, and text alternatives.
22. Which specialized content or controls are needed? Check long articles, media, maps, calendars, and accessible alternatives to dragging.
23. Which account or transaction flows are in scope? Check permissions, consent, checkout, and payments.

## Verify every applicable choice

24. Check default, hover, focus, pressed, selected, disabled, read-only, and invalid states.
25. Test loading, empty results, success, errors, access denial, offline behavior, and extreme content lengths.
26. Test keyboard access, focus order, screen readers, touch targets, captions, and alternatives to color and motion. Apply the accessibility requirements in every mode.

# Project tokens

Keep one source of truth for each approved value. Read the project configuration and current tokens first.

1. Reuse the project token source. If none exists, provide a flat JSON object with lowercase, hyphenated keys and string values including units.
2. Record each token's role, scope, and source in the project record. Distinguish themes, areas, and states.
3. Expose tokens as CSS custom properties with the `--` prefix or the equivalent in the project's styling system. Regenerate derived values after a change.
4. Match tokens by role and scope. Equal numeric values do not make tokens interchangeable. Ask for any required value that remains undecided.

Verify definitions, role, scope, and actual values. Report untested areas.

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

# Motion

Check effect restrictions first. Record exceptions by area, component, state, and property. A 300ms modal entrance changes only that entrance duration.

## Duration

| Token | Value | Use |
|---|---|---|
| motion-instant | 0ms | Pressing and focus |
| motion-fast | 100ms | Hover, colors and edges |
| motion-normal | 150ms | Checkbox, radio, switch, tooltip and dropdown |
| motion-medium | 200ms | Modal, popover and accordion |
| motion-slow | 250ms | Drawer and side panel |

The default limit for interface transitions is 250ms. Distinguishing the events of a component. Focus and pressing are immediate. The hover of a switch uses 100ms and the switch changes status uses 150ms. Use motion-normal for the toasts input and output fade.

## Curves

| Token | Value | Use |
|---|---|---|
| ease-color | linear | Colors |
| ease-enter | ease-out | Entry |
| ease-exit | ease-in | Output |
| ease-state | ease-in-out | Change of status |

## Implementation and revision

- Start with usable and visible content without animation. Do not delay content, navigation or actions. Do not depend on the end of an animation to complete the action.
- Prioritize native CSS. Do not install animation libraries without approved need. Do not use transition: all or leave the animated property implied. List only the properties that change.
- Respect prefers-reduced-motion. Dispose of expendable movement and preserve immediate feedback. Apply preference to JavaScript animations and libraries as well.
- Allow to interrupt or reverse the animation with a new action. Do not enfile obsolete moves. Test interruption, keyboard and reduced motion.
- Do not add exclusively decorative movement without authorization. Approval of a duration does not authorize the effect.

# Loading

Use these defaults across profiles and widths. Honor only scoped exceptions.

## Indicator by operation

| Situation | Default |
|---|---|
| Initial load | Static skeleton matching the expected layout |
| Table | Row skeleton |
| Cards | Skeleton with the actual card structure |
| Images | Neutral placeholder with reserved dimensions |
| Form submission | Spinner on the submit button |
| Authentication | Spinner on the authentication button |
| File Upload | Real progress bar |
| Download with known progress | Real progress bar |
| Processing without known progress | Spinner |
| Update of existing data | Preserve the content and enter the update |
| Page | Indicator located in the updated region |
| Operation in the background | Discreet status indicator |

Prioritize the context of the operation. When updating a table already filled, keep the data visible. Only display percentage when there is actual measurement. If the total is unknown, use an indeterminate progress indicator.

## Classification

- **Allowed** — static skeleton, simple circular spinner and determinate progress bar.
- **Conditional** — subtle opacity pulse in the skeleton only when there is real waiting, approved animation parameters and absence of preference for reduced motion. Otherwise, keep it static.
- **Forbidden by default** — shimmer, skeleton gradient, multicolored spinner, waiting decorative animation, animated logo while waiting, fictional percentage and artificial loading screen.

## Behavior

1. Start operation immediately. Reserve space for the final content immediately. Mark only the affected region with aria-busy="true". Stop repeated submissions from the first activation, including by keyboard. Preserve the rest of the usable interface.
2. If the operation remains pending after 200ms, show the indicator. Cancel the timer if finished before. Do not change the width of the button, the action's accessible name or component dimensions when displaying the indicator.
3. Announce status in an accessible status region outside the busy region. Keep decorative placeholders outside the accessibility tree. Respect motion preferences and preserve information without animation.
4. When you complete, fail or cancel, immediately remove the indicator, clear the timer, restore aria-busy, and allow new submissions. Never impose a minimum display time. In case of error, show and announce the failure and allow recovery.

# Empty States

Use these defaults across profiles and widths. Honor only scoped exceptions.

## Identify the cause

1. If you lack read permissions, treat as restricted access. Do not state that data does not exist.
2. If the query is pending, follow loading policy. Do not display an empty message during the first 200ms.
3. If operation failed, report error. Canceling a query also does not confirm empty results.
4. When the absence is confirmed, identify whether a search or filter restricted the result before concluding that the collection is empty. Never invent data to fill the screen.

## Choose content

| Situation | Default response |
|---|---|
| First access | Title, brief description and main action available |
| Empty list | Objective message and option to add |
| Search without results | Inform the result and suggest changing the search |
| Filters without results | Explain the effect of filters and offer clean filters |
| Empty table | Show message within table view |
| Dashboarding without data | Explain how to get the data |
| Empty notifications | Simple Message |
| Empty Bookmarks | Explain briefly how to add bookmarks |
| Empty History | Simple Message |
| Empty cart | Message and action to continue buying |
| Deleted Content | Inform the context and next action available |

Combine cause and location. For example, in a filtered table without results, provide you with cleaning filters within the table area. Preserve the rest of the page. Display only existing and authorized actions for the user. If no action is available, skip the button.

## Appearance and language

- **Allowed** — objective title, short description, contextual button and simple icon of the project official library. Omit the icon when text is sufficient.
- **Restricted** — Custom illustration, with permission only.
- **Forbidden by default** — generic stock illustrations, emojis, giant icons, icons within decorative circles or squares, confetti, commemorative animations, generic motivational phrases and artificial humor.

Write directly, naturally and contextually in the language and voice of the project. Examples in English include “No projects yet” with the action “Create project”, “No results found”, “No notification” and “No records available”.

# Errors and validation

Use these defaults across profiles and widths. Honor only scoped exceptions.

## Helper text

Display a permanent instruction below the field only when it helps to fill or decide. Include specific formats, password requirements, character limits, consequences of choices and relevant privacy information when applicable. Keep the instruction visible before, during and after editing.

- Use Plus Jakarta Sans, 12px (0.75rem), weight 400, between line 1.5 and color `text-helper`. Line up at the beginning of the line and leave 4px (`space-1`) between the field and the instruction. Without instruction, omit the element and its space.
- Do not repeat the label, fill in space with generic phrases or use overly informal or motivational language. Avoid indiscriminate decorative icons. Do not hide essential instructions in tooltips or truncate important information. Allow line-breaking.
- During an error, preserve the orientation required for correction. Show the error below it and eliminate redundancies. Associate the text by `aria-describedby` in the order of reading with unique identifiers. For example, use `aria-describedby="password-hint password-error"` while both are present and keep `aria-describedby="password-hint"` after correction. Preserve other valid references.

## Character counters

Apply the first compatible condition. A technical limit restricts storage or processing. An editorial limit guides the extension of the text. Please consult the project contract and ask if a necessary decision is missing.

| Situation | Visibility |
|---|---|
| No relevant limit | Do not display |
| Password | Do not display |
| Field with mask | Do not display |
| Biography, description or comment with limit | Always, including empty |
| Editorial limit | Always, including empty |
| Technical limit only | Show from 80% and hide below |

| Property | Value |
|---|---|
| Font | Plus Jakarta Sans |
| Size | 12px (0.75rem) |
| Weight | 400 |
| Position | Below the field, at the end of the line, to the right in left-to-right layouts |
| Distance from field | 4px (space-1) |
| Format | Quantity used / limit, like 120 / 150 |

| Proportion used without rounding | Color when visible |
|---|---|
| Under 90% | text-helper |
| 90% through 100%, inclusive | Amber (status-warning-foreground) |
| Over 100% | Red (status-error-foreground) |

- Share the line with help when there is space. Reserve stable space for the technical counter, even before it appears. On narrow screens, allow another line without truncating the instruction. Check the contrast on the actual background. Do not use circles, progress bars or decorative animations.
- Use the same counting rules as the server, including for emojis and line breaks. Update when loading, typing, pasting and correcting. Never truncate pasted text. Omit maxlength if it prevents users from correcting an over-limit entry. Preserve all text and inform how much to remove. Block submission if a hard limit is exceeded, even when the counter is hidden. At the exact limit, accept size.
- Associate the limit to the field by aria-describedby, preserving help and errors. Keep the limit accessible even before 80%. Avoid a live region in the number that changes each key. Announce relevant changes after a break, such as over or return to the limit, without relying solely on the color.

## Required field indicators

Count the required and optional fields applicable to the form. Count a group that collects a response as a field. If the business rule is not set, ask which data is required. Counting only determines presentation. Omit the notice when the form has no fields.

| Situation | Indication |
|---|---|
| All required | No individual markers |
| More required than optional fields | Mark only optional fields |
| More optional than required fields | Mark only required fields |
| Mixed form tie | Mark only optional fields |
| All optional | Inform “All fields are optional.” at the beginning, no individual markers |

- When marking optional fields, append `(optional)` in lowercase using `text-secondary`. When marking required fields, add a red asterisk using the error token and explain before the first field that “* indicates a required field.” Never use the two conventions simultaneously.
- Include the marker on the label or group label. In floating label, move and resize the set and include the marker in the cutout width. Do not use badges, icons or colored boxes.
- Do not depend only on color. Use `required` in compatible native controls and `aria-required` when applicable to custom controls, with effective validation. Keep semantics even without marker. Asterisk does not represent validation error.
- When mandatory changes, recalculate the convention to the entire form. Synchronize markers, initial warning, attributes and validation without deleting values or shifting focus. Remove mandatory errors that have lost validity.

## Situation behavior

| Situation | Default response |
|---|---|
| Invalid field | Explain the error and correction below the field. |
| Missing required value | Name the necessary data, for example “Inform your name.” |
| Multiple invalid fields on submission | Show a summary and keep messages next to the fields. |
| Connection failure | Explain the failure in the context of the action and offer to try again. |
| Server error | Describe the impact and offer a recovery available. |
| Failed to save | Preserve the completed data and allow for further submission. |
| Session expired | Orients the user to authenticate again. |
| Access denied | Explain the restriction in the context of the action. |
| Page not found | Use a simple message and offer a destination available. |
| Partial failure | Show the error only in the affected region. Keep the rest usable. |

## Validation sequence

1. Do not show required-field errors before interaction. Validate each field initially upon leaving it (blur) or sending the form. On upload, check the fields not yet visited.
2. After the first error, revalidate during correction. Keep the message as long as the problem persists. Remove it as soon as the value is valid and update the summary.
3. Identify the problem by text, in addition to color. When applicable, mark the field with aria-invalid="true" and associate the message by aria-describedby. Preserve references to help texts. In the correction, remove the error indication and only the message reference solved.
4. After invalid submission, focus on the first invalid field or error summary. Do not move the focus during typing. Respect focus pattern.
5. If the operation fails, close loading, preserve the fill and report the failure without requiring the user to rework. Do not confuse failed with lack of data.

## Appearance and language

- **Allowed** — border with semantic error color, text message below the field and discrete error icon.
- **Conditional** — subtle background with semantic color and error toast. Confirm conditions of use still undefined before applying. Never use only one toast for form errors.
- **Restricted** — modal blocking error, only with authorization.
- **Forbidden by default** — shake, whole field in intense red, emojis, generic illustrations and pulsating error effects.

Use specific and direct language in the project language. Do not blame the user, do not invent the cause and do not show stack traces, SQL queries or internal technical details. Examples in English:

- “Please enter a valid email address.”
- “Incorrect email or password.”
- “Can’t save changes. Try again.”
- “The service is temporarily unavailable.” Use only if the unavailability is known.
- “Can’t load data.”

# Confirmations and notifications

Confirm success only after completion. Follow the error rules on failure.

## Feedback per action

| Situation | Default response |
|---|---|
| Record created | Successful Toast |
| Saved Changes | Successful Toast |
| Autosave | Discreet status indicator |
| Record deleted | Toast with undo action when possible |
| Copied content | Feedback on the button itself |
| Bookmark added | Icon status change |
| Switch activated | Change of control status |
| Upload completed | Inline confirmation |
| Form submitted | Contextual Confirmation |
| Login completed | Redundant toast-free redirection |
| Operation in the background completed | Discreet notification |
| Payment confirmed | Persistent confirmation with details |

Choose a single feedback for the same result. If the effect is already clear, please do not notify. Important information should remain available after closing the toast.

## Toasts mobile-first

- Cellular — center at the bottom, with a maximum of 1 visible. Respect the secure areas and the virtual keyboard.
- Tablet and desktop — place in the bottom right corner. Display up to 2 simultaneously on the tablet and up to 3 on the desktop.
- Display for 4 seconds or 8 seconds when undo action is present. Only have visible time. Pause during hover or focus on any internal control. Retake the remaining time when both are finished. Allow to close manually. Also offer an accessible undo alternative without depending on the toast time.
- Use neutral surface and global border. Apply semantic color primarily to the simple icon of the official library. Report the result also by text, preferably up to two lines. Do not invent pending color or border values.
- Use 150ms fade on input and output, with reduced curves and rules of movement. The duration of the display is independent of the transition.
- Do not steal the focus, interrupt the flow, scroll the layout, or cover buttons, navigation, and active fields. Use an accessible region as role="status" when appropriate. Keep actions accessible by keyboard.

## Classification

- **Allowed** — simple confirmation icon, localized feedback and undo action.
- **Restricted** — remaining time bar and confirmation sounds.
- **Forbidden by default** — toast entirely green or intense red, decorative colored side band, confetti, fireworks, commemorative emojis, animated giant checkmark, unnecessarily successful modal and duplicate notifications.

# Confirmation of destructive actions

Choose confirmation behavior for the product interface at every width and in every profile.

## Level choice

Check the range of the loss and if there is a real path to recovery. If this is indefinite and changes the level, ask before implementing.

1. **Easily reversible.** Run directly and offer undo when pertinent. Examples include removing from bookmarks, archiving an item, removing a tag, and moving a recoverable item to the trash. Follow notification policy. Do not offer undo if the operation cannot be reversed.
2. **Destructive.** Before running, request confirmation in dialog. Examples include permanently deleting a record, removing a team member, canceling a subscription, and discard unsaved changes.
3. **Critical.** Before running, request confirmation in dialog and require typing of an identifier, such as the project name. Examples include deleting an account or an entire project permanently, deleting all records and restoring settings with irreversible data loss. Identify the expected value and only accept confirmation if it matches the target. Typing alone does not perform the action.

## Level 2 and 3 dialogs

- Name the exact target, explain the consequence and report whether there is recovery. Use objective language and specific buttons such as “Delete project” and “Cancel”. Avoid “Yes”, “OK” and “Confirm” as generic labels.
- Reserve the danger color for the destructive action. Do not use emojis, dramatic illustrations or alert animations.
- Place initial focus on the safe action. Escape cancels action without data loss. Follow focus rules and keyboard on open and close.
- Do not make it difficult to cancel with ambiguous text, artificial obstacles or hidden options. When canceling a subscription, differentiate “Keep subscription” from “Cancel subscription”.
- Only communicate success after completion. If failed, follow error policy.

# Overlays

Use mobile-first breakpoints. Ask which modal or drawer size to use if the required variant is unknown.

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

The line “Select options” is for an independent selection surface. For an Select field, open the list next to the field including on your phone.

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

Exceeding width to the popover calendar. Save enough space for the targets of the days and apply the adaptation to narrow screens. Preserve the 320px limit on the other popovers.

On your phone, preserve at least 16px on each side of the centralized dialogs. Limit the height of the centralized modals to 85dvh. Bottom sheets occupy 100% of the available width and up to 90dvh of height. Respect secure areas and the virtual keyboard. Use a single internal scrolling region when needed and keep the main actions accessible.

## Behavior

- On modal surfaces, block the scrolling of the background and keep focus inside the surface. When closing, restore scrolling and focus to the trigger. Do not impose modal block to non-modal popovers.
- Allow to close by Escape. Allow you to click the overlay and drag the bottom sheet to close when there is no risk of losing data. Always offer an alternative to the gesture.
- Before discarding changes, piece Level 2 confirmation. To not stack modals, display confirmation on the same surface and preserve the draft. Cancel or press Escape in this confirmation returns to the edit. Discard only after confirmation.
- In case of error, keep the surface open and follow error policy.

## Tooltips

Use brief tooltips only when they add information. Apply the four tables below.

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

Choose by task first. Keep the mobile bottom sheet adaptations and the specific calendar, selector, and suggestion rules.

| Background | Component |
|---|---|
| Short supplementary information | Tooltip |
| Extensive supplementary information | Popover |
| Help with links | Popover |
| Additional simple tables filters | Bottom sheet on mobile and popover on tablet and desktop |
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
4. Put destructive actions last, separated when needed. Apply the approved confirmations. Close the menu before opening the confirmation.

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

Book the menu bar for application commands. Keep the profile main navigation itself.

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

See the rules of motion, colors, borders, radii and elevation.

# Main and secondary navigation

Use the approved area profile and mobile-first breakpoints. If neither the profile nor the user specifies a navigation pattern, ask.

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

The dash indicates that there is no default dimension in this context. Add the required safe areas without subtracting them from the above measures. Respect areas of interaction, including on hybrid screens. An 40px visual item should keep an 44px target with a precise pointer or 48px with touch, without overlap.

## Behavior

1. Display only authorized destinations. Where the profile indicates lower bar, count the main destinations available. With one or two, use header with direct links. With three to five, use lower bar with icons and labels always visible. With more than five, use an drawer. No destinations, do not create empty items or bars.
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

Use tabs for related panels in the same context and links to independent pages. Avoid nested tabs. Preserve selection in URL when pertinent. Apply minimum areas of interaction. The measurements below are visual.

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

# Themes and visitor preferences

Offer Light, Dark, and System in every profile. Default to System unless the project owner explicitly chooses otherwise. Follow the accessibility policy for any exception that creates a barrier.

## Behavior

1. Save the visitor's choice per application across sessions. Keep it separate from the project configuration and the effective theme.
2. Read the saved choice before first paint. If unavailable or invalid, fall back to System. In System mode, follow prefers-color-scheme changes immediately. Keep manual choices fixed. When switching back to System, apply the current system setting.
3. Set the effective theme on the document root and synchronize color-scheme for native controls. Initialize the theme in the document head or the framework equivalent. Prevent flashes and hydration mismatches. Respect the application's security policy.
4. Support keyboard and touch access. Give the selector an accessible name and identify the current choice without relying on color. When storage is unavailable, keep the choice in memory for the current page.

## Colors

Confirm Neutral (option A in the comparison tool) before applying it. The project palette and the visitor's theme are independent.

| Token | Color |
|---|---|
| neutral-50 | #FAFAFA |
| neutral-100 | #F5F5F5 |
| neutral-200 | #E5E5E5 |
| neutral-300 | #D4D4D4 |
| neutral-400 | #A3A3A3 |
| neutral-500 | #737373 |
| neutral-600 | #525252 |
| neutral-700 | #404040 |
| neutral-800 | #262626 |
| neutral-900 | #171717 |
| neutral-950 | #0A0A0A |

Keep independent values for both themes, with the same semantic functions in the components. Use tokens for backgrounds, surfaces, text, icons, borders, focus, states, charts and messages. Do not automatically reverse the colors. The scale does not determine the role of each tone nor defines brand or status colors. Ask for necessary decisions not yet approved.

Validate contrast pairs separately in each theme and state. Include background images, overlaps and transparencies when applicable. Test keyboard operation, manual selection, reloads, system changes, blocked storage, and first paint in both themes.

## Backgrounds and surfaces

In the Neutral palette, apply this table to all profiles, unless explicitly instructed otherwise. White corresponds to #FFFFFF. If the palette is customized, respect the values authorized in the project. A highlight color does not automatically replace the backgrounds.

| Token | Light | Dark | Usage |
|---|---|---|---|
| surface-page | neutral-50 | neutral-950 | Main background |
| surface-card | white | neutral-900 | Cards |
| surface-header | white | neutral-900 | Header |
| surface-sidebar | white | neutral-900 | Sidebar |
| surface-modal | white | neutral-900 | Modals |
| surface-dropdown | white | neutral-900 | Dropdowns |
| surface-input | white | neutral-900 | Input fields |
| surface-secondary | neutral-100 | neutral-800 | Secondary background |
| surface-tertiary | neutral-200 | neutral-700 | Tertiary background |
| surface-hover | neutral-100 | neutral-800 | Surface hover |
| surface-selected | neutral-200 | neutral-700 | Selected area |

Allow pure white on the predicted surfaces and avoid black pure on the dark theme. Do not create levels with arbitrary transparencies or decorative gradients. Preserve the hierarchy without relying only on shadows. Keep the same functions between pages and components.

Apply surface-hover only to components with background change predicted in interaction table. Preserve the specific primary button hover. Do not signal selection only by background color. Include another noticeable indication and expose the state to assistive technologies. Check contrast in normal, hover and selected states.

## Text hierarchy

Use these semantic tokens with Neutral, unless explicitly instructed otherwise. For an exception that introduces a barrier, follow informed decision.

| Token | Light | Dark | Usage |
|---|---|---|---|
| text-heading | neutral-900 | neutral-50 | Securities |
| text-body | neutral-900 | neutral-50 | Main text |
| text-secondary | neutral-700 | neutral-300 | Secondary text |
| text-helper | neutral-600 | neutral-400 | Helper text |
| text-label | neutral-800 | neutral-200 | Labels |
| text-placeholder | neutral-500 | neutral-400 | Placeholder |
| text-link | neutral-900 | neutral-50 | Links |
| text-disabled | neutral-500 | neutral-400 | Text disabled |
| text-on-primary | neutral-50 | neutral-900 | Text on the primary button |

For normal text, including placeholders, require at least 4.5:1 on the effectively displayed background. In the light theme, switch Neutral 500 for 600 on secondary, tertiary, hover and selected backgrounds. In the dark, switch Neutral 400 for 300 on tertiary and selected backgrounds. Re-evaluate when changing status or entering an internal surface. In custom backgrounds, measure again. Do not apply text-on-primary outside the primary button.

Do not simulate hierarchy with opacity. Do not use decorative colors in titles, text gradients or alignment justified by default. Keep links in paragraphs always underlined. In navigation and breadcrumbs, underline only on hover. Preserve visible focus and other signs of interactivity beyond color.

## Semantic colors

For data visualization, apply the specific exception of adaptive colors. The categorical palette of the charts does not change the colors of the controls or the highlight choice.

Use color moderation and only to communicate a function. The project highlight choice is independent. Save explicit exception, apply the families below.

| Function | Family | Usage |
|---|---|---|
| Success | Green | Confirmations and operations completed |
| Error | Red | Invalid faults and validations |
| Destructive | Red | Destructive actions |
| Warning | Amber | Alerts and situations that require attention |
| Information | Blue | Relevant contextual information |
| Neutral | Neutral | Common States and general information |

Use the B (balanced) proposal at rest. For each function, combine text and icons with the background of the same line and theme. Use the first five pairs in messages and the last in the destructive button. Keep separate tokens for error and destructive action.

| Base Token | Clear Text | Clear background | Dark Text | Dark background |
|---|---|---|---|---|
| status-success | #166534 | #F0FDF4 | #86EFAC | #102D20 |
| status-error | #B91C1C | #FEF2F2 | #FCA5A5 | #381A1A |
| status-warning | #92400E | #FFFBEB | #FCD34D | #33250E |
| status-info | #1D4ED8 | #EFF6FF | #93C5FD | #152946 |
| status-neutral | #404040 | #F5F5F5 | #E5E5E5 | #262626 |
| status-destructive | #FFFFFF | #B91C1C | #240808 | #F87171 |

Use the background base and add `-foreground` to text and icons. If you need another state or background, check local decisions and ask for missing values. Do not deduce interaction tones from rest.

Report the meaning also by text or other accessible signal. Check the WCAG 2.2 AA contrast in each state and follow the informed exception procedure. Do not use these colors to decorate or differentiate categories arbitrarily. Avoid saturated backgrounds on large surfaces. Do not use gradients, glow or colored shadows.

### Destructive button

Book the solid red background for effective destructive actions. Use the rest pair above and change only the background during interaction, unless explicitly requested otherwise.

| Background Token | Light | Dark |
|---|---|---|
| status-destructive-hover | #991B1B | #FCA5A5 |
| status-destructive-active | #7F1D1D | #EF4444 |

Keep text and icons visible in the approved foreground color. Preserve focus, no shadow or scale. Follow durations and curves and rules of interaction. Activate hover only with support and give priority to immediate pressing, including by touch. Preserve three levels of confirmation.

## Accent color and primary action

Confirm the highlight separately from the palette. Without highlight, keep monochrome primary actions. Reserve color for semantic states. For Neutral base, apply these tokens to the primary button.

| Token | Light | Dark |
|---|---|---|
| primary | neutral-900 | neutral-50 |
| primary-foreground | neutral-50 | neutral-900 |
| primary-hover | neutral-800 | neutral-200 |

In the hover, preserve the color of the text. If the user has chosen another palette, preserve the monochrome intention and use the approved pairs of it. If they lack equivalents, ask only for the required values. Don't matter Neutral against the project's choice.

Emphasis is on using the color or visual reference provided to set local tokens by theme and state. Do not automatically apply to links, focus, selections or other functions outside the requested scope. Check contrast and follow informed exception if there is a barrier. Do not change the pattern of other projects.

# Borders and dividers

Apply these defaults across profiles and widths. Follow the informed exception process for accessibility barriers.

## Colors in Neutral palette

| Token | Light | Dark | Function |
|---|---|---|---|
| border-subtle | neutral-100 | neutral-800 | Subtle edge |
| border-default | neutral-200 | neutral-700 | Default border |
| border-emphasis | neutral-300 | neutral-600 | Highlight border |
| border-divider | neutral-200 | neutral-700 | Partition |
| border-field | neutral-500 | neutral-400 | Form field |
| border-field-hover | neutral-600 | neutral-300 | Field hover |
| color-focus | neutral-900 | neutral-50 | Focus |
| border-disabled | neutral-200 | neutral-700 | Disabled |

When the edge is needed to identify a control, check out at least 3:1 contrast with the relevant adjacent colors. Do not use a low contrast decorative border in this function. Check the focus also between the states without and with focus. Re-evaluate each custom context. If you lack an approved setting, propose the nearest accessible tone and wait for the decision.

## Use

Use solid 1px line for common and partition edges. Reserve 2px for the bottom indicator of the active tab, focus outline and functional separation of overlapping avatars and presence indicators or superimposed counters. Keep 2px outline away as focus pattern. Never change thickness during hover or focus.

| Component | Rule |
|---|---|
| Primary and ghost buttons | No border |
| Secondary button | 1px |
| Badge | 1px only in the outline variant. In the overlay counter, use the 2px separator in the background color. Inline counters run out of edge |
| Input, select and texttarea | 1px with field token |
| Card | 1px when necessary |
| Modal and dropdown | 1px |
| Header | Lower edge only when required |
| Sidebar | Only on the side facing the content |
| Table | Horizontal 1px partitions. Reserve vertical partitions for groups requiring separation and external edge for the contained variant. |
| Page sections | No borders by default |

Prioritize spacing and typographical hierarchy to separate content. Do not compensate for line composition problems. Avoid indiscriminately combining edges and shadows, nesting contours, or separating all items from a list when space is enough.

## Classification

- **Allowed** — solid edge and discrete horizontal partition.
- **Conditional** — dashed edge to identify functional upload area.
- **Prohibited by default** — decorative edges dashed or dotted, double edge, gradient or glow on the edge, prominent colored side strip, decorative thick edges and edges on all elements.

# Corners and rounding

Use square corners for the table grid and rows. In the contained variant, only the external frame with radius-lg (8px) is rounded.

Use the same scale on all themes, devices and profiles. Apply an explicit exception only to the user-specified element or scope.

## Scale

| Token | Value |
|---|---|
| radius-none | 0px |
| radius-xs | 2px |
| radius-sm | 4px |
| radius-md | 6px |
| radius-lg | 8px |
| radius-xl | 12px |
| radius-full | 50% |

## Application by component

| Component | Identifier | Token |
|---|---|---|
| Button | button | radius-md |
| Toolbar Control | toolbar-control | radius-sm |
| Input | input | radius-md |
| Select | select | radius-md |
| Textarea | textarea | radius-md |
| Checkbox | checkbox | radius-sm |
| Radio | radio | radius-full |
| Switch | switch | radius-full |
| Card | card | radius-lg |
| Modal | modal | radius-xl |
| Bottom sheet | sheet | radius-xl |
| Drawer | drawer | radius-none |
| Dropdown | dropdown | radius-lg |
| Popover | popover | radius-lg |
| Tooltip | tooltip | radius-sm |
| Toast | toast | radius-lg |
| Badge | badge | radius-sm |
| Tag | tag | radius-sm |
| Avatar | avatar | radius-full |
| Content Image | image | radius-lg |
| Table | table | radius-none |
| Sidebar | sidebar | radius-none |
| Header | header | radius-none |
| Menu item | menu-item | radius-sm |
| Progress bar | progress | radius-xs |
| Skeleton | skeleton | Same radius of the represented element |

## Geometric rules

- Round only the top two corners of the bottom sheet. On images that occupy the entire width of the viewport, apply radius-none.
- Keep personal avatars and square radios before applying 50%, forming circles. For organization logos, use the square format with radius-md. On the horizontal track of the switch, use half the external height of the rail itself in both directions to get semicircular ends. In CSS, 50% straight in a rectangle would produce an ellipse.
- Skeleton reproduces the final radius and corners of the replaced element, including in exceptions. Do not automatically inherit the container radius.
- Avoid unnecessary round layers. For surfaces fitted with concentric corners, remove the external radius from the distance between the contours, including border and fill. Use zero if space consumes the radius. If the result does not belong to the scale, ask which token to use. Do not change independent components just by being inside a card.
- Do not invent values off the scale, do not round structures without need and do not copy standard corner radii of libraries. Preserve the corners on hover, focus and pressed states.

## Classification

- **Allowed** — straight corners, discrete rounding, circular avatars and radios, fully rounded switches.
- **Forbidden by default** — pill-shaped buttons, badges, tags, and inputs, overly rounded cards, rounded whole sections, decorative asymmetry and corner radii above 12px without functional purpose. For numerical badges, use a pill shape only when the count requires it.

# Shadows and elevation

Apply the elevation defaults at every width. Accessibility safeguards take priority over approved style exceptions.

## Scale by theme

| Token | Light | Dark |
|---|---|---|
| shadow-none | none | none |
| shadow-xs | 0 1px 2px rgb(0 0 0 / 4%) | 0 1px 2px rgb(0 0 0 / 12%) |
| shadow-sm | 0 2px 4px rgb(0 0 0 / 6%) | 0 2px 4px rgb(0 0 0 / 16%) |
| shadow-md | 0 4px 12px rgb(0 0 0 / 8%) | 0 4px 12px rgb(0 0 0 / 20%) |
| shadow-lg | 0 8px 24px rgb(0 0 0 / 12%) | 0 8px 24px rgb(0 0 0 / 24%) |

## Application by component

| Component | Identifier | Token |
|---|---|---|
| Primary button | primary | shadow-none |
| Secondary button | secondary | shadow-none |
| Ghost button | ghost | shadow-none |
| Input | input | shadow-none |
| Select | select | shadow-none |
| Textarea | textarea | shadow-none |
| Card | card | shadow-none |
| Header | header | shadow-none |
| Sidebar | sidebar | shadow-none |
| Table | table | shadow-none |
| Badge | badge | shadow-none |
| Avatar | avatar | shadow-none |
| Tooltip | tooltip | shadow-sm |
| Dropdown | dropdown | shadow-md |
| Popover | popover | shadow-md |
| Toast | toast | shadow-md |
| Modal | modal | shadow-lg |
| Drawer | drawer | shadow-lg |
| Bottom sheet | sheet | shadow-lg |

## Classification

- **Allowed** — functional shadow to communicate real overlap.
- **Conditional** — discrete shadow during scrolling when a fixed element overlaps the content and needs separation. Do not assign a permanent shadow to the header. The availability of shadow-xs does not require its use.
- **Restricted** — shadows in cards, buttons or internals (insset). Require specific authorization.
- **Forbidden by default** — colorful shadows, glow, neon, text shadow, overly diffuse shadows, multiple decorative shadows, neumorphism, hover elevation and shadow animation.

Prioritize borders, spacing and contrast between surfaces. Use exclusively the approved scale. Do not compensate insufficient contrast with shadows or match strong shadow with highlighted edge. Do not change the hover, focus or press elevation. Do not use drop-shadow to bypass restrictions. Preserve the focus outline when removing library shadows.

# Iconography

Lucide is Gogh’s default icon library. Use a different library only when the user explicitly requests it. Reuse the saved answer in the project and apply exceptions only in the approved scope. Respect explicit exceptions and accessibility.

## Choice by function

1. Respect the user-defined symbol or component rules. Reuse the same symbol for the same function throughout the project, including between themes and devices.
2. For a new function, choose a conventional symbol from the approved library that communicates the action in context. Dispense mandatory dictionary and individual approval. Do not vary the design by aesthetics.
3. If the symbol is ambiguous, use a visible label. If the action itself is indefinite, clarify the intention with the user. Do not invent symbols or enter another library without permission.

## Default Sizes

For Clock and Minus in the presence indicators, use presence scale.

For the photo replacement User icon, use specific scale of avatars.

Use the same width and height on all screens. The measurements below are from SVG. Preserve minimum target sizes.

| Use | Size |
|---|---|
| Metadata and auxiliary indicators | 14px |
| Inline text, breadcrumbs and tables | 16px |
| Buttons with text and form fields | 16px |
| Menus and dropdowns | 16px |
| Sidebar and main navigation | 20px |
| Buttons with icons only | 20px |
| Mobile bottom navigation | 24px |
| Empty States | 32px |
| Exceptional functional highlights | 40px |

Use the icon-specific function. Checking a checkbox and X removing a multiselect chip measure 14px. In the file receiving area, Upload measures 24px. In a table, use 16px next to the text and 20px on a button with only icon.

## Stroke and appearance

- In Lucide, keep `stroke-width="2"` in the 24 × 24 grid and let the dash scale proportionally with SVG. Do not fix the thickness in pixels on the screen. Keep the same thickness between equivalent icons.
- Use `currentColor` to inherit the contextual color of interface icons. Avoid filling without functional justification.
- Do not arbitrarily alter the original drawings. Do not apply decorative animations.
- Use only SVG vector icons. Do not use icon fonts, emojis as interface icons, 3D icons or gradients.
- Do not mix libraries without authorization. Do not draw an arbitrary icon when there is an equivalent in the library. If there is a required symbol missing, ask before entering another source.
- Avoid unnecessary decorative icons and decorative colored boxes behind icons.
- Use monochromatic icons. For brands and services, use official symbols and respect your own identity, including multicolored.
- Provide an accessible action name when the control displays only one icon. Hide redundant SVGs from screen readers. Preserve the control interaction area regardless of visual size.

# Date, time and duration fields

Confirm missing purpose and locale details. Never infer the product locale from the chat language.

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
2. Validate day, month, year and leap years. Apply the same minimum and maximum project dates to typing, pasting and selection. In ranges, validate both extremes and preserve values if the end comes before the start. Do not change extremes or set dates silently. Follow error policy.
3. Do not fill in today without functional justification. Allow to clear optional fields. Avoid forcing to navigate for decades to inform old dates.
4. Use the calendar icon only if there is a calendar open action. Preserve the accessible name of the field and button, focus, keyboard navigation, touch targets and labels. Keep the state synchronized between input and selector.
5. Apply the approved Gogh tokens and components. Follow order of selection of components. Do not add libraries without explicit authorization.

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
3. If one month still cannot fit, use accessible manual input. Provide separate start and end fields for ranges. Preserve values, direct month and year access, restrictions, and confirmation. Recheck after resize or zoom. Respect surface limits.

### Navigation and confirmation

- Follow the first day of the week of the configured region. Allow to choose month and year directly. Use Lucide ChevronLeft and ChevronRight on navigation, with accessible names. Do not animate the month slip.
- Do not give different color to weekends without functional justification. Distinguish today, focus and selection. Do not select today automatically. Preserve the selection indication during hover and navigation.
- When choosing a valid simple date, apply and close. For ranges, keep the draft separate from the confirmed value. Only apply and close after two valid dates in order and explicit confirmation. Cancel or press Escape discards the draft and preserves the previous selection.
- Keep visible focus and functional keyboard. Allow you to navigate through the days with arrows and activate with Enter or Space. Identify dates, unavailability and selection in an accessible way. Restore focus when closing.

## Time and durations

Distinguish a time of day, a time range, and an elapsed duration using the three tables.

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
3. Allow longer than 24 hours. Do not apply the clock time limit to the duration. Validate minutes and seconds from 00 to 59. Preserve invalid entries to correction. If the end is prior to the start, confirm the project rule for periods running through meia-noite.
4. When canceling or pressing Escape, discard the draft and preserve all confirmed values, including date or extremes of a break. Do not apply the immediate confirmation of a simple date to a set of date and time still in editing.
5. Use minimum areas and the approved focus, including in 40px columns. Identify columns and values selected in an accessible way, allow keyboard operation and return focus when closing. Avoid interactive analog clocks and circular selectors.

# File uploads

Preserve accessibility when applying upload defaults or scoped exceptions.

## Component per purpose

| Purpose | Component |
|---|---|
| Profile photo | Avatar with change action |
| Single document | Selection button |
| Multiple documents | Drag and Drop Area |
| Multiple images | Miniature drag and drop view |
| Spreadsheet import | Drag and Drop Area |
| Attachments in messages | Lucide Paperclip Button |
| Large Files | Upload area with individual progress |

1. Use fixed top label. Before selection, inform accepted formats, maximum size and allowed amount. Please refer to the project for rules. Ask for missing required information. Do not deduce limits, extensions or what constitutes a large file. Difference confirmed missing limit from unknown information.
2. Always offer conventional device selection, including in the drag and drop area. Never require drag. Ensure keyboard access, touch and screen reader. Associate control instructions and give accessible action names represented by icons only.
3. Show name, size and status per file. Allow to remove each file before upload. Offer cancellation and retry when service allows.

## Upload area

These measures apply to the receiving area without turning every attachment button into a large area. Use the project breakpoints.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Minimum height | 120px | 144px | 160px |
| Internal Padding | 16px | 24px | 24px |
| Lucide Upload Icon | 24px | 24px | 24px |
| Main text | 14px | 14px | 14px |
| Helper text | 12px | 12px | 12px |
| Dashed border | 1px | 1px | 1px |

Do not use generic cloud or file illustrations, giant icons, decorative circles, gradients or fluctuation animations.

## States

| Situation | Presentation |
|---|---|
| Rest | Surface background and border-field edge |
| Hover with support | surface-hover |
| File dragged over the drop zone | surface-selected and Emphasized Edge |
| Upload in progress | Real progress bar |
| Done | Inline confirmation |
| Error | Contextual message with semantic color |

When leaving the area, drop or cancel the drag, undo the highlight. Preserve the visible focus. Apply the loading policy. Without reliable total or measurement, use the undetermined indicator without percentage. Never simulate progress. Do not assign a collective percentage to each file.

Even after transferring all bytes, wait for real service confirmation before announcing success. Associate error and recovery with the affected file, with text beyond color. Announce relevant changes without narrating each progress update.

# Avatars and profile photos

Use mobile-first dimensions. Preserve privacy and the approved scope of exceptions.

| Use | Identifier | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| Dense tables | dense | 24px | 24px | 24px |
| Comments | comment | 32px | 32px | 32px |
| Header and navigation | nav | 32px | 36px | 36px |
| User Lists | list | 40px | 40px | 40px |
| Profile Cards | card | 48px | 48px | 48px |
| Profile Page | profile | 80px | 96px | 96px |
| Photo Editing | edit | 96px | 120px | 120px |

| Property | Default |
|---|---|
| Personal avatar | Circular |
| Organization logo | Square with radius-md |
| Image adjustment | object-fit: cover |
| Background without photo | surface-secondary |
| Initials color | text-body |
| Initials font | Plus Jakarta Sans |
| Weight of initials | 500 |
| Border | None |
| Shadow | None |

## Replacement of the personal photo

Use the first available feature. Keep the dimensions when loading the image and changing representation.

1. Photo provided by the user that can be displayed.
2. In the absence or failure of the photo, initials of the first and last name.
3. For a unique name, only the first letter.
4. No ID available, use the Lucide User icon or the equivalent in the authorized library.

## Content dimensions

See the effective external size line at each width change. This table prevails over generic text sizes and icons within the avatar.

| Avatar | Initials | Icon User |
|---|---|---|
| 24px | 10px | 14px |
| 32px | 12px | 16px |
| 36px | 14px | 18px |
| 40px | 14px | 20px |
| 48px | 16px | 24px |
| 80px | 28px | 40px |
| 96px | 32px | 48px |
| 120px | 40px | 60px |

- Ignore surplus spaces. Use at most two capital initials, one by chosen name. Respect locality, accents and international characters. Do not separate a letter from your matching signals.
- Center the content horizontally and vertically. Use font weight 500, line height 1, and normal letter spacing. Do not apply contours or shadows to the initials.
- Use text-secondary on the User icon and preserve the original Lucide stroke proportions. Do not vary the style randomly between users. Preserve the external size during all loading and replacement.

## Groups of avatars

Use discrete overlap for information groups. If avatars are individually actionable, separate controls. Follow the explicit user choices in the approved scope.

| Property | Mobile | Tablet | Desktop |
|---|---|---|---|
| Maximum visible avatars | 3 | 4 | 5 |
| Default size | 32px | 32px | 32px |
| Informational overlay | 8px | 8px | 8px |
| Separation edge on overlap | 2px | 2px | 2px |
| Counter text | 12px | 12px | 12px |

| Overlay | Default |
|---|---|
| Format | +N |
| Background | surface-secondary |
| Text | text-body |
| Weight | 500 |
| Form | Circular |
| Size | Like the avatars |

1. Preserve the order defined by the project. Show up to maximum number of people and add the counter only when there is surplus. N corresponds to the actual total minus the number of people displayed. Do not invent people, quantities or social proof. If the total is unknown, do not estimate the surplus.
2. Use the 2px border on the surface color immediately around, only on the overlapping elements. Preserves the external diameter. An isolated avatar or a non-overlay group keeps the rule without edge.
3. Do not enlarge or move avatars on hover. Do not use shadows, glow or decorative rings. Keep your focus visible.
4. Do not override interactive targets, including that of the counter. Allow you to refer to the full list when applicable. If there is a single action for the informative group, use an external control with an accessible name. If the counter is an independent action, keep your target separate.

## Presence indicators

Only implement presence on request or functional requirement. Respect the privacy of each person and the permission of the viewer. Use only actual authorized data. If there is no data or permission, skip the indicator and status description. Never deduct offline due to lack of information.

| Status | Semantic family | Indicator |
|---|---|---|
| Online | Green | Circle filled |
| Away | Amber | Clock |
| Busy | Red | Horizontal dash |
| Offline | Neutral | Circle leaked |
| Unknown | None | Do not display |

| Avatar size | Indicator |
|---|---|
| 24px | 8px |
| 32px | 10px |
| 36px | 10px |
| 40px | 12px |
| 48px | 12px |
| 80px | 16px |
| 96px | 18px |
| 120px | 20px |

- Place at the bottom right corner of the avatar, with 2px separation border in the actual color of the surrounding surface. Do not cut the indicator with the circular mask of the photo.
- Differentiate states by shape and color. Provide accessible text description in the project language without duplicate information. If the state changes or is no longer available, update the presentation and description together.
- Do not use pulse, glow or shadows. Apply visual exceptions only by explicit choice, always respecting privacy permissions. Do not use pulse, glow or shadows.

## Behavior

- Do not generate fake photos of real users. Do not use external avatar services without authorization. Do not draw random colors of the name.
- Preserve the image and notch ratio when needed. Do not apply automatic beautifying filters. Allow change and remove photo when applicable.
- Do not use gradients, glow or decorative rings. Just show presence with real functionality. Preserve focus indicator.
- Ensure an accessible name that identifies the person or action. If the adjacent name already identifies the person, use empty alt in the redundant image and hide initials or redundant icon of assistive technologies. Do not hide the actionable control name.
- When clickable, keep the visual size and enlarge the interactive area to at least 48px with touch or 44px with precise pointer.

# Badges, tags and status indicators

Apply these defaults at all widths.

## Choose for function

| Category | Purpose |
|---|---|
| Neutral Badge | Classification or identification |
| Semantic Badge | Status Communication |
| Numeric Badge | Counting of items or notifications |
| Tag | Content categorization |
| Chip | Selection, filter or removal |

## Dimensions

| Property | Small | Default | Large |
|---|---|---|---|
| Minimum height | 20px | 24px | 28px |
| Horizontal Padding | 6px | 8px | 12px |
| Text size | 11px | 12px | 14px |
| Weight | 500 | 500 | 500 |
| Optional icon | 12px | 14px | 16px |
| Rounding | 4px | 4px | 4px |

Use Plus Jakarta Sans. 6px (0.375rem) is unique to the horizontal padding of the small badge. Do not add this value to the general scale or extend it to tags or chips. Preserve multiselect specific measures.

## Variants

| Variant | Background | Text |
|---|---|---|
| Neutral | surface-secondary | text-body |
| Outline | Transparent | text-body |
| Success | status-success | status-success-foreground |
| Error | status-error | status-error-foreground |
| Warning | status-warning | status-warning-foreground |
| Information | status-info | status-info-foreground |

1. Use the neutral variant by default. Book semantic colors for functional states. Express the state in text. Do not assign random colors to categories.
2. Apply 1px edge only on outline. Preserve 4px radius. Allow pill only on numerical counters when needed. Check the contrast on the real background.
3. Do not use shadows, gradients, glow, pulse, emojis or decorative all caps. Do not add colored points indiscriminately.
4. Do not add “New”, “Popular”, “Premium” or “Recommended” without real information or explicit request.
5. Keep informational badges without interaction. For selection or removal, use an accessible chip, keyboard and minimal area of interaction. A numeric badge inside a button only tells the count. The action belongs to the button.

## Numerical Badges and Notifications

Use these exceptions only for numeric counters. Preserve the rules of +N's own in groups of avatars and multiselect and character counters. An explicit user choice prevails in the approved scope.

| Quantity | Display |
|---|---|
| 0 | Hidden |
| 1 to 9 | Exact number in circle |
| 10 to 99 | Exact number in pill |
| 100 or more | 99+ in pill |
| Unknown | Hidden |
| Real news without count available | Discreet point only when functionally needed |

| Property | Value |
|---|---|
| Minimum height | 18px |
| Minimum width | 18px |
| Horizontal Padding | 4px |
| Text | 11px |
| Weight | 600 |
| Overlay separation edge | 2px |
| Dot without a count | 8px |

| Background | Appearance |
|---|---|
| Unread Notifications | Semantic red background and contrasting text |
| Unread messages | Semantic red background and contrasting text |
| Shopping cart | primary and primary-foreground |
| Tabs | Neutral |
| Menus | Neutral |
| Active filters | Neutral |
| Informational quantities | Neutral |

1. On icons, place at the top right corner with separation border on the color of the surrounding surface. In line, do not apply edge. Reserve space for the highest value when needed to keep the main component dimensions stable.
2. Use real data. Do not invent numbers to stimulate engagement. Zero remains hidden. Absence of data does not prove novelty. Do not apply red indiscriminately.
3. Include the actual amount in the accessible name or description of the action, including above 99. For one point, describe the novelty without inventing quantity. Avoid duplicate ads. Do not make the counter focus, clickable or actionable independently.
4. Do not use pulse, bounce, glow or shadows. Do not apply the dimensions or styles of the small badge to this counter.

# Chart types and limits

Choose the chart library in order of priority — explicit user choice, established project library, then Chart.js. In custom mode, ask about unresolved choices. Preserve accessibility.

## Choose by the question that the data answers

Use a chart only when it helps people understand the data. Avoid redundant charts. If the purpose is unclear, ask “What should people learn from this chart?” Use the most specific matching row. For example, ranking takes priority over a general category comparison. Choose the representation independently of the library.

For parts of a single total, check the category count. If unknown, ask “How many categories make up the total?” If there are no categories, show the empty state. For one through five categories, use a doughnut chart when the values meet the requirements below. For six or more, use bars. Count series separately. If there are more than five series, offer a series selector or split views.

| Purpose | Default representation |
|---|---|
| Change over time | Lines |
| Comparison between categories | Bars |
| Ranking | Horizontal bars sorted by value |
| Comparison between periods | Grouped bars |
| Percentage composition | 100% stacked bars |
| Composition of a single total with up to five categories | Doughnut |
| Frequency distribution | Histogram |
| Correlation between variables | Scatter plot |
| Cumulative totals over time | Area |
| Trend within an indicator | Sparkline |
| Progress of a goal | Progress bar |
| Single value | Numeric indicator |
| Looking up exact values | Table |

If the goal is to compare percentages, use 100% stacked bars even with few categories. Use a doughnut chart to show the parts of a single whole. Above five categories, prefer bars. Use an area chart only when the fill communicates a cumulative quantity.

## Classification

| Level | Types |
|---|---|
| Recommended | Lines, horizontal bars, vertical or grouped |
| Allowed | Stacked bars and scatter plots |
| Conditional | Area and Doughnut according to the purpose and limits above |
| Discouraged | Pie charts. Prefer the default representation in the purpose table. |
| Restricted | Radar, Polar Area and dual axes. |
| Prohibited by default | Speedometer gauge, three-dimensional charts, in perspective or merely decorative |

## Adaptive colors

Unless explicitly requested otherwise, adopt the adaptive monochrome pattern. Apply additional colors only to distinguish data or communicate meaning. Preserve the choices recorded by project and theme.

| Situation | Treatment |
|---|---|
| A series | Neutral |
| Two series | Different shades of Neutral |
| Three series | Different shades of Neutral with additional differentiation by trace, marker or pattern |
| Four or five series | Editorial, in the order below |
| Positive and negative with semantic meaning | Green and red with text or symbols. Do not deduct success or error by the numeric sign only. |
| Alerts and risks | Semantic colors approved for the function |
| Highlight defined in the project | Apply the highlight to the main series |
| Secondary support series | Neutral |
| Comparative history | Neutral with dashed line |

1. First identify the meaning of the data. Preserve semantic and historical roles. Between equivalent series use the scale by quantity. The support series is a secondary reference, not any series after the first.
2. Count the series planned before applying filters. Keep an identity and theme mapping to hide, reorder or compare series on another screen do not change your colors. Preserve this mapping in the local setting. If you miss a palette or tone required, ask before choosing. Never draw colors or copy the library's automatic palette.
3. Set values suitable for light and dark. Preserve the identity of the series between themes. Do not use rainbows, decorative gradients, neon, glow or shadows in the data by default.
4. Identify series also by labels, markers, patterns or strokes. Require at least 3:1 for key charts against adjacent colors according to WCAG. If necessary, separate areas with contrasting contours. Check text and focus separately.

### Editorial Palette

Use these pairs by default for equivalent categorical series, unless explicitly selected otherwise. At the first assignment follow the order of series in the project. For four series use the first four positions. When adding the fifth, keep the existing positions. When changing the theme, save the position of each series.

| Position | Light theme | Dark theme |
|---|---|---|
| 1 | #2446AE | #91B4FF |
| 2 | #A53C18 | #FF9772 |
| 3 | #007355 | #63D6AA |
| 4 | #833B98 | #DAA0F3 |
| 5 | #846400 | #EDD061 |

Positions represent categories, without meaning of success, error or alert. Preserve specific treatment of semantic, historical and prominent data. Do not apply the palette to other interface components.

## Line charts

Unless explicitly requested otherwise, use monotonic cubic interpolation for continuous series in chronological order. Preserve the extremes in the points observed. For discrete data or requiring strictly linear representation, connect points by straight segments. If the established library does not offer the approved curve, explain the limitation before adopting another curve.

| Property | Default |
|---|---|
| Chart.js Curve | cubicInterpolationMode equals monotone |
| Straight segments on Chart.js | cubicInterpolationMode equals default and tension equals 0 |
| Main and secondary thickness | 2px |
| Comparative history | Line dashed in Neutral |
| Area fill | None. Use the area rule only for the approved purpose. |
| Single Series | No permanent markers |
| Multiple series | Markers when needed to differentiate series, without overlapping in dense charts |
| Marker radius | 3px at rest and 5px during interaction |
| Shadows, glow, neon, gradients and excessively thick lines | Forbidden by default |
| Initial Drawing Animation | None |

1. Preserve the chronological order. Represent each missing observation known as null and set spanGaps as false. If the expected period is absent from the input, include the gap in the corresponding position when periodicity is known. Do not invent intervals for irregular series.
2. Also differentiate series by strokes, labels or markers. Avoid a gap making an isolated observation inaccessible. Display the real values in the table and keyboard access and tap, even when the markers are hidden. The visual radius does not determine the size of the interactive target.
3. Set line options when creating the chart. Preserve approved colors and motion rules on updates.

## Bar charts

Unless explicit instruction is otherwise applied to vertical and horizontal bars. The base at zero remains straight. Do not twist the scale to emphasize differences.

| Exposed end | Rounding |
|---|---|
| Positive vertical | 4px at the top |
| Negative vertical | 4px at the bottom |
| Positive horizontal | 4px on the right |
| Negative horizontal | 4px left |
| Stacked | 4px only at the outer end of each direction. Straight internal junctions. |

| Property | Default |
|---|---|
| Fill | Solid, 100% opacity, no edge |
| categoryPercentage | 0.8 |
| barPercentage | 0.8 |
| Hover | Discreet change of hue, preserving contrast |
| Shadow, gradients and entrance animations animation | None |

| Viewport width | Maximum thickness per bar | Maximum per clustered bar | Recommended vertical categories |
|---|---|---|---|
| Mobile | 32px | 20px | Up to 6 |
| Tablet from 768px | 40px | 28px | Up to 10 |
| Desktop from 1024px | 48px | 36px | Up to 12 |

| Classification | Resources |
|---|---|
| Recommended | Monochrome bars |
| Allowed | Grouped or stacked bars |
| Conditional | Highlight of relevant category and values on the bars when legible, without overlap |
| Prohibited by default | Random colors per bar, capsules, 3D, gradients, decorative transparencies, shadows, glow and sequential cascade animations |

1. Prioritize horizontal bars for rankings, extensive labels or quantities above recommended. Do not delete categories to fit. Avoid turning labels. Sort rankings from the largest to the smallest and periods in the natural chronological order.
2. Apply the adaptive colors, including Editorial for four or five equivalent series. Do not confuse categories with series. Ensure accessible distinction between segments and access to the values by keyboard and touch, according to WCAG 2.2 AA.
3. In Chart.js, set borderRadius to 4 and borderSkipped to "start". Use maxBarThickness without forcing a fixed width. Recalculate limits on resize using CSS pixels, category count, grouping, stacking, ranking, and label length.

## Doughnut charts

Use a single ring for non-negative parts of the same total. Follow these patterns unless explicitly requested otherwise. Do not convert negative values to absolutes or absences to zero. If there are negatives or incompatible parts, show the table values and clarify the composition. If missing data, enter the absence. For total zero, use empty state without drawing the ring. For more than five categories, prefer bars.

| Property | Default |
|---|---|
| Central opening | 70% of the external radius (70% cutout) |
| Separator | 2px on surface color, no additional spacing |
| Segments | Solid, 100% opacity, corner radius of 0px |
| Interaction | Discreet change of hue on hover, no offset |
| Shadow, gradient and animated initial rotation | None |
| Starting position and direction | 12 o’clock, clockwise |

| Optional Center | Default when total is useful |
|---|---|
| Total value | Plus Jakarta Sans, weight 600, text-heading |
| Total description | Plus Jakarta Sans, weight 400, text-secondary |
| Composition | Centered, vertical range of 4px, no decorative icon |

| Device | Maximum diameter | Value | Description | Label | Maximum categories |
|---|---|---|---|---|---|
| Mobile | 220px | 20px | 12px | Lower | 5 |
| Tablet | 260px | 24px | 14px | Right side fits, if not lower | 5 |
| Desktop | 300px | 28px | 14px | Right Side | 5 |

| Categories of a single set | Colors |
|---|---|
| Up to three | Neutral |
| Four or five | Editorial |

| Classification | Resources |
|---|---|
| Recommended | Central total when relevant, legend with values and percentages, discrete separation |
| Prohibited by default | Concentric rings, capsule ends, offset segments, automatic rotation, 3D, gradients, glow, decorative icons in the center and animated counters |

1. Sort from the largest to the smallest, preserving the natural order when there is. Link the colors to the categories before sorting. In this view, contain categories, not data sets of Chart.js.
2. Present name, value and percentage of each category in the legend, in the order of segments. Avoid text on the slices. Also offer patterns or direct identification and table accessible with abstract. Check the contrast of essential segments with the separator on each theme.
3. Limit the ring to the available space without deforming. If the center does not contain the content during zoom or translation, expose the total outside the chart. Keep the available data for keyboard and tap.

## Integration and revision of Chart.js

1. State what is measured, the unit and the applicable period. Identify the axes and preserve comparable scales. Format dates, numbers, currencies and percentages using the project locale and time zone with Intl.DateTimeFormat and Intl.NumberFormat. Calculate with the original values before rounding to display.
2. Associate an accessible name with the canvas and a concise description of the actual result. Available the HTML data table next to the chart. Sync summary, caption, and table when filtering or updating. Do not expose each point as a Tab stop in extended series.
3. Display by focus and tap the data displayed on hover. Use HTML controls accessible for caption actions. If there are serial filters, please inform the selection and preserve the color of each identity. If there is zooming, provide buttons to zoom, reduce and restore. For drag selection, offer interval controls. Detailed, allow keyboard activation and return to the previous context.
4. In the dispersion, differentiate groups by shape and label, with the two values in the table. For large volumes, evaluate aggregation or reduction of the points displayed. Identify the transformation, preserve access to the original data and do not hide gaps or relevant extremes.
5. Respect reduced motion, motion policy, and loading, error and absence states. Announce relevant changes without interrupting reading. Do not announce each pointer movement.
6. Disable automatic color assignment when it conflicts with approved mapping. In the theme change, update colors and separators. Check readability on the phone, zoom and both themes. Do not add optional interactions if the task does not require them.

## Verification

1. Avoid more than five simultaneous series by default. When necessary, allow you to select series or split the view without discarding data. Count categories and series separately.
2. Preserve the chronological order in the time series. In bars, start the quantitative axis at zero for positive values. If there are negatives, keep the source of the bars at zero and extend the scale to include the actual values.
3. Never invent data, trends or percentages. If missing, indicate the absence. Do not convert absence to zero.
4. Prioritize reading on your phone. Provide textual summary and table accessible with values. Check keyboard navigation, contrast and series identification without only depending on color. Respect WCAG 2.2 AA.

# Data tables

Use the first matching rule. In custom mode, ask about any unresolved style. Never add a card solely to frame a table.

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

Inherit area density. Use Balanced in the absence of specific profile. Unless explicitly chosen, follow the tables in reference CSS pixels, with tablet from 768px and desktop from 1024px.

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

Sort one column at a time. Preserve filters, selected IDs, and the original order. Never mutate the source list.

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
5. Enable multi-column sorting only on explicit request.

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

Separate the draft of the applied filters. When opening a panel with confirmation, copy the current criteria. Only “Apply Filters” confirms the set. “Cancel” discards pending edits and keeps the previous results. For other exit forms with pending changes, follow the surfaces rules. Do not confuse remote suggestions with sending the full search.

### Control choice

| Data | Component |
|---|---|
| Free text | Search field |
| Simple exclusive choice | Radio Group or Select as selection rules |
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
4. When there are no matches, use empty filter status with the “Clean Filters” action. Preserve keyboard and touch controls, visible focus and accessible results ads as WCAG 2.2 AA.

## Pagination

Use the first applicable rule, except explicit choice. Do not invent the total when the server does not inform you.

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
4. Paginate large datasets on the server. Use a loading indicator in the affected region. Ignore stale responses. For cursor pagination, navigate using the cursors returned by the server.
5. Name the navigation region and iconographic buttons. In the numbered version only mark the current page with aria-current="page". Allow keyboard and tap, keep focus visible and announce position after update. Respect WCAG 2.2 AA.

## Selection and batch actions

Include selection only when it serves a real action.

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

Preserve checkbox rules and touch targets. Use background color as a selection booster.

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

Before a destructive action, please inform how many records will be affected and apply the confirmation levels. Block duplicate submissions during processing. Report amounts of successes and failures, identify failures and offer a new attempt only for pending records.

## Implementation

1. Preserve the table semantic structure. Identify the table and associate headers to cells with th and scope or explicit associations for complex headers. In shadcn/ui projects follow composition rules.
2. If only one button or link in the cell is interactive, apply hover to the control. Preserve visible focus and keyboard operation. Make sure fixed elements do not cover content or focus with zoom and small screens.
3. Reuse the project tokens on both themes and the area density. Preserve the loading, error and lack of data states.

# Tailwind CSS

Use Tailwind CSS by default in new compatible web projects. Keep the installed major version and build pipeline in existing projects. Respect approved migration boundaries. Never install globally, replace an existing styling system, or introduce a second framework without approval. If the project cannot use Tailwind, implement the same approved tokens with its existing styling tools. The interview and design rules work without a CLI.

## Interview

In default mode, record the styling system and version without asking again. In custom mode, if styling is in scope, ask “Would you like to use Tailwind CSS, keep the current styling system, or choose another approach?” For a migration, ask “Which areas should adopt Tailwind, and which should keep their current styles?” Skip questions already answered.

## Implementation order

1. Inspect the package manifest, lockfile, build system, global stylesheet, theme selector, shared components, and shadcn configuration. Respect the package manager. Reuse working integrations. Add only the dependencies needed by the chosen stack. Use production builds, never a browser CDN in production.
2. Choose the area’s profile and read its saved decisions. Map each visual property to the approved token before writing classes. Libraries do not define Gogh’s style. Keep one source of truth for typography, spacing, color, radii, borders, shadows, motion, and focus.
3. In Tailwind v4, import Tailwind once and map existing variables with @theme inline. In v3, extend the local theme with equivalent variables and preserve content paths and the dark-mode selector. Keep version-specific syntax separate.
4. Match the actual theme selector. The Gogh default sets data-theme on the root before first paint. Use semantic classes that resolve in both themes. Keep any explicit dark variants consistent with that selector, including portal content.
5. Start with unprefixed mobile styles. Add md and lg only if they resolve to the approved 768px and 1024px breakpoints. If configured differently, map the project’s existing breakpoints to the approved thresholds without changing unrelated screens.
6. Compose existing controls and shared variants. Keep complete, statically discoverable class names in a lookup table. Avoid interpolated class fragments. Use flex or grid with gap utilities. Keep component dimensions and icon sizing in shared variants. Make hover conditional on pointer support. Preserve visible keyboard focus, target sizes, disabled states, and reduced motion.

## Token map

| Utility | Source |
|---|---|
| font-sans | --gogh-family |
| bg-background, bg-card | --surface-page, --surface-card |
| text-foreground, text-muted-foreground | --text-body, --text-secondary |
| bg-primary, text-primary-foreground | --primary, --primary-foreground |
| border-border, border-input, ring-ring | --border-default, --border-field, --color-focus |
| bg-gogh-hover, bg-gogh-selected | --surface-hover, --surface-selected |
| rounded-gogh-control, rounded-gogh-panel | --radius-md, --radius-lg, only where approved |
| shadow-gogh-overlay | --shadow-md, only for overlays assigned this level |
| gap-2, gap-4 | 8px and 16px when the base step is 4px |

Use the component-specific rules when a role has its own dimensions. A class in this table is available only when the matching rule calls for it. If a default utility differs from Gogh, add a semantic mapping to the existing approved token.

## Token dependencies

Define approved typography, palette, primary, surface, text, border, radius, and shadow tokens before mapping utilities. Include the approved font and theme setup. Merge shadcn aliases in one place and preserve the working theme selector.

## Prevent generic output

- Never infer a new accent, gradient, glow, blur, font, oversized headline, or animation from a Tailwind example. Avoid decorative icons, repeated card grids, identical radii on every layer, pill-shaped controls, and shadows on every panel. Use the restrictions and the user’s scoped exceptions.
- Do not hard-code palette steps in components, copy default sample colors, use arbitrary one-off values to approximate approved tokens, or stack conflicting utilities. For a genuinely dynamic measurement, bind the measured value to a scoped CSS variable. Record any new design value before use.
- Keep headings, body text, and spacing on the approved scales. Preserve neutral surfaces and readable contrast. Use transitions only for approved properties. Never add transition-all, decorative loops, or motion to fill empty space.
- For upgrades, compare generated components to the existing local version. Preserve accessibility and project-specific variants. Test a production build, ensure all classes resolve, and inspect narrow and wide layouts, both themes, keyboard navigation, zoom, and reduced motion. Report checks you could not run.

# Data exports

Only add export controls when the task calls for them. Respect project permissions, established file formats, and explicitly approved exceptions. Ask “Who will use the export, and what do they need to do with it?” if the purpose is unclear. In custom mode, ask “Which formats, records, and columns should the export include?” Resolve outstanding choices individually.

## Choose the interface

| Situation | Default |
|---|---|
| One format with no extra settings | Download directly |
| Several formats | Dropdown Menu on larger screens and a bottom sheet on mobile |
| Column selection, date range, or advanced settings | Configuration dialog adapted to the available space |
| Large or slow export | Background processing with accessible status updates |

| Purpose | Format |
|---|---|
| Administrative spreadsheet | XLSX |
| Data exchange | UTF-8 CSV |
| Printable or readable report | PDF |
| Technical integration | JSON when needed |
| Existing text or XML workflow | TXT or XML only if required |
| Chart image | PNG or SVG when requested |

These are fallback choices for an existing export requirement. Do not enable every format by default. Confirm an unresolved format if the destination imposes specific requirements.

## Scope

1. Prefer explicitly selected records across all pages. Otherwise export the complete filtered set, or all authorized records when no filters are active. Export only the current page when explicitly requested. Preserve the active sort. State the scope and show a count when known.
2. Include authorized data columns hidden only by responsive layout. Exclude intentionally hidden columns by default. Always omit action menus, selection controls, and other interface-only cells. Recheck permissions on the server when applicable. Do not rely on column visibility for access control.
3. Preserve numbers, dates, and monetary types where supported. Treat untrusted text as text, including values that spreadsheet software might interpret as formulas. Use a tested writer appropriate to the destination and verify the file in the target application. CSV quoting alone does not prevent formula interpretation. If exact preservation and safe CSV interpretation conflict, use an agreed typed format.

## Controls and feedback

Place an outline “Export” button at the end of the toolbar. Use a 16px Lucide Download icon and an 8px gap. On narrow screens, retain an accessible name if only the icon fits. Localize interface labels to the project language.

Disable export when there is no eligible data. Prevent duplicate submissions. Use the approved loading and notification patterns. Show actual progress only when measurable. Never claim success before the file is ready. For failures, explain how to retry without losing the selection. Provide an accessible download link when preparation finishes asynchronously.

Use a descriptive filename such as customers-2026-12-15.xlsx. Do not include private details in filenames. Avoid branded button colors, decorative file icons, animated downloads, invented progress, and celebration effects. Preserve WCAG 2.2 AA keyboard access, focus, contrast, and status announcements.
