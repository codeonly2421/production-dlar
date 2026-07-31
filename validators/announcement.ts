import { z } from "zod";

export const announcementValidator = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),

  message: z.string().min(5, "Message must be at least 5 characters."),

  type: z.enum([
    "GENERAL",
    "BILLING",
    "SYSTEM",
    "REPORT",
    "FEATURE",
    "MAINTENANCE",
  ]),

  audience: z.enum(["ALL_USERS", "SELECTED_USERS"]),

  selectedUserIds: z.array(z.string()).optional(),

  actionUrl: z
    .string()
    .refine(
      (value) => {
        if (!value) return true;

        return (
          value.startsWith("/") ||
          value.startsWith("http://") ||
          value.startsWith("https://")
        );
      },
      {
        message: "URL must start with / or http:// or https://",
      },
    )
    .optional()
    .or(z.literal("")),
});
