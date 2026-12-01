# R-05 — Submission and result states

The React Hook Form reference flow uses the form's submit event, not a button click:

```tsx
<form onSubmit={form.handleSubmit(onSubmit)}>
  {/* fields */}
  <Button type="submit" disabled={form.formState.isSubmitting}>
    {form.formState.isSubmitting ? "Submitting…" : "Save"}
  </Button>
</form>
```

- Show pending state and disable the submit control while the request is pending.
- Surface a safe server failure in the form (for example `setError("root", { message })`) and render it accessibly.
- Give the user a success state or let the host application's existing navigation/toast pattern handle success.
- Handle rejected requests without logging their payloads or swallowing the failure.
- This client-managed flow requires JavaScript; it is not progressive enhancement. If no-JavaScript submission is required, use a separately designed native/server form flow that fits the host framework.