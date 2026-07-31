"use client";

import Link from "next/link";

import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Bell } from "lucide-react";

import { cn } from "@/lib/utils";

import { markNotificationAsRead } from "../actions";
import { NotificationWithAnnouncement } from "../types";

export default function NotificationItem({
  notification,
  onRead,
  onClose,
}: {
  notification: NotificationWithAnnouncement;
  onRead?: () => void;
  onClose?: () => void;
}) {
  const announcement = notification.announcement;

  async function handleClick() {
    // Close immediately so the UI feels responsive.
    onClose?.();

    if (!notification.isRead) {
      const result = await markNotificationAsRead(notification.id);

      if (result.success) {
        onRead?.();
      }
    }
  }

  function getSubtitle() {
    switch (announcement.type) {
      case "SYSTEM":
        return "System update available.";

      case "FEATURE":
        return "A new feature has been announced.";

      case "REPORT":
        return "A new report has been published.";

      case "BILLING":
        return "Billing announcement.";

      case "MAINTENANCE":
        return "Scheduled maintenance notice.";

      default:
        return "A new announcement has been posted.";
    }
  }

  return (
    <Link
      href={`/dashboard/announcements/${announcement.id}`}
      onClick={handleClick}
      className="block"
    >
      <div
        className={cn(
          "border-b px-4 py-3 transition-colors hover:bg-muted/50",
          !notification.isRead && "bg-primary/5",
        )}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Bell className="size-4 text-primary" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-2">
              <h4
                className={cn(
                  "truncate text-sm font-semibold leading-5 flex-1",
                  notification.isRead
                    ? "text-muted-foreground"
                    : "text-foreground",
                )}
              >
                {announcement.title}
              </h4>

              {!notification.isRead && (
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
              )}
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              {getSubtitle()}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">
                {formatDistanceToNow(notification.createdAt, {
                  addSuffix: true,
                })}
              </span>

              <span className="flex items-center gap-1 text-[10px] font-medium text-primary/80 transition-colors group-hover:text-primary">
                View
                <ArrowRight className="size-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
