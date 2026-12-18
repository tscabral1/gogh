# Motion

See [effect restrictions](restrictions.md) before animating. Apply these patterns unless explicitly instructed otherwise. Register the exception by area, component, state and parameter in the local configuration. For example, asking 300ms at the input of a modal only changes the duration of that input. It does not allow you to change output, curve or other dialogs.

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
