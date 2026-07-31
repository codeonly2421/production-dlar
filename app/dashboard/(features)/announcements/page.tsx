import { getAnnouncements } from "./actions";

import AnnouncementList from "./components/announcement-list";

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>

        <p className="text-muted-foreground">
          View important updates, notices, and information from your
          administrator.
        </p>
      </div>

      <AnnouncementList announcements={announcements} />
    </div>
  );
}
