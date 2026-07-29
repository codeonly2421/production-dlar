import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Full name is too long."),

  company: z
    .string()
    .trim()
    .max(100, "Company name is too long.")
    .optional()
    .or(z.literal("")),

  email: z
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),

  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number.")
    .max(30, "Mobile number is too long."),

  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject.")
    .max(150, "Subject is too long."),

  message: z
    .string()
    .trim()
    .min(10, "Please enter your message.")
    .max(3000, "Message is too long."),

  turnstileToken: z.string().min(1, "Please complete the verification."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
