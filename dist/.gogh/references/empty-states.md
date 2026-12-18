# Empty States

These standards are valid in all modes, profiles and widths. An explicit user instruction replaces only the rule indicated in the requested scope. Record the [exception](restrictions.md) without asking for redundant confirmation.

## Identify the cause

1. If you lack read permissions, treat as restricted access. Do not state that data does not exist.
2. If the query is pending, follow [loading policy](loading.md). Do not display an empty message during the first 200ms.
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
