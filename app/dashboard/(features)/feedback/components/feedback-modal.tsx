"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import FeedbackForm from "./feedback-form";

import type { FeedbackModalProps } from "../types";

export default function FeedbackModal({
  open,
  onOpenChange,
}: FeedbackModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-md">
        <DialogHeader>
          <DialogTitle>Help Us Improve DLAR</DialogTitle>

          <DialogDescription>
            We value your feedback. Your suggestions help us improve the system
            for all our valued customers.
          </DialogDescription>
        </DialogHeader>

        <FeedbackForm
          onSuccess={() => {
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
