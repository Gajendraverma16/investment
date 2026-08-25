import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, phone, subject, message } = body;
  
  // In production, this would:
  // 1. Validate input
  // 2. Send email to support team
  // 3. Store contact request in database
  // 4. Send confirmation email to user
  
  // Mock contact submission
  if (name && email && message) {
    return NextResponse.json({
      success: true,
      message: "Thank you for your message. We'll get back to you soon.",
    });
  }
  
  return NextResponse.json(
    { success: false, error: "Invalid input" },
    { status: 400 }
  );
}
