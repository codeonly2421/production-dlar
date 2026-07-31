"use client";

import { useEffect, useState } from "react";

import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

import { getUnreadNotificationCount } from "../actions";

import NotificationDropdown from "./notification-dropdown";

export default function NotificationBell() {
  const [count, setCount] = useState(0);

  async function loadCount() {
    const total = await getUnreadNotificationCount();

    setCount(total);
  }

  useEffect(() => {
    loadCount();
  }, []);

  return (
    <NotificationDropdown onRead={loadCount}>
      <Button
        size="icon"
        variant="ghost"
        className="relative h-10 w-10 overflow-visible"
      >
        <Bell className="size-5" />

        {count > 0 && (
          <span
            className="
              absolute
              right-0
              top-0
              flex
              h-4
              min-w-4
              items-center
              justify-center
              rounded-full
              bg-red-600
              px-1
              text-[10px]
              font-bold
              leading-none
              text-white
              ring-2
              ring-background
            "
          >
            {count > 99 ? "99+" : count}
          </span>
        )}
      </Button>
    </NotificationDropdown>
  );
}
