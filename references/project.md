# Project configuration

Save decisions in `.gogh/project/config.md` under the current project root, even when the skill is installed globally. Update the file after each answer. Keep unrelated decisions intact. Never include project settings in a distribution. If you cannot write the file, say so and provide the updated Markdown for reuse in another session.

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
