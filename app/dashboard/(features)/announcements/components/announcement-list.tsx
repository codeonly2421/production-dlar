"use client";

import { Bell } from "lucide-react";

import { AnnouncementWithNotification } from "../types";

import AnnouncementCard from "./announcement-card";

export default function AnnouncementList({
  announcements,
}: {
  announcements: AnnouncementWithNotification[];
}) {
  if (announcements.length === 0) {
    return (
      <div
        className="
          flex
          min-h-[250px]
          flex-col
          items-center
          justify-center
          rounded-lg
          border
          border-dashed
          text-center
        "
      >
        <div
          className="
            flex
            size-12
            items-center
            justify-center
            rounded-full
            bg-primary/10
            text-primary
          "
        >
          <Bell className="size-5" />
        </div>

        <h3 className="mt-4 font-semibold">No announcements</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          There are no announcements available right now.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {announcements.map((announcement) => (
        <AnnouncementCard key={announcement.id} announcement={announcement} />
      ))}
    </div>
  );
}
