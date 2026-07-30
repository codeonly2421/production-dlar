"use client";

import { useState } from "react";

import { toast } from "sonner";

import { FeedbackCategory } from "@/generated/prisma/enums";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { createFeedback } from "../actions";

import RatingStars from "./rating-stars";

export default function FeedbackForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const [rating, setRating] = useState(0);

  const [recommendation, setRecommendation] = useState("");

  const [category, setCategory] = useState<FeedbackCategory | "">("");

  const [comment, setComment] = useState("");

  const [dontShowAgain, setDontShowAgain] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (rating === 0) {
      toast.error("Please select a rating.");
      return;
    }

    if (!recommendation) {
      toast.error("Please select whether you would recommend DLAR.");
      return;
    }

    if (!category) {
      toast.error("Please select an area for improvement.");
      return;
    }

    setLoading(true);

    const res = await createFeedback({
      rating,
      recommendation: recommendation === "yes",
      category,
      comment,
      dontShowAgain,
    });

    if (res.success) {
      onSuccess?.();

      setRating(0);
      setRecommendation("");
      setCategory("");
      setComment("");
      setDontShowAgain(false);
    } else {
      toast.error(res.message);
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label>How would you rate your experience?</Label>

        <RatingStars value={rating} onChange={setRating} />
      </div>

      <div className="space-y-3">
        <Label>Would you recommend DLAR?</Label>

        <RadioGroup value={recommendation} onValueChange={setRecommendation}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yes" id="recommend-yes" />
            <Label htmlFor="recommend-yes">Yes</Label>
          </div>

          <div className="flex items-center gap-2">
            <RadioGroupItem value="no" id="recommend-no" />
            <Label htmlFor="recommend-no">No</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label>Which area can we improve?</Label>

        <Select
          value={category}
          onValueChange={(value) => setCategory(value as FeedbackCategory)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an area" />
          </SelectTrigger>

          <SelectContent>
            {Object.values(FeedbackCategory).map((item) => (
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

      <div className="space-y-2">
        <Label>Additional comments (Optional)</Label>

        <Textarea
          rows={5}
          maxLength={500}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tell us how we can improve the system..."
        />

        <p className="text-right text-xs text-muted-foreground">
          {comment.length}/500
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="dont-show-feedback"
          checked={dontShowAgain}
          onCheckedChange={(checked) => setDontShowAgain(checked === true)}
        />

        <Label
          htmlFor="dont-show-feedback"
          className="cursor-pointer text-sm font-normal"
        >
          Don't show this feedback request again.
        </Label>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Submitting..." : "Submit Feedback"}
      </Button>
    </form>
  );
}
