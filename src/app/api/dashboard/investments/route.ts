import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // In production, this would fetch user's investments from database
  // based on authentication token
  
  const mockInvestments = [
    {
      id: "1",
      name: "Premium Residential Complex",
      location: "South Mumbai",
      amount: 1000000,
      plan: "Direct Cash",
      status: "Active",
      startDate: "2024-01-15",
      endDate: "2025-01-15",
      returns: 200000,
    },
    {
      id: "2",
      name: "Commercial Office Space",
      location: "Whitefield, Bangalore",
      amount: 1000000,
      plan: "EMI Investment",
      status: "Active",
      startDate: "2024-02-01",
      endDate: "2026-02-01",
      returns: 150000,
    },
  ];
  
  return NextResponse.json(mockInvestments);
}
