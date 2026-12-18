# Confirmations and notifications

Apply these patterns to all profiles, unless explicitly instructed otherwise by the user. Record the [exception](restrictions.md) in the requested scope without repeating the question. Only confirm success after the actual completion of the operation. In case of failure, follow [error policy](errors.md).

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
- Use 150ms fade on input and output, with [reduced curves and rules of movement](motion.md). The duration of the display is independent of the transition.
- Do not steal the focus, interrupt the flow, scroll the layout, or cover buttons, navigation, and active fields. Use an accessible region as role="status" when appropriate. Keep actions accessible by keyboard.

## Classification

- **Allowed** — simple confirmation icon, localized feedback and undo action.
- **Restricted** — remaining time bar and confirmation sounds.
- **Forbidden by default** — toast entirely green or intense red, decorative colored side band, confetti, fireworks, commemorative emojis, animated giant checkmark, unnecessarily successful modal and duplicate notifications.
