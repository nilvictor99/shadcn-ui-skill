<FormField
  control={form.control}
  name="__NAME__"
  render={({ field }) => (
    <FormItem>
      <FormLabel>__LABEL__</FormLabel>
      <FormControl>
        <Textarea placeholder="__PLACEHOLDER__" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>