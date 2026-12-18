# Tailwind CSS

Use Tailwind CSS by default in new compatible web projects. Keep the installed major version and build pipeline in existing projects. Respect approved migration boundaries. Never install globally, replace an existing styling system, or introduce a second framework without approval. If the project cannot use Tailwind, implement the same approved tokens with its existing styling tools. The interview and design rules work without a CLI.

## Interview

In default mode, record the styling system and version without asking again. In custom mode, if styling is in scope, ask “Would you like to use Tailwind CSS, keep the current styling system, or choose another approach?” For a migration, ask “Which areas should adopt Tailwind, and which should keep their current styles?” Skip questions already answered.

## Implementation order

1. Inspect the package manifest, lockfile, build system, global stylesheet, theme selector, shared components, and shadcn configuration. Respect the package manager. Reuse working integrations. Add only the dependencies needed by the chosen stack. Use production builds, never a browser CDN in production.
2. Choose the area’s profile and read its saved decisions. Map each visual property to the approved token before writing classes. Libraries do not define Gogh’s style. Keep one source of truth for typography, spacing, color, radii, borders, shadows, motion, and focus.
3. In Tailwind v4, import Tailwind once. Use the modular tailwind.css bridge or the equivalent mappings below. Use @theme inline when referencing existing CSS variables. In v3, extend the local theme with equivalent CSS variable references and use the existing content paths and dark-mode selector. Do not mix v3 directives and v4 syntax.
4. Match the actual theme selector. The Gogh default sets data-theme on the root before first paint. Use semantic classes that resolve in both themes. Keep any explicit dark variants consistent with that selector, including portal content.
5. Start with unprefixed mobile styles. Add md and lg only if they resolve to the approved 768px and 1024px breakpoints. If configured differently, map the project’s existing breakpoints to the approved thresholds without changing unrelated screens.
6. Compose existing controls and shared variants. Keep complete, statically discoverable class names in a lookup table. Avoid interpolated class fragments. Use flex or grid with gap utilities. Keep component dimensions and icon sizing in shared variants. Make hover conditional on pointer support. Preserve visible keyboard focus, target sizes, disabled states, and reduced motion.

## Token map

| Utility | Source |
|---|---|
| font-sans | --gogh-family |
| bg-background, bg-card | --surface-page, --surface-card |
| text-foreground, text-muted-foreground | --text-body, --text-secondary |
| bg-primary, text-primary-foreground | --primary, --primary-foreground |
| border-border, border-input, ring-ring | --border-default, --border-field, --color-focus |
| bg-gogh-hover, bg-gogh-selected | --surface-hover, --surface-selected |
| rounded-gogh-control, rounded-gogh-panel | --radius-md, --radius-lg, only where approved |
| shadow-gogh-overlay | --shadow-md, only for overlays assigned this level |
| gap-2, gap-4 | 8px and 16px when the base step is 4px |

Use the component-specific rules when a role has its own dimensions. A class in this table is available only when the matching rule calls for it. If a default utility differs from Gogh, add a semantic mapping to the existing approved token.

## Token dependencies

For the modular v4 bridge, import Tailwind and the applicable Gogh styles before tailwind.css. The bridge uses typography.css, neutral.css, primary.css, surface-colors.css, text-colors.css, borders.css, radius.css, and shadows.css. Include the project’s approved font and theme setup. Merge existing shadcn aliases in one place. Keep a project's working theme selector if it differs from Gogh's default.

## Prevent generic output

- Never infer a new accent, gradient, glow, blur, font, oversized headline, or animation from a Tailwind example. Avoid decorative icons, repeated card grids, identical radii on every layer, pill-shaped controls, and shadows on every panel. Use the [restrictions](restrictions.md) and the user’s scoped exceptions.
- Do not hard-code palette steps in components, copy default sample colors, use arbitrary one-off values to approximate approved tokens, or stack conflicting utilities. For a genuinely dynamic measurement, bind the measured value to a scoped CSS variable. Record any new design value before use.
- Keep headings, body text, and spacing on the [approved scales](preferences.md). Preserve neutral surfaces and readable contrast. Use transitions only for approved properties. Never add transition-all, decorative loops, or motion to fill empty space.
- For upgrades, compare generated components to the existing local version. Preserve accessibility and project-specific variants. Test a production build, ensure all classes resolve, and inspect narrow and wide layouts, both themes, keyboard navigation, zoom, and reduced motion. Report checks you could not run.
