// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// import { Bell } from "lucide-react";

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import { getUserNotifications } from "../actions";
// import { NotificationWithAnnouncement } from "../types";

// import NotificationItem from "./notification-item";

// export default function NotificationDropdown({
//   children,
//   onRead,
// }: {
//   children: React.ReactNode;
//   onRead?: () => void;
// }) {
//   const [notifications, setNotifications] = useState<
//     NotificationWithAnnouncement[]
//   >([]);

//   const [open, setOpen] = useState(false);

//   async function loadNotifications() {
//     const data = await getUserNotifications();
//     setNotifications(data);
//   }

//   function handleRead() {
//     loadNotifications();
//     onRead?.();
//   }

//   useEffect(() => {
//     if (open) {
//       loadNotifications();
//     }
//   }, [open]);

//   return (
//     <DropdownMenu open={open} onOpenChange={setOpen}>
//       <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>

//       <DropdownMenuContent
//         align="end"
//         sideOffset={8}
//         className="
//           w-[360px]
//           sm:w-[390px]
//           md:w-[410px]
//           max-w-[95vw]
//           overflow-hidden
//           rounded-xl
//           p-0
//         "
//       >
//         <div className="border-b px-4 py-3">
//           <h3 className="text-sm font-semibold">Notifications</h3>

//           <p className="mt-1 text-xs text-muted-foreground">
//             Latest announcements from your administrator.
//           </p>
//         </div>

//         <div className="max-h-[420px] overflow-y-auto">
//           {notifications.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-10">
//               <Bell className="mb-3 size-8 text-muted-foreground/60" />

//               <p className="text-sm font-medium">You're all caught up</p>

//               <p className="mt-1 text-xs text-muted-foreground">
//                 No unread notifications.
//               </p>
//             </div>
//           ) : (
//             notifications.map((notification) => (
//               <NotificationItem
//                 key={notification.id}
//                 notification={notification}
//                 onRead={handleRead}
//                 onClose={() => setOpen(false)}
//               />
//             ))
//           )}
//         </div>

//         <div className="border-t p-2">
//           <Link
//             href="/dashboard/announcements"
//             className="
//               block
//               rounded-md
//               px-3
//               py-2
//               text-center
//               text-xs
//               font-medium
//               text-primary
//               transition-colors
//               hover:bg-muted
//             "
//           >
//             View all announcements
//           </Link>
//         </div>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Bell } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { getUserNotifications } from "../actions";
import { NotificationWithAnnouncement } from "../types";

import NotificationItem from "./notification-item";

export default function NotificationDropdown({
  children,
  onRead,
}: {
  children: React.ReactNode;
  onRead?: () => void;
}) {
  const [notifications, setNotifications] = useState<
    NotificationWithAnnouncement[]
  >([]);

  const [open, setOpen] = useState(false);

  async function loadNotifications() {
    const data = await getUserNotifications();

    setNotifications(data);
  }

  function handleRead() {
    loadNotifications();
    onRead?.();
  }

  function handleClose() {
    setOpen(false);
  }

  useEffect(() => {
    if (open) {
      loadNotifications();
    }
  }, [open]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="
          w-[360px]
          sm:w-[390px]
          md:w-[410px]
          max-w-[95vw]
          overflow-hidden
          rounded-xl
          p-0
        "
      >
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-semibold">Notifications</h3>

          <p className="mt-1 text-xs text-muted-foreground">
            Latest announcements from your administrator.
          </p>
        </div>

        <div className="max-h-[420px] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10">
              <Bell className="mb-3 size-8 text-muted-foreground/60" />

              <p className="text-sm font-medium">You're all caught up</p>

              <p className="mt-1 text-xs text-muted-foreground">
                No unread notifications.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onRead={handleRead}
                onClose={handleClose}
              />
            ))
          )}
        </div>

        <div className="border-t p-2">
          <Link
            href="/dashboard/announcements"
            onClick={handleClose}
            className="
              block
              rounded-md
              px-3
              py-2
              text-center
              text-xs
              font-medium
              text-primary
              transition-colors
              hover:bg-muted
            "
          >
            View all announcements
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
