import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import AnnouncementForm from "../components/announcement-form";

export default function CreateAnnouncementPage() {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
        "
      >
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/announcements">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>

        <div>
          <h1
            className="
              text-3xl
              font-bold
              tracking-tight
            "
          >
            Create Announcement
          </h1>

          <p className="text-muted-foreground">
            Create and send important updates to your clients.
          </p>
        </div>
      </div>

      {/* Form Container */}

      <div
        className="
          w-full
          rounded-xl
          border
          bg-card
          p-4
          sm:p-6
          lg:p-8
        "
      >
        <AnnouncementForm />
      </div>
    </div>
  );
}
