# Form anti-patterns

| Avoid | Prefer |
|---|---|
| Replacing a host project's existing form library without permission | Preserve its stack and patterns |
| Using `useState` to duplicate RHF field values | Keep field values in the form controller |
| Treating client validation as server security | Re-validate and authorize at the trusted boundary |
| Calling RHF's `onSubmit` flow progressive enhancement | State that JavaScript is required, or design a separate native/server flow |
| Using a placeholder as the only label | Associate a visible label with each control |
| Hiding server failures or logging submitted secrets | Show a safe message and keep sensitive values out of logs |
| Enabling repeated submissions during a request | Disable submit while pending and show the pending state |
| Inventing a backend, toast library, or authentication implementation | Use an explicit callback contract and the host project's existing integrations |