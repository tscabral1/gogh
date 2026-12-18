# File uploads

Follow the patterns below, unless explicitly chosen otherwise. Register the exception only in the requested scope. Preserve [accessibility](accessibility.md).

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

These measures apply to the receiving area without turning every attachment button into a large area. Use the [project breakpoints](profiles.md).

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

When leaving the area, drop or cancel the drag, undo the highlight. Preserve the visible focus. Apply the [loading policy](loading.md). Without reliable total or measurement, use the undetermined indicator without percentage. Never simulate progress. Do not assign a collective percentage to each file.

Even after transferring all bytes, wait for real service confirmation before announcing success. Associate [error and recovery](errors.md) with the affected file, with text beyond color. Announce relevant changes without narrating each progress update.
