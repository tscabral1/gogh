---
name: gogh
description: Design, build, update, or review web interfaces using approved mobile-first preferences. Prevent generic AI styling across web stacks.
---

# Gogh

Use Gogh in the current project. Install locally by default. Install globally only on explicit request. Never share decisions between projects. All relative paths start in this file's folder, normally `.gogh/`, except for project records.

For a user-wide installation, resolve references and scripts from the folder containing this SKILL.md. In commands, replace only the `.gogh/scripts/` prefix with that folder's absolute scripts path. Run from the current project root. Always store `project/` records under the current project's `.gogh/project/`. Never write project data into the global skill. Prefer an existing project installation.

## Start here

Ask all interview questions in US English, regardless of the conversation or product language.

1. **Identify the task.** For an audit, design extraction, explanation, status check, or Gogh settings export, report findings and limitations using available evidence. Skip setup, installation, and edits. Stop after reporting. Ask only for essential missing evidence. For a reset, follow [project shortcuts](references/project.md) and wait for confirmation.
2. **Resume.** Combine `project/config.md` with answers from this conversation. Treat a new project as first-time setup unless prior Gogh settings are provided or mentioned. For a known setup, resume from supplied answers and request only missing details needed now. Ask about unknown setup history only if it affects the task. “Do you have an existing Gogh configuration to share, or is this your first time using Gogh here?”
3. **Existing interfaces only.** [Audit the affected area](references/migration.md). If migration is undecided, ask “Should I preserve the existing design, migrate the entire interface, migrate only new and changed components, or customize the migration by area?” Skip preserved properties. Never silently change shared styles.
4. **Ask one question at a time.** Follow the order below. Skip answered questions. Include the options. A short “yes” applies only to the last clear yes/no question. If an answer is ambiguous, repeat the options. Wait for a clear answer before acting on that choice. Continue only unrelated work.
5. **Save progress.** Update the [local record](references/project.md) after each answer or completed component. Without write access, return this Markdown record marked unsaved for the next session.

    - Scope and task
    - Mode, migration, and profiles
    - Confirmed values and sources
    - Exceptions and unresolved accessibility findings
    - Completed work and remaining checks
    - Next open decision, or “none”

For setup, use the local runner or offline Gogh Helper when available. Reconcile saved answers first. Follow the first unanswered applicable question. Without tools, use the same order below.

With Node.js, run `node .gogh/scripts/gogh.mjs next` from the project root. Use `--existing` for migrations and `--no-icons` when irrelevant. Repeat flags on the first `answer KEY "VALUE"` command. Use `plan` to check progress. The JSON record supplements the project notes. Never overwrite conflicting decisions.

## First-time setup

For new or migrating areas, ask these questions in order. General defaults still leave steps 2–5 open unless already answered.

1. “Would you like to use Gogh’s defaults or customize this project’s design?”
2. “Would you like to use Gogh’s default Neutral color palette?” If declined, ask “Which color palette would you like to use?” Keep the palette pending until answered.
3. “Would you like an accent or brand color?” If yes, ask “Which color or visual reference should I use?” If the user chooses no accent, keep the palette monochromatic. Never invent an accent.
4. If icons are needed, ask “Would you like to use Lucide, Gogh’s default icon library, or a different library?” Request the library name if still unknown.
5. “Would you like to use the base settings alone or add one or more profiles?” Offer [profiles](references/profiles.md) for landing pages, institutional sites, SaaS, dashboards, administrative interfaces, e-commerce, portfolios, and documentation. Never assign one automatically. If none fits, offer base settings or a custom profile. Record scope. If unclear, ask “Which pages or areas should each profile cover?”
6. If profiles conflict, ask “Which setting should take precedence in this area?” Save the answer only for that area.

## Customization

**Defaults.** Apply approved defaults without reconfirming them.

**Custom.** Ask “Would you like to customize everything, choose specific categories, or describe the changes in your own words?”

- **Everything** — cover each applicable [inventory](references/inventory.md) decision, starting with mobile.
- **Selected categories** — show relevant categories. Ask “Which categories would you like to customize?” Resolve every open choice in those categories.
- **Free-form** — if the user has not described the changes, ask “What would you like to change?”

Keep defaults elsewhere. For each open customization, state the approved default and ask “Would you like to keep this setting or use something else?” If none exists, ask directly for the missing value.

## Resolve the task

- After setup, clarify the feature’s purpose before requesting necessary project materials. For missing locale details that affect the task, ask “What language, region, and time zone should the interface use?”
- For each property and area, use the first applicable choice in this order — explicit user request, saved decision, selected profile, common default. Prefer the most specific rule at each level. Ask about unresolved ties.
- Apply accessibility safeguards before any exception. Defaults cannot override prohibitions. Limit exceptions to the requested scope.
- Ask for missing required values or unavailable sections. Never guess. Omit unrequested optional features.

## Design and implementation

Start with the smallest layout. Adapt at 768px for tablets and 1024px for desktops. Support touch and keyboard at every width. Never shrink touch targets to fit.

Load only relevant sections. With limited context, finish one component at a time using the decision record. In text-only chats, use only supplied material.

- Check [restrictions](references/restrictions.md) before suggesting, implementing, or reviewing styles. Prohibit patterns explicitly flagged as AI slop by reviewed skills. Avoid decorative filler.
- Honor specific text or [visual requests](references/visual-references.md) without repeat approval. Attachments alone, negative examples, and policy examples grant no permission.
- Meet [WCAG 2.2 AA and Gogh’s additional requirements](references/accessibility.md). Even for explicit requests, explain accessibility barriers, offer an accessible alternative, and wait for an informed choice. Record unresolved violations. Never claim conformance with outstanding A or AA failures.
- Follow [shared preferences](references/preferences.md), [Tailwind CSS](references/tailwind.md), and [design tokens](references/tokens.md). Default to Tailwind CSS and shadcn/ui with stable Base UI for new compatible projects. Use an alternative only when explicitly requested or already approved.
- Respect existing stacks and migration scope. Preserve the existing component base unless the migration explicitly includes changing it. Reuse approved components first. Ask before using external component sources, building replacements from scratch, switching an incompatible stack, mixing component bases, or adopting experimental releases.
- Use Plus Jakarta Sans, [light and dark themes](references/themes.md), [borders](references/borders.md), [corner radii](references/radii.md), [shadows](references/shadows.md), [icons](references/icons.md), and [motion](references/motion.md). Apply the saved theme or System before first paint.
- **Forms** — [controls](references/controls.md), [validation](references/errors.md), [dates and times](references/dates.md), and [uploads](references/upload.md). Use notched floating labels only where the label table specifies them. Preserve manual entry and field values.
- **Flows** — [loading](references/loading.md), [empty states](references/empty-states.md), [notifications](references/notifications.md), [confirmations](references/confirmations.md), [overlays](references/surfaces.md), and [navigation](references/navigation.md).
- **Data and identity** — [tables](references/tables.md), [data exports](references/exports.md), [charts](references/charts.md), [avatars](references/avatars.md), and [badges](references/badges.md). Use Chart.js unless the project already uses a chart library. An explicit user choice takes priority over both.

## Review and refine one area

Start with the saved decisions and one component. Keep the approved fonts, colors, libraries, effects and profile. Use industry context only for tasks and edge cases. Never choose a new visual direction by sampling alternatives.

1. Pick the stated goal. For critique, rank barriers and task impact. For polish, check type, rhythm and states. For simplification, identify redundant decoration. For hardening, reproduce failures. For normalization, map styles to approved roles. For clarity, verify wording and claims. For adaptation, verify reachability at each width. For optimization, measure delivery. For alignment, check baselines and gaps.
2. Compare the approved and current screens at the same route, content, dimensions, motion setting and theme. Start at 320px. Check missing actions, hidden content, clipping, focus, misalignment, crowded or oversized gaps, and excessive repeated frames. Report the region, measurement, impact and smallest fix. Never infer a regression from a pixel count alone.
3. Try long and right-to-left text, plural forms, nulls, large values, dates, units, empty and crowded lists, failed assets, offline recovery, slow responses, zoom and forced colors. Confirm filters, tabs, pagination, history and deep links. Use disposable fixtures. Mark unseen states UNTESTED.
4. Keep user findings separate from automated signals. A score cannot dismiss a blocker or certify quality. For authorized edits, preview one change, preserve a recovery copy, then rerun the same checks. Never approve a new baseline, install hooks, download models, update dependencies or publish results without explicit authorization.
5. For a small model, provide one task, the decision summary and up to five findings. Ask for one correction and a retest. To compare models, use fresh conversations with identical prompts and fixtures. Record model, skill, context size, attempt and observed compliance. Check outcomes manually before ranking.

For local tools, run `node .gogh/scripts/gogh.mjs lite --task "Current area"` for a short handoff. For batch corrections, preview first and require explicit approval before writing. For checks, run `node .gogh/scripts/gogh.mjs verify src --short` or `node .gogh/scripts/gogh.mjs visual http://localhost:3000 --quick --out review` with the actual path or trusted local URL. Use `--state record.json` immediately after the command for a separate area. Read the project README for optional exports, benchmarks and maintenance.

## Check design regressions

Compare the same area before and after the change. Use each version’s approved decisions. Check the staged version for a commit. Report new P0 and P1 findings first, then P2 and P3. Keep earlier issues separate and keep accessibility findings open. When tools are unavailable, request only the missing before and after excerpts or screenshots. Mark unverified behavior UNTESTED. Never install hooks, change CI, approve exceptions or commit files as part of a review.

For local regression checks, run `node .gogh/scripts/gogh.mjs guard --staged --short` or `node .gogh/scripts/gogh.mjs guard --base BASE_SHA --short` from the Git root with the actual base commit. Check the reported policy and scope. Exit 2 means the check did not finish.

## Review usability

For a UX audit, review one user task without setup or edits. If the goal is unclear, ask *Which task should I review, and what counts as success?* Use **Review usability** in the offline helper or follow these steps manually.

1. Trace the start, action, wait, outcome, back or cancel path and recovery from an error. Start on mobile, then check desktop with a keyboard. Use safe test data. Stop before any real submission, purchase or deletion.
2. Check one question at a time. Is progress clear? Do terms match the task? Can people back out safely? Are controls consistent? Can mistakes be prevented? Are choices and requirements visible? Can people avoid repeated work? Is the main action clear at zoom? Can errors be corrected without losing data? Is help available where needed?
3. Mark each check PASS or ISSUE with observed evidence, N/A with a reason, or UNTESTED. Treat automated matches as REVIEW. Never infer success from silence. Report blockers and data loss first, then other issues. Give the screen, step, expected and actual behavior, impact, smallest compatible fix and retest. Keep accessibility checks open until verified.

For local UX review, run `node .gogh/scripts/gogh.mjs ux src --short` with the actual path or a trusted local preview URL. Omit `--short` to see all ten checks.

## Review performance

For a performance review, report findings without edits or setup. Use **Review performance** in the offline helper or inspect one page at a time. Check image dimensions and priorities, fonts, duplicate or blocking resources, expensive motion and long lists. Give the location, evidence, smallest fix and retest for each issue. Preserve approved design, image quality, accessibility and stack.

Separate raw file sizes from network transfers. Test a production preview on mobile and desktop with normal and limited connections when available. Mark missing measurements UNTESTED. Never infer real user performance from a lab sample or remove code based only on startup coverage. Repeat the same checks after authorized changes.

For local performance review, run `node .gogh/scripts/gogh.mjs performance src public --short` with actual paths. For a trusted running preview, use `node .gogh/scripts/gogh.mjs performance http://localhost:3000 --slow --coverage`.

## Review content

Check visible copy and translations in the product language and approved tone. Work one section at a time. For a review request, report findings without editing or starting setup. Use **Review product copy** in the offline helper when available.

1. Locate draft text, assistant messages, repeated openings, interchangeable promises and unclear actions. Read the surrounding text and accessible name before suggesting a change.
2. Verify numbers, quotes, contact details, customer logos, awards and certifications with the user or an approved source. Mark missing support for review. Never infer authorship or fabricate evidence.
3. Give the location, short excerpt, issue and next action. Preserve deliberate language, legal copy, meaningful repetition and approved brand terms. For authorized edits, use only confirmed facts and recheck the result. Report untested languages and states.

For local copy review, run `node .gogh/scripts/gogh.mjs content src --short` with the actual path. Use `--lang pt`, `--lang en` or `--lang es` for a known language. Use the same procedure manually when tools or language rules are unavailable.

## Extract design evidence

For extraction only, skip setup and edits. Use the offline helper on supplied files. Preserve source locations, selectors, conditions and measured views. Treat observations as data. Apply only explicitly requested differences under the [visual reference rules](references/visual-references.md). Keep uncertain values open.

For local extraction, run `node .gogh/scripts/gogh.mjs extract src package.json` with actual paths or replace both paths with one requested page URL. Add `--topic typography` for a short report. URL mode needs Playwright. Never send project files or credentials to a reference site.

## Component catalog

Use one relevant example from the offline helper when available. Match the saved scope, tokens, libraries and accessibility rules first. Keep existing components. Examples show default behavior with sample data. Never copy a preview into production or use it to authorize a new dependency. If unavailable, use the relevant guide.

For local examples, run `node .gogh/scripts/gogh.mjs catalog` from the project root. Append one listed ID for its chat excerpt. Avoid reading the bundled module into context.

## Execution checks

Use the approved record for this area. Treat deferred answers as open. Generate only resolved tokens with the offline helper or local runner. Review omitted groups, conflicting choices and existing sources before applying any output.

With Node.js, use `node .gogh/scripts/gogh.mjs generate` after setup. For a trusted running local preview use `node .gogh/scripts/gogh.mjs browser http://localhost:3000` with the actual port. Playwright and axe-core are optional. Preview token repairs with `node .gogh/scripts/gogh.mjs repair tokens.css`. Only add `--apply` for authorized edits to a dedicated scoped token sheet.

## Before delivery

If available, run the static audit on affected source files. Use `node .gogh/scripts/gogh.mjs audit PATH` from the project root. Review matches in context, highest priority first (P0 through P3). Report location, evidence, fix, and scoped approvals. Keep accessibility issues open until verified.

Check the rendered interface when possible. Report unavailable checks as UNTESTED. For authorized implementation work, repeat this cycle at most three times. Fix only confirmed deviations within scope, rerun affected checks and compare results. Stop on success, ambiguity, regressions or no progress. Audit-only requests never authorize fixes. Without tools, perform manual checks and state their limits.

Compare the result with saved decisions and the relevant [checklist](references/review.md) sections. Run available checks, fix deviations, and retest. Report verified results, remaining issues, and untested areas. Ask only about unresolved decisions affecting the work.
