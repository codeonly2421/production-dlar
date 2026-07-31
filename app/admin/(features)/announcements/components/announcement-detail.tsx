"use client";

import Link from "next/link";

import { format } from "date-fns";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  Tag,
  User,
  Users,
} from "lucide-react";

import AnnouncementReaderStatus from "./announcement-reader-status";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { AnnouncementWithCreator } from "../types";

export default function AnnouncementDetail({
  announcement,
}: {
  announcement: AnnouncementWithCreator;
}) {
  const isExternal =
    announcement.actionUrl?.startsWith("http://") ||
    announcement.actionUrl?.startsWith("https://");

  return (
    <div className="space-y-8">
      {/* TITLE */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Announcement Details
        </h1>

        <p className="text-muted-foreground">
          View the complete announcement information.
        </p>
      </div>

      {/* BACK BUTTON */}
      <div className="mt-6">
        <Button asChild variant="outline">
          <Link href="/admin/announcements">
            <ArrowLeft className="mr-2 size-4" />
            Back to Announcements
          </Link>
        </Button>
      </div>

      {/* ANNOUNCEMENT CONTENT */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl break-words">
            {announcement.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* INFORMATION */}
          <div
            className="
              grid
              gap-6
              sm:grid-cols-2
            "
          >
            {/* TYPE */}
            <div className="space-y-2">
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-muted-foreground
                "
              >
                <Tag className="size-4" />
                Type
              </div>

              <Badge>{announcement.type}</Badge>
            </div>

            {/* AUDIENCE */}
            <div className="space-y-2">
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-muted-foreground
                "
              >
                <Users className="size-4" />
                Audience
              </div>

              <Badge variant="secondary">
                {announcement.audience === "ALL_USERS"
                  ? "All Active Users"
                  : "Selected Users"}
              </Badge>
            </div>

            {/* CREATED BY */}
            <div className="space-y-2">
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-muted-foreground
                "
              >
                <User className="size-4" />
                Created By
              </div>

              <p className="font-medium">
                {announcement.createdBy.firstName}{" "}
                {announcement.createdBy.lastName}
              </p>
            </div>

            {/* DATE */}
            <div className="space-y-2">
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-muted-foreground
                "
              >
                <CalendarDays className="size-4" />
                Published
              </div>

              <p className="font-medium">
                {format(announcement.createdAt, "PPP p")}
              </p>
            </div>
          </div>

          {/* MESSAGE */}
          <div className="space-y-3">
            <h3 className="font-semibold">Message</h3>

            <div
              className="
                rounded-lg
                border
                bg-muted/30
                p-5
                whitespace-pre-wrap
                break-words
                leading-7
                [overflow-wrap:anywhere]
              "
            >
              {announcement.message}
            </div>
          </div>

          {/* ACTION LINK */}
          {announcement.actionUrl && (
            <div className="space-y-3">
              <h3 className="font-semibold">Action Link</h3>

              <Button asChild variant="outline">
                <Link
                  href={announcement.actionUrl}
                  target={isExternal ? "_blank" : undefined}
                >
                  <ExternalLink className="mr-2 size-4" />
                  Open Link
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* READER STATUS */}
      <AnnouncementReaderStatus
        notifications={announcement.notifications ?? []}
      />
    </div>
  );
}
