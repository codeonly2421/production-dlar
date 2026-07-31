import {
  AnnouncementAudience,
  AnnouncementType,
} from "@/generated/prisma/enums";

export type AnnouncementWithCreator = {
  id: string;

  title: string;

  message: string;

  type: AnnouncementType;

  audience: AnnouncementAudience;

  actionUrl: string | null;

  createdAt: Date;

  updatedAt: Date;

  createdBy: {
    firstName: string;
    lastName: string;
  };

  notifications?: {
    id: string;

    isRead: boolean;

    readAt: Date | null;

    user: {
      firstName: string;

      lastName: string;

      email: string;

      businessName: string;
    };
  }[];
};
