# R-09 — Themes and design tokens

Use this guide for color, light/dark mode, design-token, or component styling requests. First inspect the host project's global styles, shadcn/ui generation, Tailwind version/configuration, theme provider or switch, and current token names. File locations, variable formats, and utility mappings vary; do not assume a fixed setup.

## Use semantic tokens

- Prefer semantic roles such as background/foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, and ring over raw color values in component markup.
- In CSS-variable based shadcn themes, these roles commonly appear as variables such as `--background`, `--foreground`, `--primary`, `--border`, and `--ring`. Use the names and value format actually defined by the project.
- Keep paired foreground and surface tokens coordinated. A surface token should have a readable foreground; interactive, destructive, muted, and focus states need intentional contrast too.
- Reuse existing token utilities or component variants. Do not add a competing palette, scatter hex values through components, or rename tokens without tracing their consumers.

## Adapt the theme mechanism

- Preserve the host's current mechanism for selecting a theme, such as a class, data attribute, system preference, or theme provider. Do not add another provider or switch as a side effect of a color request.
- Update the relevant light and dark token sets when both modes are supported. If the project supports only one mode, do not claim or create a second mode without the requested scope.
- Check the installed Tailwind major version and shadcn/ui setup before editing utilities or configuration. Tailwind v3 and v4 projects can differ in configuration and CSS-first conventions; follow the repository's actual setup rather than pasting version-specific boilerplate.
- Keep component-level styling tied to semantic tokens so global theme changes propagate consistently. Use a one-off literal only when it is intentional, local, and consistent with project conventions.
- Consider hydration and persisted theme behavior in server-rendered applications; do not add client-only theme state that causes a visible flash or mismatch.

## Verify the change

Inspect affected components in every supported theme and state, including hover, focus-visible, disabled, selected, error, and destructive states as applicable. Check text/surface contrast and focus visibility, not just whether the colors look similar. Prefer the host project's existing visual checks; state clearly when runtime rendering or contrast cannot be verified from available tooling.

Do not replace global styles, migrate Tailwind versions, regenerate shadcn components, or introduce a theme dependency unless the user explicitly requests it. For component-specific review, use [general UI review](10-ui-review.md).