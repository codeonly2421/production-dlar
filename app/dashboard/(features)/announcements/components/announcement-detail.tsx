"use client";

import Link from "next/link";

import { format } from "date-fns";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { AnnouncementWithNotification } from "../types";

export default function AnnouncementDetail({
  announcement,
  userName,
}: {
  announcement: AnnouncementWithNotification;
  userName: string;
}) {
  const isExternal =
    announcement.actionUrl?.startsWith("http://") ||
    announcement.actionUrl?.startsWith("https://");

  return (
    <div
      className="
        space-y-8
        sm:space-y-10
      "
    >
      {/* Back */}
      <Button asChild variant="ghost" className="-ml-2">
        <Link href="/dashboard/announcements">
          <ArrowLeft className="mr-2 size-4" />
          Back to announcements
        </Link>
      </Button>

      {/* Letter */}
      <article
        className="
          mx-auto
          w-full
          max-w-4xl
        "
      >
        {/* Header */}
        <header
          className="
            space-y-5
            pb-8
            text-center
            sm:space-y-6
            sm:pb-10
          "
        >
          <Badge variant="secondary">{announcement.type}</Badge>

          <h1
            className="
              break-words
              text-2xl
              font-bold
              tracking-tight
              sm:text-3xl
              md:text-4xl
            "
          >
            {announcement.title}
          </h1>

          <p
            className="
              text-xs
              text-muted-foreground
              sm:text-sm
            "
          >
            Published on{" "}
            {format(announcement.createdAt, "MMMM dd, yyyy • hh:mm a")}
          </p>
        </header>

        {/* Divider */}
        <div className="border-t" />

        {/* Body */}
        <section
          className="
            pt-8
            text-sm
            leading-7
            sm:pt-10
            sm:text-base
            sm:leading-8
          "
        >
          {/* Greeting */}
          <div
            className="
              mb-8
              sm:mb-10
            "
          >
            Dear {userName},
          </div>

          {/* Message */}
          <div
            className="
              max-w-full
              whitespace-pre-wrap
              break-words
              [overflow-wrap:anywhere]
            "
          >
            {announcement.message}
          </div>

          {/* Closing */}
          <div
            className="
              mt-8
              sm:mt-10
            "
          >
            Thank you for your attention and continued support.
          </div>
        </section>

        {/* Footer */}
        <footer
          className="
            mt-8
            space-y-5
            border-t
            pt-6
            sm:mt-10
            sm:pt-8
          "
        >
          {announcement.actionUrl && (
            <Button asChild>
              <Link
                href={announcement.actionUrl}
                target={isExternal ? "_blank" : undefined}
              >
                Open related page
                <ExternalLink
                  className="
                    ml-2
                    size-4
                  "
                />
              </Link>
            </Button>
          )}

          <p
            className="
              text-sm
              text-muted-foreground
            "
          >
            Regards,
            <br />
            DLAR System Administration
          </p>
        </footer>
      </article>
    </div>
  );
}
