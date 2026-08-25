import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;
  
  // In production, this would:
  // 1. Validate credentials against database
  // 2. Generate JWT token
  // 3. Return user data with token
  
  // Mock authentication
  if (email && password) {
    return NextResponse.json({
      success: true,
      user: {
        id: "1",
        email: email,
        name: "Investor User",
        kycStatus: "approved",
      },
      token: "mock-jwt-token",
    });
  }
  
  return NextResponse.json(
    { success: false, error: "Invalid credentials" },
    { status: 401 }
  );
}
