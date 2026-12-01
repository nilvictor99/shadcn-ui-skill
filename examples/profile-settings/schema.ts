import { z } from "zod";

const socialLinkSchema = z.object({
  platform: z.string().min(1, "Choose a platform name."),
  url: z.string().url("Enter a valid URL."),
});

export const profileSettingsSchema = z.object({
  displayName: z.string().min(1, "Enter a display name."),
  bio: z.string().max(240, "Keep the bio under 240 characters."),
  socialLinks: z.array(socialLinkSchema).min(1, "Add at least one social link."),
});

export type ProfileSettingsValues = z.infer<typeof profileSettingsSchema>;