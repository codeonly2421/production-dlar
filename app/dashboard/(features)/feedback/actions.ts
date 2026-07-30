"use server";

import { revalidatePath } from "next/cache";

import { getUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { feedbackValidator } from "@/validators/feedback";

export async function createFeedback(data: unknown) {
  const userId = await getUserId();

  if (!userId) {
    return {
      success: false,
      message: "Unauthorized",
    };
  }

  const parsed = feedbackValidator.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid feedback data.",
    };
  }

  await prisma.feedback.create({
    data: {
      userId,
      rating: parsed.data.rating,
      recommendation: parsed.data.recommendation,
      category: parsed.data.category,
      comment: parsed.data.comment || null,
    },
  });

  await prisma.feedbackPreference.upsert({
    where: {
      userId,
    },
    update: {
      dontShowAgain: parsed.data.dontShowAgain,
    },
    create: {
      userId,
      dontShowAgain: parsed.data.dontShowAgain,
    },
  });

  revalidatePath("/dashboard");

  return {
    success: true,
    message: "Thank you for your feedback!",
  };
}

export async function getFeedbackPreference() {
  const userId = await getUserId();

  if (!userId) {
    return {
      dontShowAgain: false,
    };
  }

  const preference = await prisma.feedbackPreference.findUnique({
    where: {
      userId,
    },
  });

  return {
    dontShowAgain: preference?.dontShowAgain ?? false,
  };
}
