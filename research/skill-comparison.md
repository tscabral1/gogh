# Gogh feature comparison

Reviewed December 15, 2026. This is a sample of popular web design skills and a stack-specific reference. The directory numbers are per-skill installs reported by skills.sh and stars for the entire GitHub repository. They are snapshots, not verified download counts, active users, or an exhaustive ranking.

| Skill | Installs | Repository stars | Overlap with Gogh | Difference |
|---|---:|---:|---|---|
| [Anthropic Frontend Design](https://skills.sh/anthropics/skills/frontend-design) | 1.3M | 208.1K | Intentional typography, composition, audience, and avoidance of generic layouts. | [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) encourages creative direction based on the brief. Gogh defers unapproved choices to the user. |
| [Vercel Web Design Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | 986.9K | 35.9K | Keyboard access, focus, reduced motion, forms, error feedback, and localization. | Vercel fetches [current rules](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) and asks for findings by file and line. Gogh's bundled review has less detail on image sizing, resource loading, and long-list performance. |
| [Taste Skill](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend) | 905.4K | 129.3K | Density, motion, visual hierarchy, and restrictions on generic presentation. | Taste infers creative direction from a brief and uses controls for visual variation, motion intensity, and density. Gogh uses explicit profiles, motion rules, and approved overrides. |
| [UI UX Pro Max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) | 514.7K | 163.8K | A shared design baseline with scoped overrides, typography, color, data visualization, and tokens. | [Search and generation](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#readme) include industry recommendations, generated previews, and DTCG export. Gogh ships approved CSS and flat JSON groups. Its research comparators are development tools. |
| [Impeccable](https://skills.sh/pbakaus/impeccable/impeccable) | 489.7K | 126.6K | Persistent context, anti-patterns, scoped exceptions, and interface review. | [Impeccable](https://github.com/pbakaus/impeccable#readme) includes a deterministic pattern detector, scored critique, prioritized reports, and specialized refinement commands. Gogh has token and contrast checks and a model-guided checklist. |
| [shadcn](https://skills.sh/shadcn-ui/ui/shadcn) | 187.2K | 130.6K | Existing bases, accessible composition, semantic colors, and preserving local variants. | The [official skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) includes registry discovery, CLI diagnostics, dry runs, and diffs. Gogh governs component use and authorization across stacks. |

### Additional comparisons

These three complementary skills also appear in the [skills.sh directory](https://skills.sh/). The three Taste entries share a repository. Do not add their star counts together.

| Skill | Installs | Repository stars | Overlap with Gogh | Difference |
|---|---:|---:|---|---|
| [Emil Design Engineering](https://skills.sh/emilkowalski/skills/emil-design-eng) | 539.9K | 65.4K | Close review of controls, motion, and transitions. | The [wider collection](https://github.com/emilkowalski/skills) includes specialized motion review and frame-drop diagnosis. Gogh provides timing and interruption rules without dedicated profiling. |
| [High-End Visual Design](https://skills.sh/leonxlnx/taste-skill/high-end-visual-design) | 459.0K | 129.3K | Explicit visual restrictions and hierarchy. | Prescribed nested cards, alternate fonts, and strongly styled effects conflict with Gogh's preference controls. Keep these opt-in. |
| [Redesign Existing Projects](https://skills.sh/leonxlnx/taste-skill/redesign-existing-projects) | 458.9K | 129.3K | Existing-project review and incremental changes across CSS stacks. | The reference prioritizes visual improvements by impact. Gogh prioritizes the user's migration scope and existing component choices. |

## What the two editions actually provide

| Capability | Modular | Portable |
|---|---|---|
| Setup, custom categories, profiles, and scoped exceptions | [Entry point](../SKILL.md) and [interview](../references/inventory.md) | Same interview and profile rules in the document |
| Local continuity | [Project record](../references/project.md) when writing is available | Reuse the Markdown record in the next chat |
| Anti-pattern enforcement | [Restrictions](../references/restrictions.md), [review](../references/review.md), optional [token](../scripts/check-tokens.mjs) and [contrast](../scripts/contrast.mjs) checks | Written rules and manual checklist |
| Implementation aids | CSS, JSON, local fonts, JavaScript examples, and [excerpt tool](../scripts/context.mjs) | Text, code examples, tables, and section index |
| Accessibility and behavior | [WCAG 2.2 AA policy](../references/accessibility.md), [controls](../references/controls.md), [overlays](../references/surfaces.md), and [feedback](../references/notifications.md) | Same design requirements. Evidence still requires testing the actual product. |

Repository tests verify the skill and sample components. They do not automatically audit an installed project's website. The local token checker compares supplied values and references. It cannot judge visual composition or prove that a rendered page is accessible.

## Recommended priorities

1. Add an optional local audit of high-confidence violations with file, line, severity, evidence, and the matching approved exception. Flag uncertain visual findings for manual review.
2. Add performance checks for image dimensions, loading priority, font requests, and long lists. Verify changes in the rendered product.
3. Offer optional shadcn change previews and dependency inspection when the project uses that stack.
4. Consider a preview of the saved design settings. Keep new visual directions, palettes, and fonts opt-in.

These are recommendations. No external skill, command suite, or runtime dependency is bundled by this review.
