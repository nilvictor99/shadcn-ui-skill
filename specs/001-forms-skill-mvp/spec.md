# Feature Specification: Forms Skill MVP

**Feature Branch**: `001-forms-skill-mvp`

**Created**: 2026-11-30

**Status**: Implemented

**Input**: User requests implementation of the reviewed `shad` plan in an orderly way using the installed Spec Kit.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Install the skill safely (Priority: P1)

A developer installs the skill into a supported local coding-agent directory and can open its entrypoint and referenced resources without replacing unrelated project files.

**Why this priority**: Installation is the first usable path for the skill and must establish safe ownership before distributing files into a host project.

**Independent Test**: Install into a temporary project for each supported agent and verify the skill and its referenced resources are present; repeat installation and verify file contents and timestamps are unchanged.

**Acceptance Scenarios**:

1. **Given** a project directory and an explicit supported agent, **When** installation succeeds, **Then** `SKILL.md` and every linked MVP resource exist at that agent's local skill path.
2. **Given** an existing unmanaged target or a locally modified managed file, **When** installation is attempted, **Then** it reports a conflict and leaves existing files unchanged.
3. **Given** an unchanged installation, **When** installation is repeated, **Then** it succeeds idempotently without rewriting files.

---

### User Story 2 - Build a reliable form from guidance (Priority: P1)

A React developer using shadcn/ui asks the agent to create or review a form and receives instructions that adapt to the existing stack, plus canonical login, signup, and profile-settings examples.

**Why this priority**: Accurate and reusable guidance is the core value of the product; installation alone is not useful without trustworthy form patterns.

**Independent Test**: Inspect the entrypoint and examples for discoverable guidance, accessible field structure, explicit client/server validation boundaries, error and pending states, and no false no-JavaScript claim.

**Acceptance Scenarios**:

1. **Given** a shadcn/ui React project already using a different form library, **When** the agent applies the skill, **Then** it preserves that library and does not silently migrate the project.
2. **Given** a form submitted to a server boundary, **When** the agent follows the guidance, **Then** it validates untrusted values on the server and treats client validation as usability only.
3. **Given** an example that uses React Hook Form, **When** its submission is described, **Then** the instructions state that the client flow requires JavaScript.

---

### User Story 3 - Uninstall without losing user work (Priority: P2)

A developer removes the installed skill and expects unchanged managed files to be removed while local edits and unrelated files are protected from accidental deletion.

**Why this priority**: Reversibility is necessary for a trustworthy installer and is explicitly required by the source plan.

**Independent Test**: Uninstall an unchanged installation and verify its managed files are removed; modify one installed file and verify uninstall reports a conflict without deleting any managed files.

**Acceptance Scenarios**:

1. **Given** every installed file still matches the recorded manifest, **When** uninstall runs, **Then** only the skill's managed files and empty directories are removed.
2. **Given** a user has edited any managed file, **When** uninstall runs, **Then** the operation reports the changed path and preserves all installed files.

---

### Edge Cases

- The destination skill folder exists without a valid ownership manifest.
- A manifest is malformed, references paths outside the skill directory, or records a missing file.
- A managed file was edited, deleted, or replaced by a symlink after installation, or a created directory was replaced by a symlink.
- The package source contains a symlink, unsupported file, or path that escapes the package root.
- The selected target directory does not exist or is not writable.
- Uninstall encounters an unrelated file in the installed skill directory and must leave it untouched.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The entrypoint MUST identify the supported project scope, the reference stack, and the requirement to preserve a host project's existing framework, versions, form library, and conventions.
- **FR-002**: The entrypoint MUST provide a short routing guide to the stack, field, validation, submission, accessibility, and anti-pattern resources without requiring the agent to read every example.
- **FR-003**: The MVP MUST include canonical login, signup, and profile-settings examples, plus input, textarea, select, and checkbox field templates.
- **FR-004**: Form guidance MUST require server-side validation of untrusted data at each trusted submission boundary and MUST describe client validation as usability only.
- **FR-005**: React Hook Form submission guidance MUST state that JavaScript is required and MUST NOT label the client `onSubmit` flow as progressive enhancement.
- **FR-006**: Examples MUST provide associated labels, visible field/root errors, pending state, and protection against duplicate submission while pending.
- **FR-007**: The installer MUST support only the documented local Claude Code and Codex skill paths in this MVP and MUST require an explicit supported agent.
- **FR-008**: Installation MUST default its target project to the current working directory, accept an explicit existing target directory, and MUST never install globally.
- **FR-009**: Installation MUST write an ownership manifest containing normalized relative paths and content digests; it MUST reject unmanaged destinations and conflicting edits without overwriting them.
- **FR-010**: Repeated installation of unchanged content MUST be idempotent; an updated package may replace a managed file only when its current digest matches the previous manifest.
- **FR-011**: Uninstall MUST preflight every managed file and MUST abort without deleting files if any managed file differs from its recorded digest.
- **FR-012**: The manifest MUST record directories created by the installer. Uninstall MUST delete only unchanged manifest-owned files and recorded directories that are still empty; untracked files and pre-existing directories MUST be preserved.
- **FR-013**: Installer path handling MUST reject symlinks in managed paths, malformed manifests, traversal paths, and package source entries outside the package root.
- **FR-014**: The package MUST expose non-interactive `install` and `uninstall` commands with clear success, usage, and conflict exit statuses.
- **FR-015**: Automated tests MUST cover both supported agent destinations, repeat installation, unmanaged destination conflicts, local edits, successful uninstall, and preservation of unrelated files.
- **FR-016**: MVP documentation MUST identify all external example dependencies and MUST not claim npm publication, broad agent compatibility, framework-specific backend behavior, or unimplemented later-phase features.

### Key Entities *(include if feature involves data)*

- **Skill Package**: Versioned instructions and resources distributed from this repository; includes only the MVP entrypoint, rules, templates, examples, and anti-pattern index.
- **Host Project**: Existing user directory selected as the local installation target; its unrelated files and conventions are outside installer ownership.
- **Installation Manifest**: Versioned record of installed relative file paths and their content digests, used to identify owned files and detect local modifications.
- **Managed File**: A regular file listed in the manifest and contained beneath the selected agent's skill directory.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A clean local installation places every documented MVP resource under the selected Claude Code or Codex skill path, and every entrypoint link resolves to a packaged file.
- **SC-002**: Repeating installation without source or target changes leaves all managed file contents and modification times unchanged.
- **SC-003**: All automated installer tests pass, including the conflict cases that prove user files are not overwritten or deleted.
- **SC-004**: The TypeScript example fixture type-checks all three canonical examples against the declared React, React Hook Form, and Zod versions.
- **SC-005**: Every included example has a separate schema and documents server-boundary validation and its external UI dependencies.

## Assumptions

- Users have Node.js 20 or newer to execute the local installer and its automated tests.
- The reference examples target React 19, React Hook Form 7, and Zod 4; example UI components are supplied by the consuming shadcn/ui project.
- Claude Code and Codex use their documented project-local skill directories; only these two destinations are supported by this MVP.
- Examples demonstrate UI and validation contracts, not production authentication, persistence, authorization, or backend services.
- The remaining examples, extra templates, validator, additional agent integrations, npm publishing, and marketplace distribution remain later roadmap phases.
