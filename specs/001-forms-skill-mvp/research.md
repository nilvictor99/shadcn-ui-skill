# Research: Forms Skill MVP

## Decisions

### Local skill locations

- Claude Code project skills are installed under `.claude/skills/<skill-name>/SKILL.md`, per the [Claude Code skills documentation](https://code.claude.com/docs/en/skills).
- Codex project skills are installed under `.agents/skills/<skill-name>/SKILL.md`, per the [OpenAI Codex skills documentation](https://learn.chatgpt.com/docs/build-skills).
- The MVP requires an explicit `--agent claude|codex` selection. It will not infer the destination from incidental directories and will not write user-global locations.

### Installer implementation

- Use Node.js built-ins only at runtime so local installation has no dependency-install step.
- Keep CLI argument parsing small and explicit; return exit status `0` for success, `1` for conflicts or filesystem errors, and `2` for invalid usage.
- Copy only an allow-listed package resource set (`SKILL.md`, `rules/`, `examples/`, `templates/`, and `anti-patterns/index.md`). Never copy `.specify/`, tests, or development scripts into host projects.
- Place `.shadcn-forms-manifest.json` inside the skill directory. It records manifest format, package version, selected agent, each owned relative file path with its SHA-256 digest, and each directory created by the installer relative to the project root.
- Before any write or deletion, validate the manifest, paths, symlink-free directory chain, and all existing managed file hashes. Unmanaged target directories, unowned path collisions, and locally modified files are conflicts.
- On repeat installation, skip byte-identical files to preserve modification times. Update only paths proven to be owned and unchanged. Because the MVP has a fixed resource allow-list, a future package that removes a previously managed resource must report a conflict; automatic resource retirement is deferred.
- On uninstall, preflight all managed files and recorded directories; abort without deleting anything if a managed file is missing, changed, or a symlink. Otherwise delete only manifest-listed files and recorded directories that remain empty; preserve untracked files and pre-existing directories.

### Form examples and type checking

- Use React 19.3.1, React Hook Form 7.92.0, Zod 4.6.7, `@hookform/resolvers` 7.0.10, TypeScript 7.0.2, and `@types/react` 19.3.3 as the MVP fixture versions. These versions were checked against the npm registry on 2026-11-30 and will be locked by `package-lock.json`.
- Examples use injected submission callbacks instead of pretending to implement authentication, persistence, or authorization. The skill requires each real server action or route to validate untrusted data and enforce authorization independently.
- A typed fixture supplies the consuming project's `@/components/ui/*` shadcn imports. It verifies the examples' TypeScript integration but does not claim to test the visual behavior or implementation of every shadcn component.
- React Hook Form's client `onSubmit` flow requires JavaScript. No progressive-enhancement or no-JavaScript guarantee is made.

## Alternatives Rejected

- **Automatic agent detection**: Existing agent directories may coexist and do not reliably express the requested destination; explicit selection is safer.
- **Global installation**: It broadens the write target and is outside the reviewed MVP.
- **Deleting the skill folder on uninstall**: It can remove untracked or user-edited files; ownership must be file-by-file, and directories must be tracked and removed only if they remain empty.
- **Forcing Next.js Server Actions**: The repository's reference guidance should not impose a backend framework on every shadcn React project.
- **Text-search validator in MVP**: It risks JSX false positives/negatives; a syntax-aware validator is deferred to a later phase.

## Open Questions

None for the MVP. Additional agent integrations, npm publishing, broader example coverage, and a syntax-aware audit command are explicitly deferred.