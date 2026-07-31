import {
  AnnouncementAudience,
  AnnouncementType,
} from "@/generated/prisma/enums";

export type NotificationWithAnnouncement = {
  id: string;

  isRead: boolean;

  readAt: Date | null;

  createdAt: Date;

  announcement: {
    id: string;

    title: string;

    message: string;

    type: AnnouncementType;

    audience: AnnouncementAudience;

    actionUrl: string | null;

    createdAt: Date;
  };
};
