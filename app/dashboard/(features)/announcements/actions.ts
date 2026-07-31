"use server";

import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth";

import { AnnouncementWithNotification } from "./types";

// LIST PAGE
// Only fetch what the card needs
export async function getAnnouncements(): Promise<
  AnnouncementWithNotification[]
> {
  const userId = await getUserId();

  if (!userId) {
    return [];
  }

  const notifications = await prisma.notification.findMany({
    where: {
      userId,
    },

    select: {
      id: true,
      isRead: true,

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
  });

  return notifications.map((notification) => ({
    id: notification.announcement.id,

    title: notification.announcement.title,

    // still available, but card will truncate
    message: notification.announcement.message,

    type: notification.announcement.type,

    audience: notification.announcement.audience,

    actionUrl: notification.announcement.actionUrl,

    createdAt: notification.announcement.createdAt,

    isRead: notification.isRead,
  }));
}

// DETAIL PAGE
// Full announcement content
export async function getAnnouncement(
  id: string,
): Promise<AnnouncementWithNotification | null> {
  const userId = await getUserId();

  if (!userId) {
    return null;
  }

  const notification = await prisma.notification.findFirst({
    where: {
      userId,
      announcementId: id,
    },

    select: {
      isRead: true,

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
  });

  if (!notification) {
    return null;
  }

  return {
    id: notification.announcement.id,

    title: notification.announcement.title,

    message: notification.announcement.message,

    type: notification.announcement.type,

    audience: notification.announcement.audience,

    actionUrl: notification.announcement.actionUrl,

    createdAt: notification.announcement.createdAt,

    isRead: notification.isRead,
  };
}

export async function markAnnouncementAsRead(id: string) {
  const userId = await getUserId();

  if (!userId) {
    return;
  }

  await prisma.notification.updateMany({
    where: {
      userId,
      announcementId: id,
      isRead: false,
    },

    data: {
      isRead: true,
      readAt: new Date(),
    },
  });
}
