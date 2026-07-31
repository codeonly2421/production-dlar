"use client";

import { useEffect, useState } from "react";

import { toast } from "sonner";

import { AnnouncementType } from "@/generated/prisma/enums";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Textarea } from "@/components/ui/textarea";

import { createAnnouncement, getActiveUsers } from "../actions";

type UserOption = {
  id: string;
  businessName: string;
  firstName: string;
  lastName: string;
};

export default function AnnouncementForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState<UserOption[]>([]);

  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const [title, setTitle] = useState("");

  const [message, setMessage] = useState("");

  const [type, setType] = useState<AnnouncementType | "">("");

  const [audience, setAudience] = useState<"ALL_USERS" | "SELECTED_USERS">(
    "ALL_USERS",
  );

  const [linkType, setLinkType] = useState<"NONE" | "INTERNAL" | "EXTERNAL">(
    "NONE",
  );

  const [actionUrl, setActionUrl] = useState("");

  useEffect(() => {
    async function loadUsers() {
      const data = await getActiveUsers();

      setUsers(data);
    }

    loadUsers();
  }, []);

  function toggleUser(id: string) {
    setSelectedUsers((previous) => {
      if (previous.includes(id)) {
        return previous.filter((userId) => userId !== id);
      }

      return [...previous, id];
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title) {
      toast.error("Please enter announcement title.");

      return;
    }

    if (!message) {
      toast.error("Please enter announcement message.");

      return;
    }

    if (!type) {
      toast.error("Please select announcement type.");

      return;
    }

    if (audience === "SELECTED_USERS" && selectedUsers.length === 0) {
      toast.error("Please select at least one user.");

      return;
    }

    setLoading(true);

    const res = await createAnnouncement({
      title,

      message,

      type,

      audience,

      selectedUserIds: selectedUsers,

      actionUrl: linkType === "NONE" ? "" : actionUrl,
    });

    if (res.success) {
      toast.success(res.message);

      setTitle("");

      setMessage("");

      setType("");

      setAudience("ALL_USERS");

      setSelectedUsers([]);

      setLinkType("NONE");

      setActionUrl("");

      onSuccess?.();
    } else {
      toast.error(res.message);
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* TITLE */}

      <div className="space-y-2">
        <Label>Title</Label>

        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Example: System Maintenance"
          maxLength={100}
        />
      </div>

      {/* TYPE */}

      <div className="space-y-2">
        <Label>Announcement Type</Label>

        <Select
          value={type}
          onValueChange={(value) => setType(value as AnnouncementType)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>

          <SelectContent>
            {Object.values(AnnouncementType).map((item) => (
              <SelectItem key={item} value={item}>
                {item
                  .replaceAll("_", " ")
                  .toLowerCase()
                  .replace(/\b\w/g, (char) => char.toUpperCase())}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* AUDIENCE */}

      <div className="space-y-2">
        <Label>Send To</Label>

        <Select
          value={audience}
          onValueChange={(value) =>
            setAudience(value as "ALL_USERS" | "SELECTED_USERS")
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="ALL_USERS">All Active Users</SelectItem>

            <SelectItem value="SELECTED_USERS">Select Users</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* USER SELECTOR */}

      {audience === "SELECTED_USERS" && (
        <div className="space-y-2">
          <Label>Select Clients</Label>

          <div
            className="
                border
                rounded-md
                p-3
                space-y-2
                max-h-48
                overflow-y-auto
              "
          >
            {users.map((user) => (
              <label
                key={user.id}
                className="
                      flex
                      items-center
                      gap-3
                      cursor-pointer
                    "
              >
                <input
                  type="checkbox"
                  checked={selectedUsers.includes(user.id)}
                  onChange={() => toggleUser(user.id)}
                />

                <span>{user.businessName}</span>
              </label>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            {selectedUsers.length} user(s) selected
          </p>
        </div>
      )}

      {/* MESSAGE */}

      <div className="space-y-2">
        <Label>Message</Label>

        <Textarea
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write announcement message..."
        />
      </div>

      {/* LINK TYPE */}

      <div className="space-y-2">
        <Label>Link Type (Optional)</Label>

        <Select
          value={linkType}
          onValueChange={(value) =>
            setLinkType(value as "NONE" | "INTERNAL" | "EXTERNAL")
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="NONE">No Link</SelectItem>

            <SelectItem value="INTERNAL">Internal Page</SelectItem>

            <SelectItem value="EXTERNAL">External Website</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* URL */}

      {linkType !== "NONE" && (
        <div className="space-y-2">
          <Label>
            {linkType === "INTERNAL"
              ? "Internal Page URL"
              : "External Website URL"}
          </Label>

          <Input
            value={actionUrl}
            onChange={(e) => setActionUrl(e.target.value)}
            placeholder={
              linkType === "INTERNAL"
                ? "/dashboard/reports"
                : "https://example.com"
            }
          />

          <p className="text-xs text-muted-foreground">
            {linkType === "INTERNAL"
              ? "Example: /dashboard/reports"
              : "Example: https://example.com"}
          </p>
        </div>
      )}

      {/* SUBMIT */}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Publishing..." : "Publish Announcement"}
      </Button>
    </form>
  );
}
