export type Tax = {
  id: string;
  date: string;
  taxType: string;
  amount: number;
  userId: string;
  user: {
    id: string;
    businessName: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
};

export type TaxUser = {
  id: string;
  businessName: string;
  firstName: string;
  lastName: string;
};

export type CreateTaxInput = {
  date: string;
  taxType: string;
  amount: number;
  userId: string;
};
