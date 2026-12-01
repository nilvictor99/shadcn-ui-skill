# Research: Project Rebranding

## Decisions

### Use a general shadcn/ui identity

- Use `shadcn-ui-skill` for the project directory, package, and executable.
- Use `shadcn-ui` for the installed skill name, manifest, and agent skill directories.
- Keep references to forms where they describe form-specific examples or capabilities, not as the product's overall identity.

### Do not automatically migrate existing installations

- Existing copies can contain user edits, so automatically moving or rewriting their content would violate the installer's preservation boundary.
- New installs detect an existing legacy destination and ask the user to uninstall it first.
- The renamed uninstall command recognizes the old path and manifest, validates ownership and hashes, and removes only unchanged files.

### Preserve historical implementation records

- Earlier Spec Kit feature records retain the identifiers and constraints that were true when those features were implemented.
- The current README, package metadata, CLI help, skill frontmatter, and installer use the new name.

## Alternatives Rejected

- **Keep the old package/install names for compatibility**: The user explicitly requested a project name that reflects the broader interface skill.
- **Automatically copy old installations into the new path**: Could overwrite or mishandle customized content and weakens safe ownership guarantees.
- **Remove all legacy identifiers from the repository**: Legacy identifiers remain necessary to identify prior installs, and historical specs document prior decisions.