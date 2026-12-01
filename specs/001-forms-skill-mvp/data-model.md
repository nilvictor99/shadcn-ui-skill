# Data Model: Forms Skill MVP

## Entities

### Skill Package

- **Purpose**: The versioned source bundle consumed by the installer.
- **Attributes**: package name, semantic version, allow-listed resource paths, resource contents.
- **Invariants**: Every source path is relative, normalized, a regular file, and contained within the package root. The manifest itself is generated per installation and is not copied from the package.

### Host Project

- **Purpose**: The existing directory in which a project-local skill is installed.
- **Attributes**: canonical existing directory path, selected agent.
- **Invariants**: Installer writes only beneath the selected agent's project-local skills path; it does not install globally or edit host project instructions.

### Skill Destination

- **Purpose**: The single managed directory for this skill in one host project.
- **Attributes**: relative path, agent identifier, filesystem state.
- **Agent paths**:
  - `claude` → `.claude/skills/shadcn-forms/`
  - `codex` → `.agents/skills/shadcn-forms/`
- **Invariants**: Existing path components MUST be real directories, not symlinks. An existing destination without a valid ownership manifest is unmanaged and MUST NOT be adopted or overwritten.

### Installation Manifest

- **Purpose**: Establishes ownership and supports conflict-safe update/uninstall.
- **Attributes**: `formatVersion` (integer), `packageVersion` (semver string), `agent` (`claude` or `codex`), `managedFiles` (array of `{ path, sha256 }`), and `createdDirectories` (array of project-relative paths).
- **Storage path**: `.shadcn-forms-manifest.json` inside the skill destination.
- **Invariants**: Each file `path` is unique, normalized, relative, traversal-free, and below the skill directory; each digest is 64 lowercase hexadecimal characters; paths may not name the manifest itself. Each created-directory path is unique, normalized, traversal-free, and either an ancestor of the selected skill destination or a descendant of it. Pre-existing directories are not recorded.

### Managed File

- **Purpose**: A regular file the manifest explicitly records as installed by this package.
- **Attributes**: normalized package-relative path and SHA-256 digest of the installed bytes.
- **Lifecycle**: absent → installed → updated (only when the prior digest still matches) → removed (only when the current digest matches). Missing, changed, replaced, or symlinked files transition the operation to conflict; no destructive changes follow a conflict.

## State Transitions

| Current state | Operation | Condition | Result |
|---|---|---|---|
| Destination absent | Install | Valid source and safe parent path | Create managed files and manifest |
| Installed and unchanged | Install | Valid manifest; existing digests match | Skip unchanged writes or update package-owned content |
| Destination exists, unmanaged | Install | Manifest absent or invalid | Conflict; preserve destination |
| Installed with local modifications | Install | Any managed digest differs | Conflict; preserve all files |
| Installed and unchanged | Uninstall | Every managed file exists and matches | Remove managed files and recorded directories that remain empty |
| Installed with local modifications | Uninstall | Any file is missing, changed, or symlinked | Conflict; remove nothing |
| Installed with extra untracked file | Uninstall | Managed files unchanged | Remove managed files; preserve untracked file and non-empty directories |