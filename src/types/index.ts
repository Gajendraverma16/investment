export interface InvestmentPlan {
  id: string;
  name: string;
  slug: string;
  description: string;
  keyBenefit: string;
  details: string;
  paymentMethod: string;
  duration: string;
  returnTerms: string;
  minInvestment: number;
  example?: {
    principal: number;
    returnRate: number;
    returnAmount: number;
    total: number;
  };
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  location: string;
  image: string;
  projectType: string;
  minInvestment: number;
  availableInvestment: number;
  duration: string;
  investmentModels: string[];
  status: "open" | "coming-soon" | "fully-invested" | "closed" | "completed";
  projectValue?: number;
  description?: string;
}

export interface CalculatorInput {
  totalInvestment: number;
  monthlyContribution: number;
  duration: number;
  plan: string;
  annualReturn: number;
}

export interface CalculatorResult {
  principal: number;
  contributions: number;
  returnAmount: number;
  totalValue: number;
  duration: number;
  assumptions: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  kycStatus: "pending" | "submitted" | "approved" | "rejected";
}

export interface Investment {
  id: string;
  userId: string;
  propertyId: string;
  planId: string;
  amount: number;
  status: "pending" | "active" | "completed" | "cancelled";
  startDate: Date;
  endDate: Date;
  returns?: number;
}
