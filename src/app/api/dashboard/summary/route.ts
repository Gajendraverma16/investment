import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // In production, this would fetch user's dashboard summary from database
  // based on authentication token
  
  const mockSummary = {
    totalInvested: 2500000,
    activeInvestments: 3,
    portfolioValue: 2875000,
    returns: 375000,
    nextPayment: 100000,
    nextPaymentDate: "2024-09-01",
  };
  
  return NextResponse.json(mockSummary);
}
