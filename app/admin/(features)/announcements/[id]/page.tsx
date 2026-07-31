import { notFound } from "next/navigation";

import { getAnnouncement } from "../actions";

import AnnouncementDetail from "../components/announcement-detail";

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

  return <AnnouncementDetail announcement={announcement} />;
}
