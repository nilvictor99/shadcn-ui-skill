# R-02 — shadcn form primitives

When a project uses React Hook Form with shadcn's generated `Form` component, compose a field with the local primitives:

```tsx
<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input type="email" autoComplete="email" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

Use the project's generated components and props. `FormControl` supplies the component's described-by/invalid wiring in the standard shadcn implementation; do not hand-roll competing error wiring when those primitives are in use. For non-RHF projects, follow the existing component and validation conventions instead.