"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth";

import { announcementValidator } from "@/validators/announcement";

import { AnnouncementWithCreator } from "./types";

export async function getAnnouncements(): Promise<AnnouncementWithCreator[]> {
  const announcements = await prisma.announcement.findMany({
    orderBy: {
      createdAt: "desc",
    },

    include: {
      createdBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
    },
  });

  return announcements;
}

// export async function getAnnouncement(
//   id: string,
// ): Promise<AnnouncementWithCreator | null> {
//   const announcement = await prisma.announcement.findUnique({
//     where: {
//       id,
//     },

//     include: {
//       createdBy: {
//         select: {
//           firstName: true,
//           lastName: true,
//         },
//       },

//       notifications: {
//         select: {
//           userId: true,
//         },
//       },
//     },
//   });

//   return announcement;
// }

export async function getAnnouncement(
  id: string,
): Promise<AnnouncementWithCreator | null> {
  const announcement = await prisma.announcement.findUnique({
    where: {
      id,
    },

    include: {
      createdBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },

      notifications: {
        select: {
          id: true,
          isRead: true,
          readAt: true,

          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true,
              businessName: true,
            },
          },
        },
      },
    },
  });

  return announcement;
}

export async function createAnnouncement(data: unknown) {
  const userId = await getUserId();

  if (!userId) {
    return {
      success: false,
      message: "Unauthorized.",
    };
  }

  const admin = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!admin || admin.role !== "ADMIN") {
    return {
      success: false,
      message: "Only admin can create announcements.",
    };
  }

  const parsed = announcementValidator.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid announcement data.",
    };
  }

  const announcement = await prisma.announcement.create({
    data: {
      title: parsed.data.title,

      message: parsed.data.message,

      type: parsed.data.type,

      audience: parsed.data.audience,

      actionUrl: parsed.data.actionUrl || null,

      createdById: userId,
    },
  });

  let userIds: string[] = [];

  // ALL ACTIVE USERS
  if (parsed.data.audience === "ALL_USERS") {
    const users = await prisma.user.findMany({
      where: {
        role: "USER",
        isActive: true,
      },

      select: {
        id: true,
      },
    });

    userIds = users.map((user) => user.id);
  }

  // SELECTED USERS
  if (parsed.data.audience === "SELECTED_USERS") {
    userIds = parsed.data.selectedUserIds ?? [];
  }

  // CREATE NOTIFICATIONS
  if (userIds.length > 0) {
    await prisma.notification.createMany({
      data: userIds.map((id) => ({
        userId: id,

        announcementId: announcement.id,
      })),
    });
  }

  revalidatePath("/admin/announcements");

  return {
    success: true,
    message: "Announcement published successfully.",
  };
}

export async function deleteAnnouncement(id: string) {
  const userId = await getUserId();

  if (!userId) {
    return {
      success: false,
      message: "Unauthorized.",
    };
  }

  const admin = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!admin || admin.role !== "ADMIN") {
    return {
      success: false,
      message: "Only admin can delete announcements.",
    };
  }

  await prisma.announcement.delete({
    where: {
      id,
    },
  });

  revalidatePath("/admin/announcements");

  return {
    success: true,
    message: "Announcement deleted successfully.",
  };
}

export async function getActiveUsers() {
  const users = await prisma.user.findMany({
    where: {
      role: "USER",
      isActive: true,
    },

    select: {
      id: true,

      businessName: true,

      firstName: true,

      lastName: true,
    },

    orderBy: {
      businessName: "asc",
    },
  });

  return users;
}
