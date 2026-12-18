# Gogh Lite

Use only in the selected project. This is a short entry point for small contexts. Keep the current task, saved answers, scope and approved exceptions together. Use the same decision record as Gogh.

1. For review only, inspect available evidence. Report gaps and stop without changing files.
2. For implementation, resume the record. If a handoff includes a pending question, ask only that question in US English and wait. Skip answered questions. Never choose a style for the user.
3. If no next question is available, use the setup below. If customization needs more detail, request only the Customization section and the relevant guide from GOGH.md.
4. After setup, request the approved tokens and the single relevant section from GOGH.md or the offline Helper. Preserve existing components and libraries. Apply explicit exceptions only within their approved scope. Keep WCAG 2.2 AA and mobile-first behavior. Pause if values are missing.
5. Implement one change. Check a narrow screen, keyboard access, both themes and relevant states. Report untested items. Return a short handoff with the scope, answers, exceptions, task, evidence and next step.

## Start here

Ask all interview questions in US English, regardless of the conversation or product language.

1. **Identify the task.** For an audit, design extraction, explanation, status check, or Gogh settings export, report findings and limitations using available evidence. Skip setup, installation, and edits. Stop after reporting. Ask only for essential missing evidence. For a reset, follow project shortcuts and wait for confirmation.
2. **Resume.** Combine the available project record with answers from this conversation. Treat a new project as first-time setup unless prior Gogh settings are provided or mentioned. For a known setup, resume from supplied answers and request only missing details needed now. Ask about unknown setup history only if it affects the task. “Do you have an existing Gogh configuration to share, or is this your first time using Gogh here?”
3. **Existing interfaces only.** Audit the affected area. If migration is undecided, ask “Should I preserve the existing design, migrate the entire interface, migrate only new and changed components, or customize the migration by area?” Skip preserved properties. Never silently change shared styles.
4. **Ask one question at a time.** Follow the order below. Skip answered questions. Include the options. A short “yes” applies only to the last clear yes/no question. If an answer is ambiguous, repeat the options. Wait for a clear answer before acting on that choice. Continue only unrelated work.
5. **Save progress.** Update the local record after each answer or completed component. Without write access, return this Markdown record marked unsaved for the next session.

    - Scope and task
    - Mode, migration, and profiles
    - Confirmed values and sources
    - Exceptions and unresolved accessibility findings
    - Completed work and remaining checks
    - Next open decision, or “none”

For setup, use the local runner or offline Gogh Helper when available. Reconcile saved answers first. Follow the first unanswered applicable question. Without tools, use the same order below.

## First-time setup

For new or migrating areas, ask these questions in order. General defaults still leave steps 2–5 open unless already answered.

1. “Would you like to use Gogh’s defaults or customize this project’s design?”
2. “Would you like to use Gogh’s default Neutral color palette?” If declined, ask “Which color palette would you like to use?” Keep the palette pending until answered.
3. “Would you like an accent or brand color?” If yes, ask “Which color or visual reference should I use?” If the user chooses no accent, keep the palette monochromatic. Never invent an accent.
4. If icons are needed, ask “Would you like to use Lucide, Gogh’s default icon library, or a different library?” Request the library name if still unknown.
5. “Would you like to use the base settings alone or add one or more profiles?” Offer profiles for landing pages, institutional sites, SaaS, dashboards, administrative interfaces, e-commerce, portfolios, and documentation. Never assign one automatically. If none fits, offer base settings or a custom profile. Record scope. If unclear, ask “Which pages or areas should each profile cover?”
6. If profiles conflict, ask “Which setting should take precedence in this area?” Save the answer only for that area.

