<!--
Sync Impact Report
Version change: 1.0.0 → 1.1.0
Modified principles: I. Respect the Host Project; III. Accessible UI by Construction
Added sections: none
Removed sections: none
Follow-up TODOs: none
-->

# shadcn/ui Skill Constitution

## Core Principles

### I. Respect the Host Project

The skill targets React projects using shadcn/ui and covers interface components, themes, design
tokens, and forms. Generated work MUST preserve the host project's existing framework, versions,
aliases, styling setup, installed component APIs, and conventions. React Hook Form and Zod are the
documented canonical form path, not a reason to migrate an existing project. The skill MUST NOT
silently migrate a project or claim support for stacks outside the documented scope.

### II. Server Boundaries Are Authoritative

Client validation exists for usability only. Every server action, route handler, or other trusted
boundary MUST validate untrusted input again and apply authorization where relevant. Examples MUST
not log secrets or imply that client validation provides security. React Hook Form examples require
JavaScript; the product MUST NOT describe that flow as progressive enhancement or no-JavaScript
submission.

### III. Accessible UI by Construction

Guidance and examples MUST use semantic elements, accessible names, keyboard-operable controls,
visible focus, and appropriate interaction feedback. Form examples MUST also use associated labels,
visible validation feedback, and usable pending/error/success states. shadcn/ui primitives MUST be
composed according to the host project's real APIs, and exceptions needed by a host project MUST be
explicit rather than hidden by rigid rules.

### IV. Safe, Reversible Installation

Install and uninstall operations MUST be scoped to explicit supported locations, idempotent, and
non-destructive. The installer MUST track owned files, refuse to overwrite unrelated files, and
preserve user edits during uninstall. Ambiguous targets or modified managed files MUST produce a
clear conflict instead of destructive cleanup.

### V. Verifiable, Incremental Delivery

Every delivered example and automation MUST have a stated validation method. Behavioral changes
MUST have focused tests, including negative cases for destructive or conflict behavior. The product
MUST be delivered in roadmap phases; later-phase examples, integrations, and publishing claims MUST
not be represented as part of the MVP until implemented and verified.

## Product Constraints

Version 1 targets React with shadcn/ui and covers component implementation, interface review, design
tokens, themes, and forms. React Hook Form plus Zod is the reference form integration; framework-
specific server submission patterns are optional adapters, not universal requirements. The skill
MUST adapt to existing project practices; if the request requires an unsupported stack, it must
state the limitation and avoid silently imposing the reference stack.

The MVP is local and source-based: it includes the skill instructions, canonical form examples,
component snippets, and a safe local installer. It does not publish to npm, install UI dependencies,
regenerate components, rewrite authentication systems, or promise compatibility with untested
coding agents.

## Delivery and Quality Gates

Changes MUST be organized by Spec Kit feature artifacts and implemented in dependency order.
Documentation MUST distinguish enforced behavior from recommendations. Tests MUST exercise safe
installation, repeat installation, conflicts, and preservation of local changes. Example code MUST
have reproducible static checks or clearly documented external dependencies. No release or
compatibility claim may exceed the evidence produced by the project checks.

## Governance

This constitution takes precedence over implementation notes and generated examples. Amendments
MUST update the semantic version, amendment date, and impact report; removing or redefining a core
principle requires a MAJOR version, adding or materially expanding a principle requires MINOR, and
wording-only clarifications require PATCH. Implementation plans and reviews MUST check compliance
with these principles, and any justified exception MUST be recorded in the feature plan.

**Version**: 1.1.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
