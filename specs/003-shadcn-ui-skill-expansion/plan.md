# Implementation Plan: General shadcn/ui Skill Expansion

**Branch**: `003-shadcn-ui-skill-expansion` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-shadcn-ui-skill-expansion/spec.md`

## Summary

Broaden the existing forms skill into a practical shadcn/ui interface skill by adding discoverable component, theme, and general review guidance plus basic button/input templates. Preserve the existing form expertise, host-project adaptation constraints, and installer identifiers.

## Technical Context

**Language/Version**: Markdown resources, TSX snippets; Node.js 20.11+ built-in test runner

**Primary Dependencies**: None added; host project provides its own shadcn/ui components

**Storage**: N/A

**Testing**: `node:test` resource contracts, installer manifest tests, existing example TypeScript check

**Target Platform**: Claude Code and Codex project-local skills

**Project Type**: Packaged documentation and local CLI

**Performance Goals**: N/A

**Constraints**: Preserve package/CLI/install identities; do not install dependencies or assume a fixed Tailwind/shadcn configuration; retain all form functionality.

**Scale/Scope**: Entry point, three UI guides, two component snippets, installer allow-list, readme, constitution, feature artifacts, and focused resource tests.

## Constitution Check

**Initial status**: NEEDS AMENDMENT

- Existing Principle I and Product Constraints explicitly scope the product to forms. Update the constitution to define the broader React/shadcn/ui interface scope while retaining host-stack adaptation.
- Existing Principle III is form-specific. Generalize it to accessible UI components while keeping detailed form-specific obligations.
- Principles II, IV, and V remain applicable.
- Per constitution governance, this material scope expansion requires a MINOR amendment and an impact report.

**Post-amendment status**: PASS. The constitution is updated to version 1.1.0 and all new resources remain within React/shadcn/ui scope.

## Project Structure

```text
specs/003-shadcn-ui-skill-expansion/
├── spec.md
├── plan.md
├── research.md
└── tasks.md

rules/08-components.md
rules/09-theming.md
rules/10-ui-review.md
templates/button.tsx
templates/input.tsx
SKILL.md
README.md
.specify/memory/constitution.md
src/installer.js
tests/resources.test.js
tests/installer.test.js
```

**Structure Decision**: Keep each on-demand topic in a separate Markdown rule, add short TSX starting points alongside existing field templates, and use the existing installer resource allow-list and contract tests.

## Complexity Tracking

No additional runtime subsystem or project dependency is introduced. The constitution amendment is required because the product scope expands beyond forms.