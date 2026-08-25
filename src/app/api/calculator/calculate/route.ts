import { NextResponse } from "next/server";
import { calculateInvestment } from "@/services/calculator";
import { CalculatorInput } from "@/types";

export async function POST(request: Request) {
  const body = await request.json();
  
  try {
    const result = calculateInvestment(body as CalculatorInput);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Calculation failed" },
      { status: 400 }
    );
  }
}
