# Profile settings form

Use this example for a profile editor with repeated social-link rows. It demonstrates `useFieldArray`, stable `field.id` keys, a minimum of one row, and typed RHF/Zod integration.

The `saveProfile` callback is an integration point. Validate the received data again and verify the current user is authorized to update that profile on the server. This form submits through JavaScript.