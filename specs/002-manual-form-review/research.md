# Research: Manual Form Review Guidance

## Decisions

### Manual review instead of heuristic scanning

- The earlier MVP review explicitly deferred a text-search validator because it cannot reliably interpret JSX nesting and can produce false positives and negatives.
- This feature adds reviewer instructions, not a command, AST parser, or guarantee that all defects will be found.
- Tests check that the guidance is discoverable and that its key review dimensions remain present; they do not claim to verify an agent's completeness on arbitrary host code.

### Review output

- Findings should be prioritized, cite concrete file/line evidence, explain user or security impact, and recommend a focused correction.
- Unavailable source, runtime-only behavior, and uncertain assumptions are reported as limitations, not stated as verified findings.
- A review request produces a report only. File changes require an explicit request to implement fixes.

### Scope of review

- Trace submitted values to their trusted boundary and check server-side validation, authorization, safe errors, and sensitive data handling where relevant.
- Inspect field semantics/accessibility and pending, error, success, duplicate-submit, and recovery states against the host project's real components.
- Preserve existing host-stack adaptation guidance; the React Hook Form examples are not assumed universal.

## Alternatives Rejected

- **Text grep audit script**: Cannot reliably model JSX or control flow and risks overstating coverage.
- **New agent command integration**: Not needed for a portable skill resource and outside the current two-agent installer scope.
- **Automatic code fixes during review**: Violates the user's review-only intent and can change behavior without consent.