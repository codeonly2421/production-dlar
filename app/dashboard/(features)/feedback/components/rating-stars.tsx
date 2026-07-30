"use client";

import { useState } from "react";
import { Star } from "lucide-react";

import type { RatingStarsProps } from "../types";

export default function RatingStars({
  value,
  onChange,
  max = 5,
}: RatingStarsProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="flex items-center gap-1"
      onMouseLeave={() => setHovered(null)}
    >
      {Array.from({ length: max }, (_, index) => {
        const rating = index + 1;

        const filled = hovered !== null ? rating <= hovered : rating <= value;

        return (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            onMouseEnter={() => setHovered(rating)}
            className="rounded-md p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label={`Rate ${rating} out of ${max} stars`}
          >
            <Star
              fill={filled ? "#FBBF24" : "none"}
              color={filled ? "#FBBF24" : "#9CA3AF"}
              strokeWidth={2}
              className="h-8 w-8 transition-all duration-200"
            />
          </button>
        );
      })}
    </div>
  );
}
