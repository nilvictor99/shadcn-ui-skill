# Installer CLI Contract

## Commands

The CLI is non-interactive and project-local. It requires Node.js 20.11 or newer.

```text
node ./bin/shadcn-forms-skill.js install --agent <claude|codex> [--target <existing-directory>]
node ./bin/shadcn-forms-skill.js uninstall --agent <claude|codex> [--target <existing-directory>]
node ./bin/shadcn-forms-skill.js --help
```

- `--agent` is required. `claude` maps to `.claude/skills/shadcn-forms/`; `codex` maps to `.agents/skills/shadcn-forms/`.
- `--target` defaults to the current working directory and must resolve to an existing directory.
- Unknown commands, unsupported agents, duplicate/unknown options, missing option values, and unsupported global paths are usage errors.
- No command prompts, installs dependencies, edits `AGENTS.md`, or accepts a force/overwrite option.

## Ownership Manifest

Path: `<target>/<agent-skill-path>/.shadcn-forms-manifest.json`

```json
{
  "formatVersion": 1,
  "packageVersion": "0.1.0",
  "agent": "claude",
  "createdDirectories": [
    ".claude",
    ".claude/skills",
    ".claude/skills/shadcn-forms"
  ],
  "managedFiles": [
    {
      "path": "SKILL.md",
      "sha256": "64-lowercase-hex-characters"
    }
  ]
}
```

`managedFiles` contains one entry for each installed regular file except the manifest. Paths use forward slashes and are relative to the skill destination. The digest is SHA-256 of exact file bytes. `createdDirectories` contains only directories that did not exist before installation; paths use forward slashes relative to `--target`.

## Exit Status and Output

- `0`: operation completed. Output names the selected agent, destination, and action.
- `1`: conflict or filesystem failure. Output identifies the path and reason on stderr; no overwrite/uninstall is attempted after a failed preflight.
- `2`: invalid command-line usage. Output concise usage on stderr.

Output is for humans; machine-readable output is not part of this MVP contract.

## Conflict Rules

- An existing destination without a valid manifest is never overwritten.
- A manifest with invalid schema, an unexpected agent, unsafe path, duplicate path, or unsupported format version is a conflict.
- Installation may replace an existing managed file only after confirming its current digest matches the previous manifest. Removing resources from a later package version is not supported by this MVP and must be handled as a conflict.
- Any managed-file conflict aborts before installation writes or uninstall deletions begin.
- Symlinks in the destination chain, managed paths, or package resource paths are rejected.
- Untracked files are never deleted. Only manifest-recorded directories are considered for removal, and only when empty; pre-existing directories are never removed.