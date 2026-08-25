import { NextResponse } from "next/server";
import { properties } from "@/data/properties";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const property = properties.find((p) => p.slug === params.slug);
  
  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }
  
  return NextResponse.json(property);
}
