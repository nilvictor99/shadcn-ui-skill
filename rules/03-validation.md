# R-03 — Validate at both trust boundaries

- Put non-trivial Zod schemas beside the form in `schema.ts`; derive the value type from the schema.
- In the reference RHF setup, connect the schema with `zodResolver` and provide concrete `defaultValues` for controlled fields.
- Client validation is for quick feedback, not security. Parse untrusted values again inside the server action, route handler, or service that receives them.
- Apply authorization at the server boundary. A valid schema does not authorize an operation.
- Return safe, user-facing errors. Do not expose stack traces, database details, secrets, or submitted passwords.
- Reuse a schema on the server only when its input and runtime dependencies are valid in that environment; never trust a client-supplied “already validated” result.