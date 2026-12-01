# R-10 — Manual UI component and theme review

Use this guide when asked to review, audit, or inspect shadcn/ui components, interface behavior, or themes. Review the host project's actual component source, versions, tokens, styling setup, and conventions; do not assume the reference snippets match the implementation.

## Review workflow

1. **Establish scope.** Identify the requested screens/components, relevant variants, supported viewport sizes, theme modes, and tests. Follow local code paths rather than reviewing only a screenshot or usage site.
2. **Check semantics and accessibility.** Inspect element semantics, accessible names, labels, keyboard operation, focus order and visibility, assistive-technology feedback, and reduced-motion behavior where relevant. Check dialogs and composite widgets for focus entry, dismissal, and restoration using their actual APIs.
3. **Check component behavior.** Follow default, hover, focus, active, selected, disabled, loading, empty, error, and success states as applicable. Look for confusing action semantics, dead controls, missing feedback, and inaccessible icon-only actions.
4. **Check responsive presentation.** Inspect narrow and wide layouts, overflow, target sizing, content order, and whether dialogs/menus remain usable at supported viewport sizes. Do not claim runtime behavior from source alone.
5. **Check theme consistency.** Trace colors to the project's real semantic tokens. Inspect every supported light/dark mode and relevant interaction states; identify hard-coded values that break the existing theme, and assess contrast/focus visibility when evidence is available.
6. **Check forms when in scope.** Follow the full submission path and use the [form review](06-review.md) guide for server validation, authorization, error handling, sensitive data, and form-specific states.
7. **Report, do not rewrite.** For a review-only request, make no file changes. Offer to implement fixes separately unless the user already asked for them.

## Finding format

Order findings by urgency. Use `High`, `Medium`, or `Low` as relative severity levels within the reviewed scope, not as a claim of exhaustive audit. Every finding needs concrete file/line evidence:

```text
[Severity] Short, specific title
Location: path/to/file.tsx:line
Evidence: The relevant code or behavior observed.
Impact: Who or what is affected, and how.
Recommendation: The smallest practical correction.
```

Do not state runtime, contrast, or assistive-technology behavior as confirmed unless it was actually verified. If a relevant component implementation, browser behavior, theme mode, or test cannot be inspected, state that as a limitation. If no actionable findings are supported, summarize what was reviewed and list remaining limitations rather than inventing issues.

This is agent-led manual guidance, not an automated scanner or a guarantee that every defect will be found. Keep the report proportional to the requested scope and distinguish confirmed findings from unanswered questions.