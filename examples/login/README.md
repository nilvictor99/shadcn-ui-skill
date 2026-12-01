# Login form

Use this example when a project needs an email/password form and already uses the React Hook Form + Zod reference stack. It expects local shadcn `Form`, `Input`, and `Button` components.

`submitCredentials` is an injected integration point, not an authentication implementation. Its trusted server boundary must validate the received values again, authorize the requested operation, and avoid logging credentials. RHF submission runs in the browser and requires JavaScript.