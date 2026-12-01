has# R-06 — Manual form review

Use this guide when asked to review, audit, or inspect an existing form. Review the host project's actual framework, form library, UI primitives, and submission path; do not assume the reference React Hook Form examples apply.

## Review workflow

1. **Establish scope.** Find the form, its schema, related tests, and the code that receives its values. Follow existing project conventions. Do not infer server behavior from a client callback name.
2. **Trace the trust boundary.** Follow submitted values to the server action, route handler, or service. Where applicable, check that the receiving boundary parses untrusted input again, enforces authorization, handles failures safely, and does not expose or log passwords, tokens, or unnecessary form data. Client validation is not a security control.
3. **Check validation behavior.** Confirm required/optional fields and constraints match the product behavior; inspect how field-level and request-level errors are mapped and whether invalid or stale values can still be submitted. Compare client and server rules where both exist, but do not assume they must use the same schema package.
4. **Check accessibility.** Inspect the rendered control APIs for associated labels, meaningful input semantics, keyboard operation, visible and announced errors, usable focus behavior, and status announcements. Do not assume a shadcn primitive provides behavior without checking the host project's implementation.
5. **Check interaction states.** Follow idle, pending, success, failure, retry, and reset paths. Look for duplicate submissions, controls that remain unusable after failure, lost or stale values, and feedback that is missing or misleading.
6. **Check verification evidence.** Read relevant tests and run existing focused checks only when appropriate and safe. Clearly separate behavior confirmed by code/tests from behavior that needs a runtime, backend, or configuration you cannot inspect.
7. **Report, do not rewrite.** For a review-only request, make no file changes. Offer to implement fixes separately unless the user already asked for them.

## Finding format

Order findings by urgency. Use `High`, `Medium`, or `Low` as relative severity levels within the reviewed scope, not as a claim of exhaustive security triage. Include concrete evidence for every finding:

```text
[Severity] Short, specific title
Location: path/to/file.tsx:line
Evidence: The relevant code or behavior observed.
Impact: Who or what is affected, and how.
Recommendation: The smallest practical correction.
```

Do not report a suspected issue as confirmed when its premise is unverified. If a relevant handler, runtime behavior, dependency implementation, or test cannot be inspected, state that as a limitation. If no actionable findings are supported, summarize the paths and checks reviewed and list any remaining limitations; do not invent findings to fill a report.

This is agent-led manual guidance, not an automated scanner or a guarantee that every defect will be found. A report should be proportional to the requested scope and should distinguish confirmed findings from unanswered questions.
