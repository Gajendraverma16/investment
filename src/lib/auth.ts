// Authentication utilities

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "investor" | "admin" | "manager";
  kycStatus: "pending" | "submitted" | "approved" | "rejected";
}

export interface AuthToken {
  token: string;
  user: AuthUser;
  expiresAt: number;
}

export function setAuthToken(token: string, user: AuthUser): void {
  if (typeof window !== "undefined") {
    const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
    const authData: AuthToken = { token, user, expiresAt };
    localStorage.setItem("auth", JSON.stringify(authData));
  }
}

export function getAuthToken(): AuthToken | null {
  if (typeof window !== "undefined") {
    const authData = localStorage.getItem("auth");
    if (authData) {
      const parsed: AuthToken = JSON.parse(authData);
      if (parsed.expiresAt > Date.now()) {
        return parsed;
      }
      // Token expired
      localStorage.removeItem("auth");
    }
  }
  return null;
}

export function clearAuthToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth");
  }
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

export function hasRole(role: "investor" | "admin" | "manager"): boolean {
  const auth = getAuthToken();
  return auth?.user.role === role;
}

export function isAdmin(): boolean {
  return hasRole("admin");
}

export function isInvestor(): boolean {
  return hasRole("investor");
}
