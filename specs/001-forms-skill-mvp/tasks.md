# Tasks: Forms Skill MVP

**Input**: Design documents from `specs/001-forms-skill-mvp/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/installer-cli.md`, and `quickstart.md`

**Tests**: Required by FR-015 and SC-003/SC-004. Write focused tests before the corresponding implementation and verify they fail for the expected reason.

**Organization**: Tasks are grouped by user story and ordered by dependency. `[P]` means the task touches different files and can proceed independently.

## Phase 1: Setup

**Purpose**: Establish a reproducible Node package and validation commands.

- [x] T001 Create `package.json` with name `shadcn-forms-skill`, version `0.1.0`, Node.js `>=20.11`, private package metadata, CLI bin mapping, scripts, and exact fixture dev dependency versions from `plan.md`.
- [x] T002 Generate `package-lock.json` from the exact declared versions and add `.gitignore` entries for `node_modules/` and test output.
- [x] T003 Add the example TypeScript configuration at `tests/fixtures/tsconfig.json` with strict mode and the `@/components/ui/*` fixture alias.

---

## Phase 2: Foundational

**Purpose**: Prepare isolated test support before any installer behavior is implemented.

- [x] T004 Add reusable temporary-project and CLI-spawn helpers in `tests/helpers/project.js` for isolated filesystem tests.

**Checkpoint**: Package scripts, pinned dependencies, and isolated test helpers are ready; user-story tests can now be written.

---

## Phase 3: User Story 2 - Build a reliable form from guidance (Priority: P1)

**Goal**: Provide concise adaptive instructions and three typed canonical examples with accessible fields and clear server-validation boundaries.

**Independent Test**: Verify every `SKILL.md` resource link resolves, the entrypoint remains under 300 lines, the examples type-check, and the instructions preserve an existing host form stack.

### Tests for User Story 2

- [x] T005 [P] [US2] Write resource contract tests in `tests/resources.test.js` for entrypoint length, linked resource existence, required MVP examples/templates, and explicit server-validation/JavaScript boundaries; run and confirm expected failures before adding resources.

### Implementation for User Story 2

- [x] T006 [P] [US2] Add typed fixture components for `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormMessage`, `Input`, `Textarea`, `Select`, `Checkbox`, and `Button` under `tests/fixtures/shadcn/components/ui/`.
- [x] T007 [P] [US2] Add `examples/login/schema.ts`, `form.tsx`, and `README.md` with typed injected submission, visible root errors, and a pending submit state.
- [x] T008 [P] [US2] Add `examples/signup/schema.ts`, `form.tsx`, and `README.md` with password confirmation validation and an injected server submission contract.
- [x] T009 [P] [US2] Add `examples/profile-settings/schema.ts`, `form.tsx`, and `README.md` with accessible fields and `useFieldArray` social links.
- [x] T010 [P] [US2] Add the four copyable field templates under `templates/` for input, textarea, select, and checkbox.
- [x] T011 [P] [US2] Add `SKILL.md`, MVP rules under `rules/`, and `anti-patterns/index.md`; keep the entrypoint below 300 lines and direct the agent to adapt rather than migrate the host stack.
- [x] T012 [P] [US2] Add root `README.md` with scope, supported agents, dependencies, install/uninstall commands, and MVP limitations.
- [x] T013 [US2] Run `npm run typecheck:examples` and `node --test tests/resources.test.js`; resolve actual type or resource-link failures.

**Checkpoint**: The entrypoint and linked MVP resources guide the agent safely, and all canonical examples pass the pinned TypeScript fixture.

---

## Phase 4: User Story 1 - Install the skill safely (Priority: P1)

**Goal**: Install the finished package resources into an explicit Claude Code or Codex project skill directory without overwriting unmanaged files.

**Independent Test**: Run the CLI against fresh temporary projects for both agents, repeat an unchanged install, and exercise an unmanaged destination and a locally edited managed file.

### Tests for User Story 1

- [x] T014 [P] [US1] Write installation integration tests in `tests/installer.test.js` for both agent paths, complete manifest contents, and byte-identical repeat installation that preserves modification times; run and confirm expected failures before implementation.
- [x] T015 [P] [US1] Write CLI contract tests in `tests/cli.test.js` for missing/unsupported agents, unknown options, missing target directories, help output, and documented exit codes; run and confirm expected failures before implementation.
- [x] T016 [US1] Extend `tests/installer.test.js` with unmanaged destination, locally changed managed file, malformed manifest, traversal entry, and symlink conflict cases; assert conflicts leave target contents unchanged.

### Implementation for User Story 1

- [x] T017 [US1] Implement source allow-listing, SHA-256 manifest validation, destination path checks, created-directory tracking, symlink/traversal rejection, preflight conflict detection, and idempotent install in `src/installer.js`.
- [x] T018 [US1] Implement explicit `install --agent ... [--target ...]` argument handling and status/output contract in `src/cli.js` and executable `bin/shadcn-forms-skill.js`.
- [x] T019 [US1] Run `node --test tests/installer.test.js tests/cli.test.js`; fix behavior until all US1 tests pass without weakening assertions.

**Checkpoint**: Installation for both agents succeeds, is repeatable, and refuses unmanaged or modified targets without writing over them.

---

## Phase 5: User Story 3 - Uninstall without losing user work (Priority: P2)

**Goal**: Remove only unchanged manifest-owned files, preserve untracked files, and abort safely on any managed-file conflict.

**Independent Test**: Uninstall a clean install and verify only managed files are removed; modify or remove a managed file and verify the entire operation aborts without deleting the remaining files.

### Tests for User Story 3

- [x] T020 [P] [US3] Write `tests/uninstall.test.js` for successful removal, changed/missing/symlinked file conflicts, no partial deletion, untracked-file preservation, and pruning only installer-created empty directories; verify the preservation assertions pass.

### Implementation for User Story 3

- [x] T021 [US3] Implement manifest validation and all-files preflight for uninstall in `src/installer.js`; delete only unchanged managed files and recorded empty directories, preserving untracked content and pre-existing directories.
- [x] T022 [US3] Add `uninstall --agent ... [--target ...]` to `src/cli.js` and ensure exit codes and diagnostics match `contracts/installer-cli.md`.
- [x] T023 [US3] Run `node --test tests/uninstall.test.js`; fix conflicts, no-partial-delete, and preservation behavior without reducing test coverage.

**Checkpoint**: Uninstall is reversible and never deletes changed or untracked user files.

---

## Phase 6: Polish and Cross-Cutting Validation

**Purpose**: Make the package understandable and validate the documented workflow end to end.

- [x] T024 [P] [US2] Ensure each example README documents its UI dependencies and that the consumer-provided submission callback must validate server-side and enforce authorization.
- [x] T025 Run `npm ci`, `npm test`, `npm run typecheck:examples`, and the complete `npm run check` command from the lockfile.
- [x] T026 Execute the `quickstart.md` install/repeat/uninstall flows in isolated temporary targets for both agents and verify no host files or development-only files are copied.
- [x] T027 Review the final artifacts against all FRs, SCs, constitutional principles, and the MVP-only scope; record any remaining limitations in the final report.

## Dependencies and Execution Order

- **Setup**: T001 → T002; T003 depends on T001's package scripts and fixture dependency declarations.
- **Foundational**: T004 depends on package structure and is a prerequisite for story tests.
- **US2**: T005 (tests first) → T006 (fixture) → T007–T009 (examples); T010–T012 can proceed on separate files; then T013 validates the complete resource set.
- **US1**: T014/T015 (tests first) → T016 (conflict tests) → T017 → T018 → T019. This phase follows US2 because installation must package real, complete resources.
- **US3**: T020 (tests first) → T021 → T022 → T023; install behavior from US1 is reused as test setup.
- **Polish**: T024 can proceed alongside documentation work; T025–T027 follow all story checkpoints.

## Parallel Opportunities

- After setup and T004, resource tests T005 can be written before the resource files exist.
- After the component fixture (T006) exists, the three example directories (T007–T009), field templates (T010), and instruction files (T011) are separate paths and can be authored in parallel.
- Installation tests T014/T015 can proceed in parallel; T016 follows because it extends `tests/installer.test.js`.

## Implementation Strategy

Deliver the form resources (US2) first because the installer must package real guidance, then install safely (US1) and add uninstall (US3). Keep each story's tests ahead of its implementation, run targeted validation at each checkpoint, and run the complete documented quickstart only after all stories are complete.