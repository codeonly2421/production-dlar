import type { FeedbackCategory } from "@/generated/prisma/enums";

export interface FeedbackFormValues {
  rating: number;
  recommendation: boolean | null;
  category: FeedbackCategory | "";
  comment: string;
}

export interface FeedbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface RatingStarsProps {
  value: number;
  onChange: (rating: number) => void;
  max?: number;
}

export interface ThankYouProps {
  onClose: () => void;
}
