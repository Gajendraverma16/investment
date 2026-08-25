import { NextResponse } from "next/server";
import { investmentPlans } from "@/data/investmentPlans";

export async function GET() {
  // In production, this would fetch from database
  return NextResponse.json(investmentPlans);
}
