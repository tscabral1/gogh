# Errors and validation

Use these patterns in all profiles and widths, unless explicitly instructed otherwise. Record the [exception](restrictions.md) only in the requested scope without requesting further confirmation.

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
- Include the marker on the label or group label. In [floating label](controls.md), move and resize the set and include the marker in the cutout width. Do not use badges, icons or colored boxes.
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
4. After invalid submission, focus on the first invalid field or error summary. Do not move the focus during typing. Respect [focus pattern](controls.md).
5. If the operation fails, close [loading](loading.md), preserve the fill and report the failure without requiring the user to rework. Do not confuse failed with [lack of data](empty-states.md).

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
