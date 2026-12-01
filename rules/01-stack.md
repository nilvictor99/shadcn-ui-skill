# R-01 — Respect the host stack

Inspect `package.json`, the existing forms, and the project's shadcn components before writing.

- If the project already uses React Hook Form and Zod, follow that setup and its installed versions.
- If it uses another form library, keep that library and use existing local conventions. Do not add a second form system or migrate without asking.
- If it is not a React project with shadcn/ui, explain that this skill's examples do not directly apply; do not generate Next.js or shadcn-specific code for another stack.
- The examples use React 19, React Hook Form 7, Zod 4, and local `@/components/ui/*` imports. Adapt aliases and APIs to the host repository rather than copying assumptions.
- Do not install shadcn/ui or form dependencies as part of a form change unless the user asks.