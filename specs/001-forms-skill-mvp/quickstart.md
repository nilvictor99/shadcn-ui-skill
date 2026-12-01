# Quickstart: Forms Skill MVP

## Requirements

- Node.js 20.11 or newer.
- A project directory for the local skill install.
- A supported agent selection: `claude` or `codex`.

## Develop and verify this package

```sh
npm ci
npm test
npm run typecheck:examples
```

`npm test` exercises installer conflicts, idempotency, and uninstall safety. `npm run typecheck:examples` checks the canonical examples against the pinned React/RHF/Zod dependencies and the typed shadcn fixture.

## Install into a host project

Run from this package directory and pass the project target explicitly when it is not the current directory:

```sh
node ./bin/shadcn-forms-skill.js install --agent claude --target /path/to/project
node ./bin/shadcn-forms-skill.js install --agent codex --target /path/to/project
```

The skill is installed under `.claude/skills/shadcn-forms/` or `.agents/skills/shadcn-forms/`. Review the installed `SKILL.md`; no dependencies are installed into the host project.

## Uninstall

```sh
node ./bin/shadcn-forms-skill.js uninstall --agent claude --target /path/to/project
```

Uninstall removes only unchanged files listed in the ownership manifest. If any managed file changed, it reports a conflict and leaves the installation untouched. Untracked files are preserved.