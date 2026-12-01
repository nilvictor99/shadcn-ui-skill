"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profileSettingsSchema, type ProfileSettingsValues } from "./schema";

type SubmissionResult = { ok: true } | { ok: false; message: string };

type ProfileSettingsFormProps = {
  saveProfile: (values: ProfileSettingsValues) => Promise<SubmissionResult>;
};

export function ProfileSettingsForm({ saveProfile }: ProfileSettingsFormProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const form = useForm<ProfileSettingsValues>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: {
      displayName: "",
      bio: "",
      socialLinks: [{ platform: "", url: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "socialLinks",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setStatusMessage("");
    form.clearErrors("root");

    try {
      const result = await saveProfile(values);
      if (!result.ok) {
        form.setError("root", { message: result.message });
        return;
      }
      setStatusMessage("Profile changes saved.");
    } catch {
      form.setError("root", { message: "Unable to save profile changes. Try again." });
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4">
        <FormField
          control={form.control}
          name="displayName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display name</FormLabel>
              <FormControl>
                <Input autoComplete="nickname" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea maxLength={240} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <fieldset className="space-y-4">
          <legend>Social links</legend>
          {fields.map((item, index) => (
            <div key={item.id} className="space-y-3 rounded border p-3">
              <FormField
                control={form.control}
                name={`socialLinks.${index}.platform` as const}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Platform</FormLabel>
                    <FormControl>
                      <Input autoComplete="off" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`socialLinks.${index}.url` as const}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profile URL</FormLabel>
                    <FormControl>
                      <Input type="url" autoComplete="url" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="button"
                disabled={form.formState.isSubmitting || fields.length === 1}
                onClick={() => remove(index)}
              >
                Remove link
              </Button>
            </div>
          ))}
          <Button
            type="button"
            disabled={form.formState.isSubmitting}
            onClick={() => append({ platform: "", url: "" })}
          >
            Add social link
          </Button>
        </fieldset>

        {form.formState.errors.root?.message && (
          <p role="alert" className="text-sm text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}
        {statusMessage && <p role="status" aria-live="polite">{statusMessage}</p>}
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving…" : "Save profile"}
        </Button>
      </form>
    </Form>
  );
}