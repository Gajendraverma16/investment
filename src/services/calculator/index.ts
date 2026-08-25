import { CalculatorInput, CalculatorResult } from "@/types";

export function calculateInvestment(input: CalculatorInput): CalculatorResult {
  const { totalInvestment, monthlyContribution, duration, annualReturn } = input;

  // Calculate total contributions
  const totalContributions = monthlyContribution * duration;

  // Calculate annual return amount (simple interest for illustration)
  // In production, this would use the actual business rules configured by admin
  const returnAmount = (totalContributions * annualReturn) / 100;

  // Calculate total value
  const totalValue = totalContributions + returnAmount;

  return {
    principal: totalInvestment,
    contributions: totalContributions,
    returnAmount,
    totalValue,
    duration,
    assumptions: [
      `Annual return rate: ${annualReturn}% p.a. as per applicable investment terms`,
      `Monthly contribution: ₹${monthlyContribution.toLocaleString("en-IN")}`,
      `Investment duration: ${duration} months`,
      "Illustrative calculation - actual returns may vary based on applicable terms",
    ],
  };
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function generateMonthlyBreakdown(input: CalculatorInput): Array<{
  month: number;
  contribution: number;
  cumulativeContribution: number;
}> {
  const breakdown = [];
  let cumulative = 0;

  for (let i = 1; i <= input.duration; i++) {
    cumulative += input.monthlyContribution;
    breakdown.push({
      month: i,
      contribution: input.monthlyContribution,
      cumulativeContribution: cumulative,
    });
  }

  return breakdown;
}
