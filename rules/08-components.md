# R-08 — shadcn/ui components

Use this guide when building, adapting, or reviewing components beyond a complete form. Start by inspecting the host project's installed shadcn/ui components, their local source, package versions, aliases, and existing usage. Components are copied and customized per project; do not assume every upstream component exists or has an unchanged API.

## Choose by intent

| Need | Common component | Guidance |
| --- | --- | --- |
| Trigger an action | `Button` | Use a real button, choose the correct `type`, and use existing explicit variants/sizes. |
| Enter short or long text | `Input`, `Textarea` | Use a visible associated label, meaningful `type`, and project-appropriate autocomplete. |
| Choose one or many values | `Select`, `Combobox`, `RadioGroup`, `Checkbox` | Match the control to the number of options and interaction; keep labels and selected state clear. |
| Toggle a setting | `Switch` | Often fits an on/off setting that takes effect immediately; use a checkbox for form selection or deferred submission. |
| Group or emphasize content | `Card`, `Badge`, `Avatar`, `Table`, `Skeleton` | Preserve content hierarchy and provide useful loading/empty states where data is asynchronous. |
| Navigate or switch views | `Tabs`, `Breadcrumb`, `NavigationMenu`, `Sidebar` | Use the component whose semantics match the interaction; do not style generic containers as navigation without behavior. |
| Show contextual or interruptive UI | `Tooltip`, `Popover`, `Dialog`, `AlertDialog`, `Sheet`, `Alert` | Choose the least disruptive pattern; ensure focus, keyboard dismissal, and accessible naming follow the installed API. |

Names and availability vary. Inspect the project's component source and usage before copying a pattern, and use the exact API present in that project.

## Implementation rules

- Prefer the project's existing primitive and composition API over a new hand-rolled control. Avoid replacing a customized component with an assumed upstream implementation.
- Use semantic elements and accessible names. Associate labels with inputs, give icon-only buttons an accessible name, and ensure the visible focus indicator is not removed.
- For `Button`, distinguish form submission (`type="submit"`) from ordinary actions (`type="button"`); use the project's destructive/secondary variants instead of inventing color-only semantics.
- For `Input`, choose the appropriate input type and autocomplete behavior. Placeholder text is not a label. For a field with errors or help, connect the message using the project's established description/error API.
- Keep keyboard behavior and focus management intact for menus, popovers, dialogs, tabs, and other composite widgets. Do not recreate primitive behavior with clickable `div` elements.
- Model loading, disabled, selected, empty, error, and success states when the interaction needs them. Preserve usable feedback and recovery after errors.
- Follow the host project's explicit variants and composition patterns. Avoid proliferating boolean props or adding a new styling/dependency abstraction for a one-off component.
- Adapt [button](../templates/button.tsx) and [labeled input](../templates/input.tsx) snippets only after confirming the import aliases and APIs exist. They are starting points, not a component generator.
- Do not install packages, run a component generator, or edit shared configuration unless the user approves that change.

For a complete form, also follow [form primitives](02-form-primitives.md), [validation](03-validation.md), [submission](05-submission.md), and [accessibility](07-a11y.md). Use the [general UI review](10-ui-review.md) guide when asked to audit existing components.