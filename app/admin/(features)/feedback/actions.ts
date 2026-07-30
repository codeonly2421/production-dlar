// "use server";

// import { prisma } from "@/lib/prisma";

// export async function getFeedbacks() {
//   const feedbacks = await prisma.feedback.findMany({
//     include: {
//       user: {
//         select: {
//           businessName: true,
//           firstName: true,
//           lastName: true,
//           email: true,
//         },
//       },
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//   });

//   return feedbacks.map((feedback) => ({
//     id: feedback.id,
//     rating: feedback.rating,
//     recommendation: feedback.recommendation,
//     category: feedback.category,
//     comment: feedback.comment,
//     createdAt: feedback.createdAt,

//     user: feedback.user,
//   }));
// }

"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function getFeedbacks() {
  const feedbacks = await prisma.feedback.findMany({
    include: {
      user: {
        select: {
          businessName: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return feedbacks.map((feedback) => ({
    id: feedback.id,
    rating: feedback.rating,
    recommendation: feedback.recommendation,
    category: feedback.category,
    comment: feedback.comment,
    createdAt: feedback.createdAt,

    user: feedback.user,
  }));
}

export async function deleteFeedback(id: string) {
  const feedback = await prisma.feedback.findUnique({
    where: {
      id,
    },
  });

  if (!feedback) {
    return {
      success: false,
      message: "Feedback not found.",
    };
  }

  await prisma.feedback.delete({
    where: {
      id,
    },
  });

  revalidatePath("/admin/feedback");

  return {
    success: true,
    message: "Feedback deleted successfully.",
  };
}
