"use client";

import { Check, Clock, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { AnnouncementWithCreator } from "../types";

export default function AnnouncementReaderStatus({
  notifications = [],
}: {
  notifications?: AnnouncementWithCreator["notifications"];
}) {
  const total = notifications?.length ?? 0;

  const read =
    notifications?.filter((notification) => notification.isRead).length ?? 0;

  const unread = total - read;

  return (
    <Card className="mt-8">
      <CardHeader className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="size-5 text-muted-foreground" />

          <CardTitle className="text-lg">Reader Status</CardTitle>
        </div>

        <div
          className="
            flex
            flex-wrap
            gap-2
          "
        >
          <Badge variant="secondary">Total {total}</Badge>

          <Badge variant="default" className="gap-1">
            <Check className="size-3" />
            Read {read}
          </Badge>

          <Badge variant="outline" className="gap-1">
            <Clock className="size-3" />
            Not opened {unread}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {total === 0 ? (
          <div
            className="
              rounded-lg
              border
              border-dashed
              p-8
              text-center
              text-sm
              text-muted-foreground
            "
          >
            No recipients found for this announcement.
          </div>
        ) : (
          notifications?.map((notification) => (
            <div
              key={notification.id}
              className="
                flex
                flex-col
                gap-4
                rounded-lg
                border
                p-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              {/* USER INFO */}
              <div className="min-w-0">
                <p
                  className="
                    truncate
                    font-medium
                  "
                >
                  {notification.user.firstName} {notification.user.lastName}
                </p>

                <p
                  className="
                    truncate
                    text-sm
                    text-muted-foreground
                  "
                >
                  {notification.user.email}
                </p>

                <p
                  className="
                    truncate
                    text-xs
                    text-muted-foreground
                  "
                >
                  {notification.user.businessName}
                </p>
              </div>

              {/* STATUS */}
              <div
                className="
                  shrink-0
                  sm:text-right
                "
              >
                {notification.isRead ? (
                  <div className="space-y-1">
                    <Badge variant="secondary" className="gap-1">
                      <Check className="size-3" />
                      Read
                    </Badge>

                    {notification.readAt && (
                      <p
                        className="
                          text-xs
                          text-muted-foreground
                        "
                      >
                        {new Date(notification.readAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </p>
                    )}
                  </div>
                ) : (
                  <Badge variant="outline" className="gap-1">
                    <Clock className="size-3" />
                    Not opened
                  </Badge>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
