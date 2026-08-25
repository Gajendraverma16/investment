import { NextResponse } from "next/server";
import { properties } from "@/data/properties";

export async function GET() {
  // In production, this would fetch from database
  // For now, return mock data
  return NextResponse.json(properties);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // In production, this would create a new property in database
  const newProperty = {
    id: String(properties.length + 1),
    ...body,
  };
  
  return NextResponse.json(newProperty, { status: 201 });
}
