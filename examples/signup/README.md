# Signup form

Use this example for a signup UI when the host project uses React Hook Form, Zod, and shadcn's generated form components. The schema checks shape and password confirmation; it does not verify account availability or authenticate a user.

The injected `createAccount` callback must validate untrusted input again at its server boundary, enforce authorization/rate limits as appropriate, and never log passwords. This client submission requires JavaScript.