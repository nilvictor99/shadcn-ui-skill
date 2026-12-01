---
name: shadcn-ui
description: >
  Build, modify, or review React interfaces that use shadcn/ui. Use for
  components such as buttons, inputs, dialogs, cards, and navigation; design
  tokens and themes; accessibility; and forms. Preserve the project's existing
  stack and component APIs; do not trigger for unrelated frameworks.
---

# shadcn/ui Interface Development

Help build interfaces that fit the host project. Follow its current framework, package versions, aliases, styling system, installed UI components, and conventions. React Hook Form with Zod is the reference path for forms in these examples, not a reason to migrate an existing project.

## Non-negotiable boundaries

- Inspect the project before writing: identify its framework, shadcn/ui generation, component source and APIs, aliases, Tailwind version, and theme setup. Do not assume every upstream component is installed.
- Preserve existing project conventions. Do not install dependencies, add/regenerate shadcn components, or rewrite configuration without the user's approval.
- Use semantic HTML, accessible names and labels, keyboard-operable controls, visible focus, and understandable interaction states.
- Use the project's semantic design tokens and theme mechanism rather than introducing hard-coded colors or a competing theme system.
- Client-side validation improves feedback only. Every server action, route handler, or other trusted boundary must validate incoming data again and authorize the requested operation.
- React Hook Form's client `onSubmit` flow requires JavaScript. It does not provide progressive enhancement or a no-JavaScript submission path.
- Use associated labels, visible field/root errors, and a pending state. Disable submit while the request is pending.
- In RHF forms, keep field values in the form controller rather than `useState`; reserve local state for transient presentation.
- Never log passwords, tokens, or form payloads. Do not invent backend behavior, authentication, or persistence.

## Route to the relevant resources

- Check the host stack first: [stack and compatibility](rules/01-stack.md).
- For component selection, variants, composition, and interaction states, follow [shadcn/ui components](rules/08-components.md); start with the [button](templates/button.tsx) or [labeled input](templates/input.tsx) snippet when useful.
- For colors, design tokens, or light/dark mode, follow [theming](rules/09-theming.md) and adapt the host project's actual CSS/Tailwind setup.
- For a component or theme review, use the [UI review](rules/10-ui-review.md) guide. For a form review, use the [manual form review](rules/06-review.md) workflow; review-only requests must not change files.
- For an RHF form, use the [shadcn form primitives](rules/02-form-primitives.md), [validation rules](rules/03-validation.md), [submission rules](rules/05-submission.md), and [accessibility rules](rules/07-a11y.md).
- Adapt a [login](examples/login/README.md), [signup](examples/signup/README.md), or [profile settings](examples/profile-settings/README.md) example before creating a common form from scratch.
- For one field, start with the [input](templates/field-input.tsx), [textarea](templates/field-textarea.tsx), [select](templates/field-select.tsx), or [checkbox](templates/field-checkbox.tsx) template.
- Before finishing, review [anti-patterns](anti-patterns/index.md).

## General implementation checklist

- Match the installed component APIs and existing composition/variant patterns; keep component responsibilities focused.
- Use semantic theme tokens and verify affected surfaces in each supported color mode.
- Provide accessible names, keyboard behavior, visible focus, and pending/empty/error/success states where relevant.
- For forms, keep schemas outside the component, derive form types from the schema, and provide appropriate defaults for controlled fields.
- When following the RHF/shadcn reference pattern, use `FormField` → `FormItem` → `FormLabel` → `FormControl` → `FormMessage`.
- Surface server errors safely, validate again at the server boundary, and avoid exposing internal details.
- Run the host project's existing typecheck and tests. Do not install dependencies or change architecture without permission.