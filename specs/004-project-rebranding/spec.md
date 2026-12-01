# Feature Specification: Project Rebranding to shadcn/ui Skill

**Feature Branch**: `004-project-rebranding`

**Created**: 2026-11-30

**Status**: Implemented

**Input**: User asks to rename the project so its name represents the broader shadcn/ui skill rather than forms alone.

## User Scenarios & Testing

### User Story 1 - Use the broader project identity (Priority: P1)

A developer sees a project, package, command, or installed skill name that describes general shadcn/ui interface guidance, with forms remaining one supported area.

**Why this priority**: The old forms-only name no longer matches the project's expanded scope.

**Independent Test**: Check package metadata, CLI help, skill frontmatter, README instructions, and new install paths for the consistent `shadcn-ui` identity.

**Acceptance Scenarios**:

1. **Given** a fresh install, **When** the user installs for Claude Code or Codex, **Then** the skill is written to the `shadcn-ui` directory with a `shadcn-ui` ownership manifest.
2. **Given** the CLI help or README instructions, **When** a user follows them, **Then** the documented executable is `shadcn-ui-skill`.
3. **Given** the project scope, **When** the identity is updated, **Then** existing form guidance remains available as a specialization.

### User Story 2 - Safely migrate prior installations (Priority: P1)

A developer with an earlier `shadcn-forms` installation can remove it with the renamed installer without losing local edits or unrelated project files.

**Why this priority**: Renaming install paths must not strand managed files or weaken the installer's preservation guarantees.

**Independent Test**: Verify new installation refuses to overlap a legacy destination, and uninstall removes an unchanged legacy installation using its original ownership manifest.

**Acceptance Scenarios**:

1. **Given** an existing legacy destination, **When** a new installation is attempted, **Then** the installer asks the user to uninstall the old copy and leaves both old and new paths untouched.
2. **Given** a valid legacy ownership manifest, **When** uninstall is run, **Then** only unchanged managed files and installer-created empty directories are removed.
3. **Given** a locally modified legacy managed file, **When** uninstall is run, **Then** it is preserved and uninstall aborts without partial deletion.

## Edge Cases

- The old destination exists but has no valid ownership manifest.
- Both old and new installations exist in the same project.
- A legacy manifest contains modified, missing, or unsafe managed paths.
- A project already has unrelated files under its agent skill directories.

## Requirements

### Functional Requirements

- **FR-001**: The project directory, package name, CLI executable, skill metadata, installation directories, and ownership manifest for new installs MUST use the broader `shadcn-ui` identity.
- **FR-002**: The skill MUST continue to describe and provide form-specific guidance without using forms as the overall project identity.
- **FR-003**: The new installer MUST refuse to silently create a second installation when a legacy `shadcn-forms` destination exists.
- **FR-004**: The renamed CLI MUST be able to uninstall unchanged legacy installations through their original manifests and paths.
- **FR-005**: Legacy and current uninstall paths MUST preserve modified files and unrelated content using the existing ownership/hash checks.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Package metadata, executable name, skill metadata, README commands, and both new installation paths agree on the new identity.
- **SC-002**: Tests cover both agent install destinations, legacy install conflict handling, and safe legacy uninstall.
- **SC-003**: `npm run check` passes without changing the existing example dependency set.

## Assumptions

- `shadcn-ui-skill` is the project/package/CLI slug, while the skill's installed name is `shadcn-ui`.
- Prior installations should be explicitly uninstalled before installing the renamed skill; automatic migration would risk overwriting customized files.
- Historical Spec Kit records may retain the prior identifiers where they describe the earlier implementation; active product instructions use the new identity.