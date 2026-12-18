# Existing interfaces

## 1. Audit without changing the project

Inspect only the available screens, styles, libraries, tokens, and components. Report the scope and gaps. For an audit-only request, use the supplied evidence and ask for missing material only if no useful assessment is possible. For implementation, resolve the migration scope and feature purpose before requesting additional code, screenshots, or data. Skip questions the user already answered. Compare the available evidence with applicable preferences in a short table.

| Category | Current status and location | Gogh rule | Difference or impact |
| --- | --- | --- | --- |

Enter missing patterns as “undefined”. Do not invent counts or treat samples as full coverage. Separately list [restrictions](restrictions.md) violations with affected elements. Identify shared styles that may affect other screens.

## 2. Present the four options and wait for the choice

1. **Preserve** — record existing choices as local preferences. If there are conflicting variants, ask what is valid in each context.
2. **Migrate completely** — apply Gogh to the entire interface after setting the mode and resolving the necessary decisions.
3. **Migrate progressively** — apply Gogh only to new or modified components. Avoid indirect changes in untouched areas by shared tokens or components. When you cannot isolate the effect, clarify the range before editing.
4. **Customize migration** — use the table to ask what to preserve or replace by category and area. Apply the configuration flow only to the points still open.

If the user has already indicated the strategy, respect the choice without repeating the question. For an audit-only request, stop after delivering the report.

## 3. Solve the exceptions and save the scope

Preserving an interface does not automatically authorize prohibited styles. Identify the occurrences that would be maintained and ask for explicit permission for the specified groups or elements. If there is already specific authorization, record it without asking again. Do not replicate an exception to new components.

Without authorization, do not adopt the violation as standard. If the correction is out of scope or there is no approved replacement, record the to-do and leave the snippet intact. Proceed with the independent parts.

Register strategy, areas, exceptions and to-dos in [local configuration](project.md). After implementing, review the altered scope and check if the other areas have been preserved.
