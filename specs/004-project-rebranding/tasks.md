# Tasks: Project Rebranding to shadcn/ui Skill

**Input**: Design documents from `specs/004-project-rebranding/`

**Prerequisites**: `plan.md`, `spec.md`, and `research.md`

## Phase 1: Product identity

- [x] T001 Rename package metadata, lockfile identity, executable name, and CLI help to `shadcn-ui-skill`.
- [x] T002 Rename skill frontmatter, new manifest identity, new Claude Code/Codex destinations, and README references to `shadcn-ui`.
- [x] T003 Rename the project directory to `shadcn-ui-skill` and update active test helpers and install assertions.

## Phase 2: Safe legacy compatibility

- [x] T004 Prevent a new install from duplicating an existing legacy `shadcn-forms` destination.
- [x] T005 Allow uninstall to validate and remove unchanged legacy installs through the old manifest name and path.
- [x] T006 Add coverage for legacy destination conflicts and legacy uninstall.

## Phase 3: Verification

- [x] T007 Run focused installer and CLI tests, then `npm run check`.
- [x] T008 Confirm package metadata, documentation, and Spec Kit records reflect the new active identity.