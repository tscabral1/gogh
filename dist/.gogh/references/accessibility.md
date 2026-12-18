# Accessibility

Meet WCAG 2.2 Level AA across complete pages and every step of each process. Check applicable Level A and AA criteria, including loading, errors, recovery, and success. Start with mobile. This checklist supports a full assessment.

Gogh also requires a 48px target for touch and a 44px target for precise pointers, subject to the documented [control exceptions](controls.md). Use a solid 2px focus outline with a 2px offset and at least 3:1 contrast between focused and unfocused states. Report these additional requirements separately from WCAG findings.

## Informed exception

1. Identify the element, theme, state, criterion, and impact. Provide evidence, such as an unrounded contrast measurement. Clearly label anything you cannot verify.
2. Offer the closest accessible alternative. Ask “Would you like to use the accessible alternative or keep the original choice with the limitation I described?” Pause only the affected change. Never silently replace an approved style.
3. Apply the informed choice within its scope. Save any accepted barrier in the [project record](project.md) and include it in the audit. Reuse the answer unless conditions change.
4. An accepted failure remains a failure. Distinguish WCAG A or AA failures, additional Gogh requirements, and unverified checks. Never claim conformance while an applicable A or AA failure remains.

## Structure and content

- Declare the page language and title. Use landmarks, logical headings, and a way to skip repeated navigation. Preserve reading order across layouts.
- Prefer native controls. Use links for destinations and buttons for actions. Expose each control's name, role, and state. Include its visible label in the accessible name. Implement keyboard behavior even when using ARIA.
- Describe informative images in context. Use an empty alt attribute for decorative images. Provide chart summaries, associated table headers, and alternatives for audio and video, including captions and audio descriptions where applicable.

## Operation

- Complete each flow by keyboard, including [navigation](navigation.md), [dialogs](surfaces.md), and [forms](errors.md). Keep focus visible, predictable, and unobscured. Contain focus in active modal dialogs. Support dismissal and restore focus afterward.
- Provide alternatives to dragging, complex gestures, and hover-only actions. Preserve feedback with [reduced motion](motion.md). Avoid flashes and let people pause automatic content where required.
- Associate labels, instructions, and errors with their fields. Keep standalone search accessible after its placeholder disappears. Allow pasting and password managers. Avoid requesting information already provided in the same process.
- Announce important changes once without unnecessary focus changes. Provide an accessible alternative to time-limited actions.

## Verification

- Check each state in both themes. Require 4.5:1 for normal text and 3:1 for large text (at least 18pt regular or 14pt bold). Where applicable, require 3:1 for meaningful icons, essential control boundaries, and chart elements. Never round a failing ratio up. Provide cues beyond color.
- Allow zoom. Test 200% text resizing, reflow at 320 CSS pixels, custom text spacing, and both orientations. Restrict orientation and two-dimensional scrolling only where essential. Preserve content and actions.
- Test prefers-contrast, forced-colors, and prefers-reduced-motion. Verify focus, selection, borders, and icons when system colors override the theme.
- Combine available automated checks with semantic inspection and manual keyboard, touch, screen reader, contrast, zoom, and resize checks. Report pages, flows, themes, environments, findings, and gaps. A score or sample alone cannot establish conformance.
