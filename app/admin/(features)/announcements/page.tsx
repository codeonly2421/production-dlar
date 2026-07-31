import Link from "next/link";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { getAnnouncements } from "./actions";

import AnnouncementTable from "./components/announcement-table";

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div>
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>

        <p className="text-muted-foreground">
          Manage system announcements and client notifications.
        </p>
      </div>

      {/* Space between title and button */}
      <div className="mt-6">
        <Button asChild className="w-full sm:w-auto">
          <Link href="/admin/announcements/create">
            <Plus className="mr-2 size-4" />
            Create Announcement
          </Link>
        </Button>
      </div>

      {/* Space between button and table */}
      <div className="mt-8">
        <AnnouncementTable announcements={announcements} />
      </div>
    </div>
  );
}
