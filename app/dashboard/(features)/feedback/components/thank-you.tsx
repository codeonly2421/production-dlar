"use client";

import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { ThankYouProps } from "../types";

export default function ThankYou({ onClose }: ThankYouProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <CheckCircle2 className="mb-4 h-14 w-14 text-green-600" />

      <h2 className="text-2xl font-semibold">Thank You!</h2>

      <p className="mt-3 max-w-sm text-sm text-muted-foreground">
        We sincerely appreciate your feedback. Your suggestions help us improve
        the DLAR System and provide a better experience for all our valued
        customers.
      </p>

      <Button className="mt-6" onClick={onClose}>
        Close
      </Button>
    </div>
  );
}
