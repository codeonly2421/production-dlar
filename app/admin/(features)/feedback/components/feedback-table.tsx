"use client";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

import { deleteFeedback } from "../actions";
import type { FeedbackItem } from "../types";

export default function FeedbackTable({
  feedbacks,
}: {
  feedbacks: FeedbackItem[];
}) {
  async function handleDelete(id: string) {
    const res = await deleteFeedback(id);

    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  }

  if (!feedbacks.length) {
    return (
      <div className="rounded-xl border p-6 text-center text-muted-foreground">
        No feedback submitted yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="px-4 py-3 text-left">User</th>

            <th className="px-4 py-3 text-left">Rating</th>

            <th className="px-4 py-3 text-left">Recommend</th>

            <th className="px-4 py-3 text-left">Category</th>

            <th className="px-4 py-3 text-left">Comment</th>

            <th className="px-4 py-3 text-left">Date</th>

            <th className="px-4 py-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((feedback) => (
            <tr key={feedback.id} className="border-t">
              <td className="px-4 py-3">
                <div className="font-medium">{feedback.user.businessName}</div>

                <div className="text-xs text-muted-foreground">
                  {feedback.user.email}
                </div>
              </td>

              <td className="px-4 py-3">
                <span className="text-yellow-500">
                  {"★".repeat(feedback.rating)}
                </span>

                <span className="text-muted-foreground">
                  {"☆".repeat(5 - feedback.rating)}
                </span>
              </td>

              <td className="px-4 py-3">
                {feedback.recommendation ? "Yes" : "No"}
              </td>

              <td className="px-4 py-3">
                {feedback.category
                  .replaceAll("_", " ")
                  .toLowerCase()
                  .replace(/\b\w/g, (char) => char.toUpperCase())}
              </td>

              <td className="max-w-xs px-4 py-3">{feedback.comment || "-"}</td>

              <td className="px-4 py-3 text-muted-foreground">
                {new Date(feedback.createdAt).toLocaleDateString()}
              </td>

              <td className="px-4 py-3">
                <ConfirmDialog
                  trigger={
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  }
                  title="Delete Feedback"
                  description="Are you sure you want to delete this feedback? This action cannot be undone."
                  onConfirm={() => handleDelete(feedback.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
