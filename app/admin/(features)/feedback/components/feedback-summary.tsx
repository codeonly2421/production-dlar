import type { FeedbackItem } from "../types";

export default function FeedbackSummary({
  feedbacks,
}: {
  feedbacks: FeedbackItem[];
}) {
  const total = feedbacks.length;

  const averageRating =
    total === 0
      ? "0.0"
      : (
          feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0) / total
        ).toFixed(1);

  const recommendationRate =
    total === 0
      ? 0
      : Math.round(
          (feedbacks.filter((feedback) => feedback.recommendation).length /
            total) *
            100,
        );

  const cards = [
    {
      title: "Total Feedback",
      value: total,
    },
    {
      title: "Average Rating",
      value: `${averageRating} / 5`,
    },
    {
      title: "Recommendation Rate",
      value: `${recommendationRate}%`,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border bg-card p-5 shadow-sm"
        >
          <p className="text-sm text-muted-foreground">{card.title}</p>

          <h2 className="mt-2 text-3xl font-bold">{card.value}</h2>
        </div>
      ))}
    </div>
  );
}
