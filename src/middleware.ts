import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Protected routes that require authentication
  const protectedPaths = ["/dashboard", "/admin"];
  const isProtectedPath = protectedPaths.some((protectedPath) =>
    path.startsWith(protectedPath)
  );
  
  // Admin routes that require admin role
  const adminPaths = ["/admin"];
  const isAdminPath = adminPaths.some((adminPath) =>
    path.startsWith(adminPath)
  );
  
  if (isProtectedPath) {
    const authCookie = request.cookies.get("auth");
    
    if (!authCookie) {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL("/login", request.url));
    }
    
    if (isAdminPath) {
      // Check admin role for admin routes
      try {
        const authData = JSON.parse(authCookie.value);
        if (authData.user?.role !== "admin") {
          // Redirect to dashboard if not admin
          return NextResponse.redirect(new URL("/dashboard", request.url));
        }
      } catch (error) {
        return NextResponse.redirect(new URL("/login", request.url));
      }
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
