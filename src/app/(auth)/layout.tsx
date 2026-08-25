import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DNA Investment — Sign In",
};

// No Navbar or Footer — just render children directly
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
