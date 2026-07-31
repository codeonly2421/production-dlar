"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth";

import { NotificationWithAnnouncement } from "./types";

export async function getUserNotifications(): Promise<
  NotificationWithAnnouncement[]
> {
  const userId = await getUserId();

  if (!userId) {
    return [];
  }

  const notifications = await prisma.notification.findMany({
    where: {
      userId,
      isRead: false,
    },

    include: {
      announcement: {
        select: {
          id: true,
          title: true,
          message: true,
          type: true,
          audience: true,
          actionUrl: true,
          createdAt: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },

    take: 5,
  });

  return notifications;
}

export async function getUnreadNotificationCount() {
  const userId = await getUserId();

  if (!userId) {
    return 0;
  }

  const count = await prisma.notification.count({
    where: {
      userId,
      isRead: false,
    },
  });

  return count;
}

export async function markNotificationAsRead(id: string) {
  const userId = await getUserId();

  if (!userId) {
    return {
      success: false,
      message: "Unauthorized.",
    };
  }

  const notification = await prisma.notification.findFirst({
    where: {
      id,
      userId,
    },

    include: {
      announcement: {
        select: {
          actionUrl: true,
        },
      },
    },
  });

  if (!notification) {
    return {
      success: false,
      message: "Notification not found.",
    };
  }

  await prisma.notification.update({
    where: {
      id,
    },

    data: {
      isRead: true,
      readAt: new Date(),
    },
  });

  revalidatePath("/dashboard");

  return {
    success: true,
    actionUrl: notification.announcement.actionUrl,
  };
}

export async function markAllNotificationsAsRead() {
  const userId = await getUserId();

  if (!userId) {
    return {
      success: false,
      message: "Unauthorized.",
    };
  }

  await prisma.notification.updateMany({
    where: {
      userId,
      isRead: false,
    },

    data: {
      isRead: true,
      readAt: new Date(),
    },
  });

  revalidatePath("/dashboard");

  return {
    success: true,
  };
}
