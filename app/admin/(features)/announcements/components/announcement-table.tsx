"use client";

import Link from "next/link";

import { format } from "date-fns";
import { Eye } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { AnnouncementWithCreator } from "../types";

import DeleteAnnouncementDialog from "./delete-announcement-dialog";

export default function AnnouncementTable({
  announcements,
}: {
  announcements: AnnouncementWithCreator[];
}) {
  if (announcements.length === 0) {
    return (
      <div className="rounded-lg border p-8 text-center text-muted-foreground">
        No announcements found.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>

            <TableHead>Type</TableHead>

            <TableHead>Audience</TableHead>

            <TableHead>Created By</TableHead>

            <TableHead>Date</TableHead>

            <TableHead className="w-[120px] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {announcements.map((announcement) => (
            <TableRow key={announcement.id}>
              <TableCell className="font-medium">
                {announcement.title}
              </TableCell>

              <TableCell>
                <Badge variant="secondary">{announcement.type}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline">
                  {announcement.audience === "ALL_USERS"
                    ? "All Users"
                    : "Selected Users"}
                </Badge>
              </TableCell>

              <TableCell>
                {announcement.createdBy.firstName}{" "}
                {announcement.createdBy.lastName}
              </TableCell>

              <TableCell>
                {format(announcement.createdAt, "MMM dd, yyyy")}
              </TableCell>

              <TableCell>
                <div className="flex justify-end gap-1">
                  {/* VIEW */}
                  <Button asChild size="icon" variant="ghost">
                    <Link href={`/admin/announcements/${announcement.id}`}>
                      <Eye className="size-4" />
                    </Link>
                  </Button>

                  {/* DELETE */}
                  <DeleteAnnouncementDialog
                    id={announcement.id}
                    title={announcement.title}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
