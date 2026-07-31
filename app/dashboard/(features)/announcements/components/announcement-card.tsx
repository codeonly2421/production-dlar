"use client";

import Link from "next/link";

import { formatDistanceToNow } from "date-fns";
import {
  ArrowRight,
  Bell,
  FileText,
  Monitor,
  Receipt,
  Sparkles,
  Wrench,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { AnnouncementWithNotification } from "../types";

function getIcon(type: AnnouncementWithNotification["type"]) {
  switch (type) {
    case "SYSTEM":
      return <Monitor className="size-4" />;

    case "BILLING":
      return <Receipt className="size-4" />;

    case "REPORT":
      return <FileText className="size-4" />;

    case "FEATURE":
      return <Sparkles className="size-4" />;

    case "MAINTENANCE":
      return <Wrench className="size-4" />;

    default:
      return <Bell className="size-4" />;
  }
}

function preview(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();

  if (clean.length <= 160) {
    return clean;
  }

  return clean.substring(0, 160).trim() + "...";
}

export default function AnnouncementCard({
  announcement,
}: {
  announcement: AnnouncementWithNotification;
}) {
  return (
    <Link
      href={`/dashboard/announcements/${announcement.id}`}
      className="block"
    >
      <Card
        className={cn(
          "transition-colors hover:bg-muted/40",
          !announcement.isRead && "border-primary/30 bg-primary/5",
        )}
      >
        <CardContent className="p-5">
          <div className="flex gap-4">
            {/* Icon */}

            <div
              className="
flex
size-10
shrink-0
items-center
justify-center
rounded-lg
bg-primary/10
text-primary
"
            >
              {getIcon(announcement.type)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3
                    className="
truncate
text-sm
font-semibold
"
                  >
                    {announcement.title}
                  </h3>

                  <p
                    className="
mt-1
text-sm
leading-5
text-muted-foreground
"
                  >
                    {preview(announcement.message)}
                  </p>
                </div>

                <ArrowRight
                  className="
size-4
shrink-0
text-muted-foreground
"
                />
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Badge variant="secondary" className="text-[10px]">
                  {announcement.type}
                </Badge>

                <span
                  className="
text-xs
text-muted-foreground
"
                >
                  {formatDistanceToNow(announcement.createdAt, {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
