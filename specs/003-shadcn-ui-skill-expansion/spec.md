# Feature Specification: General shadcn/ui Skill Expansion

**Feature Branch**: `003-shadcn-ui-skill-expansion`

**Created**: 2026-11-30

**Status**: Implemented

**Input**: User asks to broaden the existing skill beyond forms to cover shadcn/ui components, including buttons and inputs, and themes.

## User Scenarios & Testing

### User Story 1 - Build and adapt UI components (Priority: P1)

A developer asks an agent to create, change, or review shadcn/ui components such as buttons, inputs, dialogs, cards, and navigation, and receives implementation guidance that matches the host project's installed APIs and conventions.

**Why this priority**: This is the core expansion from a form-only skill into a reusable shadcn/ui skill.

**Independent Test**: Inspect the entrypoint and component guide, verify component requests route to it, common component families and interaction/accessibility rules are covered, and the installer packages the guide and basic button/input templates.

**Acceptance Scenarios**:

1. **Given** a request to create or adapt a component, **When** the agent follows the skill, **Then** it first inspects the host project's installed component source, versions, aliases, and existing patterns.
2. **Given** a request involving interactive controls, **When** the agent implements them, **Then** it uses the appropriate semantic component and accounts for keyboard operation, accessible names, and relevant states.
3. **Given** the component or dependency is not already available, **When** the agent prepares a change, **Then** it does not install dependencies or alter project configuration without the user's approval.

### User Story 2 - Adapt themes and design tokens (Priority: P1)

A developer asks an agent to add or adjust light/dark themes, colors, or component styling and receives guidance that uses the project's current semantic token and CSS/Tailwind setup rather than introducing a conflicting theme system.

**Why this priority**: Consistent theming is foundational to applying components coherently across an application.

**Independent Test**: Read the theme guide and verify it covers host-project discovery, semantic CSS-variable tokens, light/dark behavior, Tailwind version differences, and contrast checks.

**Acceptance Scenarios**:

1. **Given** a theme request, **When** the agent inspects the project, **Then** it locates the actual token definitions, theme switching mechanism, and styling configuration before proposing edits.
2. **Given** a color or theme change, **When** the agent makes the change, **Then** it preserves semantic token relationships and checks both relevant color modes and contrast/focus visibility.
3. **Given** the project uses a different Tailwind or shadcn/ui generation, **When** the agent follows the guide, **Then** it adapts to the installed configuration instead of assuming a fixed file layout or syntax.

### User Story 3 - Continue to build and review forms (Priority: P1)

A developer asks for a form-specific implementation or audit and retains access to the existing form examples, validation/submission guidance, and evidence-based form review.

**Why this priority**: The expansion must preserve the existing capability rather than replace it.

**Independent Test**: Verify the original form resources remain linked, packaged, and covered by the existing tests after the new UI routes are added.

**Acceptance Scenarios**:

1. **Given** a form request, **When** the skill routes the work, **Then** its existing form-specific validation, server-boundary, and accessibility rules remain applicable.
2. **Given** a form review request, **When** the user asks only for review, **Then** the dedicated form review remains available and does not edit project files.

## Edge Cases

- The host project has customized or locally generated shadcn/ui components rather than the upstream defaults.
- The host project's component registry, aliases, Tailwind version, or theme files differ from common examples.
- A component API is absent from the host project or an installed dependency is not approved for addition.
- A request mixes forms, general components, and theme changes.
- A review cannot establish runtime accessibility, contrast, or behavior from the available source.

## Requirements

### Functional Requirements

- **FR-001**: The skill entrypoint MUST describe and route general shadcn/ui component and theme work, while retaining form-specific routing.
- **FR-002**: The skill MUST require inspection of the host project's actual framework, component implementations, versions, aliases, styling system, and existing conventions before implementation.
- **FR-003**: Component guidance MUST cover common action, input, display, navigation, and overlay components, including button and input semantics, composition, accessible names, keyboard use, and interaction states.
- **FR-004**: The skill MUST NOT install dependencies, regenerate components, or rewrite configuration without explicit user approval.
- **FR-005**: Theme guidance MUST cover semantic design tokens, CSS variables, light/dark modes, Tailwind/shadcn version adaptation, and contrast/focus checks without assuming a fixed host-project layout.
- **FR-006**: The existing form creation examples, form-specific rules, and manual form review MUST remain discoverable and installable.
- **FR-007**: A general UI review guide MUST produce evidence-backed findings and respect review-only scope.
- **FR-008**: New guides and component snippets MUST be included in the existing package and both installer ownership manifests.
- **FR-009**: The existing package name, CLI command, manifest identity, and installation directories MUST remain stable in this feature to avoid stranding existing local installations.

## Success Criteria

### Measurable Outcomes

- **SC-001**: All local links in `SKILL.md` resolve to packaged repository resources.
- **SC-002**: Claude Code and Codex installation tests confirm all new guides and templates are tracked in their ownership manifests.
- **SC-003**: Automated resource tests verify that component, theme, and general-review guidance contains its key scope and safety boundaries.
- **SC-004**: Existing test and example typecheck suites continue to pass without changes to the host-project fixture's dependency set.

## Assumptions

- "More global" means broad coverage of shadcn/ui interface work, not framework-agnostic guidance outside React/shadcn/ui.
- Forms remain a supported specialization and all existing installation paths and CLI identifiers are preserved.
- The skill guides agents to adapt to the host's current shadcn/ui version and does not promise every upstream component is installed.
- The product remains documentation-and-template based; no automatic component generator, dependency installer, or code scanner is added.