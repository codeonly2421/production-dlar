import { notFound } from "next/navigation";

import { getCurrentUser } from "@/lib/auth";

import AnnouncementDetail from "../components/announcement-detail";

import { getAnnouncement, markAnnouncementAsRead } from "../actions";

export default async function AnnouncementDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const announcement = await getAnnouncement(id);

  if (!announcement) {
    notFound();
  }

  if (!announcement.isRead) {
    await markAnnouncementAsRead(id);
  }

  const user = await getCurrentUser();

  const userName = user?.firstName || user?.businessName || "User";

  return <AnnouncementDetail announcement={announcement} userName={userName} />;
}
