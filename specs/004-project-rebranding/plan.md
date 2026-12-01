# Implementation Plan: Project Rebranding to shadcn/ui Skill

**Branch**: `004-project-rebranding` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-project-rebranding/spec.md`

## Summary

Rename the project identity to `shadcn-ui-skill` / `shadcn-ui` across the project folder, package, CLI, skill metadata, documentation, and new installer destinations. Preserve safe uninstall support for previous `shadcn-forms` installs and require explicit removal before installing the renamed copy.

## Technical Context

**Language/Version**: Markdown and JSON; JavaScript ESM; Node.js 20.11+

**Primary Dependencies**: None added

**Storage**: Local project files and installer ownership manifests

**Testing**: `node:test`, package metadata review, TypeScript example check

**Target Platform**: Claude Code and Codex project-local skills

**Project Type**: Packaged documentation and local CLI

**Performance Goals**: N/A

**Constraints**: Do not overwrite or automatically migrate legacy installations; preserve ownership-hash checks and all form-specific resources.

**Scale/Scope**: Project folder, package and lock metadata, executable, skill frontmatter, installer constants and compatibility handling, tests, README, and this feature record.

## Constitution Check

**Status**: PASS. The rename changes product identity only; it retains the React/shadcn/ui scope, form specialization, host-project constraints, safe installation boundaries, and existing quality gates.

## Project Structure

```text
specs/004-project-rebranding/
├── spec.md
├── plan.md
├── research.md
└── tasks.md

package.json
package-lock.json
bin/shadcn-ui-skill.js
src/cli.js
src/installer.js
SKILL.md
README.md
tests/
```

**Structure Decision**: Keep prior feature folders as historical records. The new feature documents the later rename and tests only the active product identity plus legacy uninstall behavior.

## Complexity Tracking

No additional runtime dependency or automatic migration subsystem is introduced.