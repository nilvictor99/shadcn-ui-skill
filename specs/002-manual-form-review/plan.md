# Implementation Plan: Manual Form Review Guidance

**Branch**: `002-manual-form-review` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-manual-form-review/spec.md`

## Summary

Add a discoverable manual form-review workflow to the skill. The checklist directs an agent to inspect the host implementation, trace trust boundaries, check accessibility and user-visible states, and report only evidence-backed findings; it does not add a heuristic validator.

## Technical Context

**Language/Version**: Markdown resources; Node.js 20.11+ built-in test runner

**Primary Dependencies**: None

**Storage**: N/A

**Testing**: `node:test` resource-contract and installer-manifest tests

**Target Platform**: Claude Code and Codex project-local skills

**Project Type**: Packaged documentation and local CLI

**Performance Goals**: N/A

**Constraints**: Preserve the MVP's supported agent paths and allow-listed package resources; no automated analysis claims or project edits during review-only requests.

**Scale/Scope**: One review guide, one entrypoint link, installer allow-list entry, and focused checks.

## Constitution Check

**Status**: PASS

- **I. Respect the Host Project**: Guide requires using the host's actual framework, form library, and component conventions.
- **II. Server Boundaries Are Authoritative**: Review follows untrusted data through server validation and authorization.
- **III. Accessible Forms by Construction**: Review checks labels, semantics, keyboard use, and error/status feedback.
- **IV. Safe, Reversible Installation**: The resource is added to the existing allow-list and covered by manifest tests; no new filesystem behavior is introduced.
- **V. Verifiable, Incremental Delivery**: Resource-contract tests verify discoverability, key dimensions, and packaging; no validator is claimed.

## Project Structure

```text
specs/002-manual-form-review/
├── spec.md
├── plan.md
├── research.md
└── tasks.md

rules/06-review.md
SKILL.md
src/installer.js
tests/resources.test.js
tests/installer.test.js
```

**Structure Decision**: Keep reviewer instructions as a linked rule resource alongside the existing skill documentation. Use the existing package allow-list and tests rather than introducing a new runtime subsystem.

## Complexity Tracking

No constitution violations.