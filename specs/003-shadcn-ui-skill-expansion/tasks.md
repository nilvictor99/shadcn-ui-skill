# Tasks: General shadcn/ui Skill Expansion

**Input**: Design documents from `specs/003-shadcn-ui-skill-expansion/`

**Prerequisites**: `plan.md`, `spec.md`, and `research.md`

**Tests**: Add resource and installer assertions first; verify they fail because the new resources are absent, then implement the guides and packaging.

## Phase 1: Contract tests

- [x] T001 Extend `tests/resources.test.js` to require component, theme, and general-review resources and validate their minimum coverage.
- [x] T002 Extend `tests/installer.test.js` to require all new resources in both agent ownership manifests.
- [x] T003 Run focused resource and installer tests and confirm failures are caused by missing resources.

## Phase 2: Product scope and guidance

- [x] T004 Amend `.specify/memory/constitution.md` to cover general shadcn/ui interface work and accessible components; bump the version to 1.1.0 and record the impact report.
- [x] T005 Broaden the skill description and route component, theme, and general UI review requests in `SKILL.md` while preserving form routing.
- [x] T006 Add component selection, implementation, accessibility, and state guidance in `rules/08-components.md`.
- [x] T007 Add host-adaptive semantic token, light/dark, and contrast guidance in `rules/09-theming.md`.
- [x] T008 Add review-only general UI inspection and evidence format in `rules/10-ui-review.md`.
- [x] T009 Add adaptable button and labeled input snippets in `templates/button.tsx` and `templates/input.tsx`.
- [x] T010 Add the new guides and snippets to `src/installer.js` and describe the broadened scope in `README.md`.

## Phase 3: Verification

- [x] T011 Run focused resource and installer tests and confirm all new resource contracts pass.
- [x] T012 Run `npm run check` and `npm pack --dry-run` to verify examples, links, and package contents.
- [x] T013 Mark the delivered feature and completed tasks in this Spec Kit feature directory.