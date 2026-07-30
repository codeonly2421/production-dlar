import { z } from "zod";

import { FeedbackCategory } from "@/generated/prisma/enums";

export const feedbackValidator = z.object({
  rating: z.number().min(1, "Please select a rating.").max(5),

  recommendation: z.boolean(),

  category: z.nativeEnum(FeedbackCategory),

  comment: z
    .string()
    .trim()
    .max(500, "Comment must not exceed 500 characters.")
    .optional(),

  dontShowAgain: z.boolean(),
});

export type FeedbackInput = z.infer<typeof feedbackValidator>;
