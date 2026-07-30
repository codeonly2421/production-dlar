export type FeedbackItem = {
  id: string;

  rating: number;

  recommendation: boolean;

  category: string;

  comment: string | null;

  createdAt: Date;

  user: {
    businessName: string;
    firstName: string;
    lastName: string;
    email: string;
  };
};
