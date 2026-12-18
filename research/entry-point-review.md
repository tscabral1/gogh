# Entry point review

The revised SKILL.md keeps all six workflow headings, all 16 interview questions in their original order, and links to all 32 guides. The source went from 1,348 to 1,084 whitespace-separated words, including Markdown syntax. This is a measure of text length. Token counts vary by model.

| Section | Change | Safeguard retained |
|---|---|---|
| Metadata and project scope | Removed the blanket compatibility claim and repeated scope wording. | Project-only use, local settings, and portable path handling. |
| Start here | Shortened routing and separated a settings export from building a data export. Clarified first use in a new project. | Read-only requests stop before setup. Existing decisions, migration, one question at a time, and the unsaved record remain explicit. |
| First-time setup | Removed a second, incomplete precedence rule. | Palette refusal, monochrome choice, conditional icon question, multiple profiles, and scoped conflicts. |
| Customization | Removed repeated instructions to skip answered questions. | Full, selected, and free-form paths, with explicit defaults for open choices. |
| Resolve the task | Combined precedence and fallback rules in one ordered list. | Purpose before evidence, scoped exceptions, accessibility, and no guessed values. |
| Design and implementation | Shortened reference routing and moved the limited-context instruction ahead of the guide list. | Breakpoints, input modes, library defaults, existing stacks, accessibility, and approval boundaries. |
| Before delivery | Combined review and retesting instructions. | Compare saved decisions, run checks, correct issues, and report untested areas. |

The setup and implementation excerpts share the resolution rules so either can be read independently. Keep that overlap. The portable introduction omits the duplicate project-scope sentence.

A read-only walkthrough covered default setup, a short affirmative reply, a custom palette, audit-only review, implementing CSV export, exporting saved settings, and a low-contrast exception. An ambiguity about a new project prompted the first-use clarification. Regression tests compare the questions in both editions and the setup excerpt. No external model benchmark was run.
