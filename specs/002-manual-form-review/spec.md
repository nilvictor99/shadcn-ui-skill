# Feature Specification: Manual Form Review Guidance

**Feature Branch**: `002-manual-form-review`

**Created**: 2026-11-30

**Status**: Implemented

**Input**: User asks to improve the forms skill further after the MVP implementation.

## User Scenarios & Testing

### User Story 1 - Review a form consistently (Priority: P1)

A developer asks an agent to review an existing form and receives evidence-based findings covering trust boundaries, validation, accessibility, and user-visible states without an unrequested rewrite.

**Why this priority**: Reviewing existing forms is a common task, but the MVP previously guided form creation more clearly than review.

**Independent Test**: Read the skill entrypoint and review guide, confirm the review route is discoverable, the guide gives explicit review dimensions and finding format, and the installer includes the new guide.

**Acceptance Scenarios**:

1. **Given** a request to review a form, **When** an agent follows the skill, **Then** it inspects the full submission path and reports only findings supported by code evidence.
2. **Given** a behavior or trust boundary cannot be verified from available code, **When** the agent writes its report, **Then** it states the limitation instead of claiming the behavior is safe or broken.
3. **Given** the user requested review only, **When** the agent reports issues, **Then** it does not modify files or broaden the review into an unsolicited rewrite.

## Edge Cases

- The review cannot access the server action, route handler, or service that receives form data.
- The project uses a form library or UI primitives different from the reference examples.
- A finding depends on runtime behavior that static inspection cannot establish.
- The form has no backend boundary because it is intentionally local-only.

## Requirements

### Functional Requirements

- **FR-001**: The skill entrypoint MUST route form-review requests to a dedicated review guide.
- **FR-002**: The guide MUST instruct reviewers to follow untrusted data from controls through the trusted server boundary and check validation, authorization, error handling, and sensitive-data exposure where applicable.
- **FR-003**: The guide MUST cover labels and semantics, keyboard/assistive-technology feedback, validation messages, and pending/error/success states using the host project's actual component APIs.
- **FR-004**: Findings MUST include severity, file and line evidence, impact, and a focused recommendation; unverified assumptions MUST be identified as limitations rather than findings.
- **FR-005**: The guide MUST distinguish a review/report from implementation and MUST not change files unless the user asks for fixes.
- **FR-006**: The guide MUST be packaged by the existing local installer and MUST NOT claim to be an automated or syntax-aware validator.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Every local link in `SKILL.md`, including the review guide, resolves to a repository resource.
- **SC-002**: Both supported installer destinations include the review guide in their ownership manifests.
- **SC-003**: Automated resource checks verify that the guide covers trust boundaries, accessibility, interaction states, evidence-based findings, and review-only scope.

## Assumptions

- The coding agent performs the review by reading the host project; no code scanner is introduced.
- Severity labels are qualitative guidance, not a guarantee of complete or exhaustive detection.
- Existing stack and framework adaptation rules continue to apply to reviews.