# Tasks: Manual Form Review Guidance

**Input**: Design documents from `specs/002-manual-form-review/`

**Prerequisites**: `plan.md`, `spec.md`, and `research.md`

**Tests**: Add focused resource and installer assertions first; verify they fail for the expected missing-resource reason before implementation.

## Phase 1: Resource contract

- [x] T001 Extend `tests/resources.test.js` to require and validate the manual review guide and its entrypoint link.
- [x] T002 Extend `tests/installer.test.js` to assert that the guide is included in the installed ownership manifest.

## Phase 2: Implementation

- [x] T003 Add the review-only workflow and evidence-based report contract in `rules/06-review.md`.
- [x] T004 Link review requests to the new guide from `SKILL.md`.
- [x] T005 Add `rules/06-review.md` to the installer resource allow-list in `src/installer.js`.

## Phase 3: Verification

- [x] T006 Run the focused resource and installer tests.
- [x] T007 Run `npm run check` and confirm all resource links resolve.

## Dependencies and Execution Order

- T001 and T002 establish failing contracts before T003–T005 implement them.
- T006 follows implementation; T007 is the final cross-cutting validation.