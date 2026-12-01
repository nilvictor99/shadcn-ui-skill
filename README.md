# shadcn/ui Interface Skill

A local Agent Skill for building and reviewing React interfaces that use shadcn/ui. It covers common UI components, accessible interaction patterns, themes and semantic design tokens, plus form creation and review. React Hook Form and Zod are reference examples for forms; the skill adapts to the host project's existing framework, components, and styling rather than migrating it.

## Scope

- Claude Code project skills: `.claude/skills/shadcn-ui/`
- Codex project skills: `.agents/skills/shadcn-ui/`
- Component guidance for actions, inputs, navigation, display, overlays, accessibility, and interaction states.
- Theme guidance for semantic tokens, CSS variables, light/dark modes, and contrast checks.
- Canonical form examples: login, signup, and profile settings.
- Component snippets: button, labeled input, textarea, select, and checkbox.
- Local-only install/uninstall with a manifest. This package is not published to npm and does not install dependencies into the target project.

The project directory, package, and CLI use `shadcn-ui-skill`; the installed skill, manifest, and new installation directories use `shadcn-ui`. The installer can still safely uninstall previous `shadcn-forms` installations; remove an old installation before installing the renamed skill.

## Requirements and checks

- Node.js 20.11 or newer for the installer.
- The example fixture pins React 19.3.1, React Hook Form 7.92.0, Zod 4.6.7, `@hookform/resolvers` 7.0.10, and TypeScript 7.0.2.
- The consuming project supplies its own shadcn UI components and server submission handlers.
- Component snippets use illustrative imports; adapt aliases and APIs to the host project's installed components.

```sh
npm ci
npm test
npm run typecheck:examples
```

## Install into a project

Run from this package directory and select exactly one supported agent. The target must already exist.

```sh
node ./bin/shadcn-ui-skill.js install --agent claude --target /path/to/project
node ./bin/shadcn-ui-skill.js install --agent codex --target /path/to/project
```

The installer is project-local, non-interactive, and refuses unmanaged targets or locally modified managed files. It does not support global installation or a force option.

## Uninstall

```sh
node ./bin/shadcn-ui-skill.js uninstall --agent claude --target /path/to/project
```

Uninstall removes only unchanged files owned by its manifest and only removes directories created by the installer when they remain empty. The implementation specs remain in the source repository and are not copied into host projects.