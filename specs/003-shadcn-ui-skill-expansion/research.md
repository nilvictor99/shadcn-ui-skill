# Research: General shadcn/ui Skill Expansion

## Decisions

### Expand the skill rather than replace the form specialization

- Preserve the tested form examples, validation/submission rules, and form review guide.
- Add separate component, theming, and general UI review resources and route requests from the entrypoint.
- Treat "global" as broader shadcn/ui coverage, not arbitrary frameworks or design systems.

### Follow the host project's actual component APIs

- shadcn/ui components can be copied, customized, updated, or omitted per project; the skill must direct the agent to inspect local source, package versions, aliases, and current usage.
- Use a decision guide across actions, inputs, display, navigation, and overlays instead of claiming every project's component inventory is identical.
- Provide small button and labeled-input snippets as adaptable starting points. Do not install dependencies or regenerate components without user approval.

### Guide themes through semantic tokens

- Explain semantic color tokens and CSS-variable based light/dark themes as a common approach, not an invariant file structure.
- Require discovery of the project's current theme switch, CSS, Tailwind version/configuration, and shadcn/ui generation before edits.
- Validate both applicable modes, text/surface contrast, focus visibility, and state colors.

### Keep review evidence-based and installation compatible

- General UI review reports only findings supported by file/line evidence and does not edit files on review-only requests.
- Retain the package, CLI, manifest, and installation directory identifiers. This avoids orphaning installed copies and is explicitly part of the feature contract.
- Add new resources through the existing allow-list and verify they appear in Claude Code and Codex manifests.

## Alternatives Rejected

- **Replace form guidance with generic component guidance**: Would regress the existing tested feature and fail the user's implicit continuation request.
- **Assume one Tailwind/shadcn file layout**: Projects differ across Tailwind versions and customized component registries.
- **Auto-install UI components or dependencies**: This changes host projects and exceeds the user-authorized documentation expansion.
- **Rename package and installation paths**: Not needed for the expanded capability and could leave existing local skill installations behind.
- **Add a source scanner or automatic theme migration**: The requested scope is reusable agent guidance, not a syntax-aware auditing or transformation system.