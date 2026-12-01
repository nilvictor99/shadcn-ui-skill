<FormField
  control={form.control}
  name="__NAME__"
  render={({ field }) => (
    <FormItem>
      <FormLabel>__LABEL__</FormLabel>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="__PLACEHOLDER__" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value="__OPTION_VALUE__">__OPTION_LABEL__</SelectItem>
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  )}
/>