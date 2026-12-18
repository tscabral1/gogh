# Confirmation of destructive actions

Use these patterns at all widths and profiles. An explicit user instruction can replace a default. Record only [exception requested](restrictions.md) and maintain the other rules. These guidelines describe the behavior of the project interface.

## Level choice

Check the range of the loss and if there is a real path to recovery. If this is indefinite and changes the level, ask before implementing.

1. **Easily reversible.** Run directly and offer undo when pertinent. Examples include removing from bookmarks, archiving an item, removing a tag, and moving a recoverable item to the trash. Follow [notification policy](notifications.md). Do not offer undo if the operation cannot be reversed.
2. **Destructive.** Before running, request confirmation in dialog. Examples include permanently deleting a record, removing a team member, canceling a subscription, and discard unsaved changes.
3. **Critical.** Before running, request confirmation in dialog and require typing of an identifier, such as the project name. Examples include deleting an account or an entire project permanently, deleting all records and restoring settings with irreversible data loss. Identify the expected value and only accept confirmation if it matches the target. Typing alone does not perform the action.

## Level 2 and 3 dialogs

- Name the exact target, explain the consequence and report whether there is recovery. Use objective language and specific buttons such as “Delete project” and “Cancel”. Avoid “Yes”, “OK” and “Confirm” as generic labels.
- Reserve the danger color for the destructive action. Do not use emojis, dramatic illustrations or alert animations.
- Place initial focus on the safe action. Escape cancels action without data loss. Follow [focus rules and keyboard](controls.md) on open and close.
- Do not make it difficult to cancel with ambiguous text, artificial obstacles or hidden options. When canceling a subscription, differentiate “Keep subscription” from “Cancel subscription”.
- Only communicate success after completion. If failed, follow [error policy](errors.md).
