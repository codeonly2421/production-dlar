export type AnnouncementWithNotification = {
  id: string;

  title: string;

  message: string;

  type: "GENERAL" | "BILLING" | "SYSTEM" | "REPORT" | "FEATURE" | "MAINTENANCE";

  audience: "ALL_USERS" | "SELECTED_USERS";

  actionUrl: string | null;

  createdAt: Date;

  isRead: boolean;
};
