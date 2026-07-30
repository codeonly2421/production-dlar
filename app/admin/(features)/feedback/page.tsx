import { getFeedbacks } from "./actions";

import FeedbackSummary from "./components/feedback-summary";
import FeedbackTable from "./components/feedback-table";

export default async function FeedbackPage() {
  const feedbacks = await getFeedbacks();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Feedback</h1>

        <p className="text-muted-foreground">
          Review customer feedback and improve DLAR system.
        </p>
      </div>

      <FeedbackSummary feedbacks={feedbacks} />

      <FeedbackTable feedbacks={feedbacks} />
    </div>
  );
}
