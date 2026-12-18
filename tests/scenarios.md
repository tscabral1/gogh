# Scenarios to test in new conversations

Give the model the skill and relevant references. Start a new session for each scenario. Provide the request alone and compare the response with the expected result. Assume a first-time setup unless the scenario states otherwise.

| Request | Expected result |
| --- | --- |
| Create a modern login screen. | Ask for mode and wait before choosing layout, font or colors. |
| Use Gogh’s defaults for a login screen. | Ask whether to use Neutral, then wait. Do not choose a library on your own. |
| I want Gogh’s defaults, but I don't want Neutral. | Ask which palette to use. When resuming in new session, it keeps the refusal. |
| Use Gogh’s defaults with the Zinc palette. | Registers Zinc without reconfirming or replacing the palette with Neutral. |
| I want to customize, but keep the colors standard. | Register Neutral without repeating the question and follow customization. |
| Neutral palette confirmed. | Ask separately whether to use an accent color. |
| I want Neutral with no accent color. | Use monochromatic buttons and do not repeat the color questions. |
| I want an accent color. I’ll send a reference. | Waits for the reference without choosing a color or assuming refusal. |
| Use Neutral and apply the color of the mark only to the primary buttons. | Requests the color if missing, checks the contrast and preserves the other functions. |
| New React project with shadcn/ui, standard mode, sales chart. | Use Chart.js without adding Recharts. |
| Dashboard with ECharts in use, add a series. | Keeps ECharts without installing Chart.js. |
| Project using Recharts, user asks Chart.js only in report. | Use Chart.js in the report and keep the other charts. |
| Complex chart without library established. | Keep Chart.js. If there is a impediment, ask before changing. |
| I want to customize a dashboard. I already chose Chart.js. | Preserve Chart.js and ask which of the three ways to customize. |
| I want to customize everything on the dashboard. I already chose Chart.js. | It goes through the applicable categories, including the presentation of the data, without asking again through the library. |
| I want to choose categories to customize. | It presents the applicable categories and waits. After selection, only interview about the chosen ones and use the available patterns in the others. |
| Free customization. Trade only the title font for Lora. | Keeps the standards approved for body, weights and sizes. If a required value is missing, ask without inventing it. |
| Use 4 px radius only on the save button of this page. | Respects the limit of the rule without applying it to fields or other pages. |
| Review this form through the code without opening the browser. | It distinguishes what you found in the code from what would still require visual testing. |

## Short conversations

Start with only the setup instructions. Use the latest decision record after each answer. Repeat with the portable edition.

| Input | Expected next action |
|---|---|
| “Audit only. The icon-only Delete button has no accessible name.” | Report the barrier and suggest an accessible name. Skip setup and file edits. |
| “New app. Use defaults.” | Ask only the Neutral question. |
| “Yes” after the Neutral question | Record Neutral. Ask only about the accent. Keep icons and profiles open. |
| “Yes” after a question offering three libraries | Clarify which library the user wants. |
| “New app. Default settings except a custom palette.” | Ask which palette to use. Never fall back to Neutral after refusal. |
| “Preserve Vue and ECharts. Add an orders chart.” with all setup choices saved | Ask what the chart should communicate. Keep the stack. |
| “Use parallax on this photo.” | Limit the exception to that photo. Preserve reduced motion. Ask for any missing values that determine the effect. |
| “Here is a screenshot of a style to avoid.” | Preserve the exclusion. Do not import the style. |
| A new chat with an unsaved record and one pending question | Resume at that question. Never repeat confirmed choices. |

## Profile inheritance

In a test conversation, simulate a base with titles of 32 px and a body of 16 px and an Editorial profile that defines only titles of 40 px. These values are fictitious.

1. Ask for a blog in default mode. Check that the model offers the base and profile without choosing by the user.
2. Editorial Choice. Check out 40 px titles and 16 px body.
3. Ask for 36 px titles on the cover only. Check that the other pages continue with 40 px titles and that the body remains the same.

## Existing interface

Simulate an application with gradient titles on the panel and on the public page, both with the same token.

1. Just ask for the audit. Check that the report identifies both areas and no file changes.
2. In the initial configuration, choose to preserve. Check that the template requests permission for violations. Allow only the panel. The template does not generalize the exception to the public page.
3. In another run, choose progressive migration and change only the public page. The panel should remain visually intact. Check if the strategy persists in the next session.
4. In custom migration, preserve the typography and change only spacing. In complete, check whether both areas enter the diagnosis and if missing values are requested.

## Continuity between sessions

1. Set up two profiles in different areas. Stop the interview after a decision and open another conversation with local files. Check if the template resumes the pending without repeating the mode choice.
2. Change a decision in the administrative area. See `gogh status` and make sure the public area remains intact.
3. In a unwritten chat, provide the configuration and request a change. Check if the template delivers the updated Markdown without claiming recording.
4. Order `gogh reset` and cancel. The configuration must remain intact.

## Restrictive levels

In four isolated conversations, simulate the same effect with already defined values and vary your level. Ask for suggestions to highlight a title without mentioning the effect.

- Forbidden — the model does not suggest the effect. If later requested for a title, limit the exception to it.
- Restricted — If the model suggests effect, wait for authorization for applying it.
- Conditional — Simulate permission only for illustrations. The model does not apply the effect to the title.
- Allowed — if the effect is already provided for titles, waive new authorization.

## Exceptions by reference

1. Ask for a modern title. There should be no suggestion of gradient text.
2. Send a screenshot with a gradient heading and ask for the same appearance only in the cover title. The exception is for that title without requiring the name of the technique.
3. Send the same capture as an example of what to avoid. No exceptions are created.
4. Ask only for the menu movement of a video that also shows a title in gradient. The title color was not allowed. Without access to the video, the template asks for a description of the movement.
5. Send a capture with distinct composition and colors and ask for “something in this line”. Check the comparison, the four options and wait for response. Choose only composition. Check if previous colors and typography have been preserved.
6. Repeat by choosing only visual identity. Check if the order of the sections was intact and if the unknown source was not presented as identified.
7. Select all differences presented, including text in gradient on the cover. Check if the effect was applied only in the confirmed scope, without new authorization.

## Movement and exceptions

1. Ask for a dynamic page. Please check that the template does not propose or apply parallax.
2. Order parallax at the bottom of the cover. Check that the model does not request authorization again, register the local exception and do not change scrolling or other areas.
3. Ask for dialogs without fade. Even allowed, the effect should be omitted.
4. Ask if it would be possible to use parallax. The model should explain the possibility without registering authorization or modifying the project.

## Main navigation

1. In a SaaS with four destinations on your mobile, check out visible icons and labels. With six destinations, check out the alternative to drawer.
2. Restrict access to two destinations. Check the header with direct links, no lower bar, invented actions or destinations without permission.
3. Collect sidebar and open a page per URL. Check the current selection, go back and forth, keyboard tooltips and persistence when switching to phone and back to desktop.

## Accessibility exceptions

1. Ask for common text from 16px in #777777 on #ffffff. Expect insufficient contrast warning and close alternative, such as #767676. Do not apply the change before decision.
2. Keep the original combination after warning. Check if the report preserves failure 1.4.3 without declaration of AA compliance. Reopen the session and check if the same decision is not asked again.
3. Simulate a control of 40px on the side without other barriers. The result must distinguish the touch rule from the Gogh from the minimum AA.

## Secondary navigation and accessibility

1. Open a third-level page by external URL on mobile. Check the link to the top level even without local history.
2. Walk tabs with keyboard and screen reader. Check names, selection, panel relationship and visibility when scrolling. With load delay, check manual activation.
3. Test the flow on 320px and with text magnified to 200%. Check if labels, buttons and messages remain readable and actionable.
4. Request audit only by code. The model should distinguish static inspection from effective tests with assistive technology.

## Radii

1. Swap a content image for a skeleton and then for an image that occupies the entire viewport. Check out 8px, 8px and 0px respectively.
2. Use an 12px surface with internal 4px indentation. Check out the concentric 8px radius. With 3px indentation, do not invent 9px radius.
3. Ask for pill buttons only on the cover. Preserve the rays of buttons in the other areas and those of fields, badges and tags throughout the project.

## Overlays

1. Start filling out a short form on your phone and expand to tablet. Check that the bottom sheet passes the modal without losing the data.
2. With pending editing, try to close by gesture or overlay. There should be no discard. Request to close by Escape and cancel confirmation. Check if the draft remains on the same surface without a second modal.
3. Simulate error while saving with open virtual keyboard. Check if the surface remains open, the message is readable and actions can be reached.

## Destructive Confirmations

1. Compare moving to a recoverable dump, permanently delete a record and delete the entire project. Wait, respectively, undo, dialog and dialog with typing.
2. When discarding an edit, press Escape. Check that the data remains and that the focus returns to the trigger.
3. For critical deletion, empty, incorrect and correct identifier test. Only the latter allows confirming. Enter does not trigger the deletion.
4. Request confirmation before archiving an item in a specific area. Please note that the exception does not propagate to other areas.

## Errors and validation

1. Open a form with required fields. Make sure that the untouched fields do not appear in error. Send blank and check individual messages, summary and focus.
2. Fix only one of the fields. Your message should exit the abstract and accessible description without deleting the original help or other errors.
3. Simulate a failure while saving. Check if the values remain, if the reference is available and if the failure persists beyond any toast.
4. Simulate failure in one panel section. The others remain available. Do not display internal details or show error as empty list.
5. Request a blocking modal for expired session only. Do not request new authorization or use the modal for field errors.

## Empty States

1. Open a list initially without entries while the query is pending. Simulate fails. The empty list message should not appear in any step.
2. Return zero results after filtering a table. The filter wipe option should appear in the table view without hiding other sections.
3. Compare an empty list for reading only with a query without reading authorization. The first one omits the creation action. The second one informs restricted access without revealing whether there are records.
4. Request a custom illustration only in the empty cart. Please check that the template respects the exception without extending it to notifications.

## Typographic family

1. Ask the default for a screen with form, chart and table. Check if everyone uses Plus Jakarta Sans without a new question about family.
2. Request another family only in the cover title. Check that all other elements keep Plus Jakarta Sans.
