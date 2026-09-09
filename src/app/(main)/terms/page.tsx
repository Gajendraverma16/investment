import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | DNA Investment",
  description: "Read DNA Investment's terms of service. Understand the terms and conditions for using our real estate investment platform in Indore.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | DNA Investment",
    description: "DNA Investment's terms of service for real estate investment platform in Indore.",
    url: "/terms",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | DNA Investment",
    description: "Read the terms and conditions for using DNA Investment platform.",
  },
};

const F = "var(--font-inter)";
const sections = [
  { title: "1. Acceptance of Terms",    body: "By accessing and using the DNA Investment platform, you accept and agree to be bound by these Terms of Service." },
  { title: "2. Investment Disclaimer",  body: "All investments are subject to risks. Past performance is not indicative of future results. Information on this platform is for informational purposes only and should not be considered financial advice." },
  { title: "3. User Responsibilities",  body: "Users are responsible for maintaining the confidentiality of their account and for all activities that occur under it. Notify us immediately of any unauthorised use." },
  { title: "4. Investment Terms",       body: "Specific investment terms, conditions, and returns are governed by individual investment agreements. Review all documentation carefully before investing." },
  { title: "5. Privacy Policy",        body: "Your use of our platform is also governed by our Privacy Policy, which describes how we collect, use, and protect your personal information." },
  { title: "6. Limitation of Liability", body: "DNA Investment shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform or any investment made through it." },
  { title: "7. Modifications",         body: "DNA Investment reserves the right to modify these terms at any time. Continued use after modifications constitutes acceptance of the updated terms." },
  { title: "8. Contact",               body: "For questions about these Terms of Service, please contact us through our contact page." },
];

export default function TermsPage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10" style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">Legal</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(28px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700 }}>Terms of Service</h1>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>
      <section>
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8" style={{ paddingTop: "clamp(36px, 5vw, 64px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "12px", padding: "16px 20px", marginBottom: "40px" }}>
            <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F }}><span style={{ fontWeight: 700, color: "#1A1A1A" }}>Last Updated:</span> {new Date().toLocaleDateString("en-IN")}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {sections.map(({ title, body }) => (
              <div key={title} style={{ paddingBottom: "36px", borderBottom: "1px solid #E8E0D4" }}>
                <h2 className="font-serif" style={{ color: "#1A1A1A", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "10px" }}>{title}</h2>
                <p style={{ color: "#5A5A5A", fontSize: "15px", fontFamily: F, lineHeight: "1.8" }}>{body}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "40px" }}>
            <Link href="/contact" className="inline-flex items-center gap-2 font-semibold transition-colors" style={{ color: "#8B7355", fontSize: "14px", fontFamily: F }}>
              Have questions? Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
