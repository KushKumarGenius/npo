import { z } from "zod";

export const requestTypes = [
  "device",
  "software",
  "training",
  "repair",
  "other",
] as const;

export const requestFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().optional(),
  type: z.enum(requestTypes),
  description: z
    .string()
    .trim()
    .min(24, "Share a bit more detail so we can help."),
});

export type RequestFormValues = z.infer<typeof requestFormSchema>;

export const requestApiSchema = requestFormSchema.extend({
  phone: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
});
