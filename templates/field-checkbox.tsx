<FormField
  control={form.control}
  name="__NAME__"
  render={({ field }) => (
    <FormItem className="flex items-center gap-2">
      <FormControl>
        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
      </FormControl>
      <FormLabel>__LABEL__</FormLabel>
      <FormMessage />
    </FormItem>
  )}
/>