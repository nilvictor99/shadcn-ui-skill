# Implementation Plan: Forms Skill MVP

**Branch**: `001-forms-skill-mvp` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-forms-skill-mvp/spec.md`

## Summary

Create a local, source-based shadcn forms skill with a small canonical React/RHF/Zod example set and a safe, manifest-backed installer for Claude Code and Codex project skill directories. Keep the skill adaptive to host repositories, validate untrusted data on the server, and make installation repeatable and reversible without overwriting user work.

## Technical Context

**Language/Version**: Node.js 20.11+ for the installer; TypeScript 7.0.2 with React 19.3.1 for example type-checking

**Primary Dependencies**: No runtime dependencies. Fixture dev dependencies pinned in `package-lock.json`: TypeScript 7.0.2, React 19.3.1, `@types/react` 19.3.3, React Hook Form 7.92.0, Zod 4.6.7, and `@hookform/resolvers` 7.0.10. shadcn UI components are represented by a typed local fixture.

**Storage**: Local files only; one JSON ownership manifest inside each installed skill directory.

**Testing**: Node.js built-in `node:test` for CLI/installer behavior and `tsc --noEmit` for the canonical examples.

**Target Platform**: Local developer projects on Linux, macOS, or Windows with Node.js 20.11+.

**Project Type**: Packaged documentation and local CLI.

**Performance Goals**: No benchmark requirement; installation handles only the small packaged MVP resource set and must avoid rewriting unchanged files.

**Constraints**: Explicit agent selection; local-only targets; no global installation, package publishing, prompts, dependency installation, overwrite flags, or automatic migration of host form stacks. Reject symlinks and path traversal.

**Scale/Scope**: One skill package, two agent destinations, three examples, four field templates, a concise entrypoint, and focused installer/type-check tests.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Status**: PASS before research and PASS after design.

- **I. Respect the Host Project**: Scope and skill rules preserve existing host frameworks, versions, and form libraries; no automatic migration.
- **II. Server Boundaries Are Authoritative**: Examples require server validation and do not claim no-JavaScript support.
- **III. Accessible Forms by Construction**: Examples include labels, field/root error surfaces, and pending states.
- **IV. Safe, Reversible Installation**: Explicit local targets, ownership manifest, conflict preflight, symlink/path checks, and safe uninstall are required.
- **V. Verifiable, Incremental Delivery**: Focused CLI tests and a pinned TypeScript fixture cover this MVP; later phases are excluded.

## Project Structure

### Documentation (this feature)

```text
specs/001-forms-skill-mvp/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/installer-cli.md
└── tasks.md
```

### Source Code (repository root)

```text
SKILL.md
README.md
rules/
examples/{login,signup,profile-settings}/
templates/{field-input,field-textarea,field-select,field-checkbox}.tsx
anti-patterns/index.md
bin/shadcn-forms-skill.js
src/{cli,installer}.js
tests/installer.test.js
tests/cli.test.js
tests/resources.test.js
tests/uninstall.test.js
tests/helpers/
tests/fixtures/
specs/001-forms-skill-mvp/
```

**Structure Decision**: A single root package keeps the skill resources, its small CLI, and tests together. Packaged resources are the only files copied into a host project; `src/`, `bin/`, `tests/`, and `.specify/` remain development-only.

## Complexity Tracking

No constitution violations. A JSON manifest is the minimum mechanism that supports idempotent updates and safe uninstall without relying on broad directory deletion.
