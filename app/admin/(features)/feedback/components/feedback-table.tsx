"use client";

import { Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

import { deleteFeedback } from "../actions";
import type { FeedbackItem } from "../types";
import { useState } from "react";

export default function FeedbackTable({
  feedbacks,
}: {
  feedbacks: FeedbackItem[];
}) {
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(
    null,
  );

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
    <>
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
                  <div className="font-medium">
                    {feedback.user.businessName}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    {feedback.user.email}
                  </div>
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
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

                <td className="max-w-xs px-4 py-3">
                  <p className="line-clamp-2 text-muted-foreground">
                    {feedback.comment || "-"}
                  </p>
                </td>

                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                  {new Date(feedback.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedFeedback(feedback)}
                      title="View feedback"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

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
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog
        open={!!selectedFeedback}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedFeedback(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Feedback Details</DialogTitle>
          </DialogHeader>

          {selectedFeedback && (
            <div className="space-y-5">
              <div>
                <p className="font-medium">
                  {selectedFeedback.user.businessName}
                </p>

                <p className="text-sm text-muted-foreground">
                  {selectedFeedback.user.email}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>

                  <div className="mt-1 text-lg">
                    <span className="text-yellow-500">
                      {"★".repeat(selectedFeedback.rating)}
                    </span>

                    <span className="text-muted-foreground">
                      {"☆".repeat(5 - selectedFeedback.rating)}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    Recommendation
                  </p>

                  <p className="mt-1 font-medium">
                    {selectedFeedback.recommendation ? "Yes" : "No"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Category</p>

                <p className="mt-1 font-medium">
                  {selectedFeedback.category
                    .replaceAll("_", " ")
                    .toLowerCase()
                    .replace(/\b\w/g, (char) => char.toUpperCase())}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Comment</p>

                <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border bg-muted/30 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6">
                    {selectedFeedback.comment || "No comment provided."}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Submitted</p>

                <p className="mt-1 text-sm">
                  {new Date(selectedFeedback.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
