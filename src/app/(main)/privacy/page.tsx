import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | DNA Investment",
  description: "Read DNA Investment's privacy policy. Learn how we collect, use, and protect your personal information for real estate investment services in Indore.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | DNA Investment",
    description: "DNA Investment's privacy policy for real estate investment services in Indore.",
    url: "/privacy",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | DNA Investment",
    description: "Learn how DNA Investment protects your personal information.",
  },
};

const F = "var(--font-inter)";
const sections = [
  { title: "1. Information Collection", body: "DNA Investment collects information you provide directly — name, contact details, and investment-related data — as well as information gathered automatically through platform usage." },
  { title: "2. Use of Information",     body: "We use collected information to provide and improve our services, process investment applications, communicate with you, and comply with legal obligations." },
  { title: "3. Information Sharing",    body: "We do not sell your personal information. We may share data with service providers who assist in operating our platform, with DNA Finserv for financial services, and as required by law." },
  { title: "4. Data Security",          body: "We implement industry-standard security measures to protect your information. No transmission over the internet is completely secure, however." },
  { title: "5. Your Rights",            body: "You have the right to access, correct, or update your personal information and may request deletion subject to applicable laws." },
  { title: "6. Cookies",               body: "We use cookies and similar technologies to improve user experience and analyse platform usage. You can control cookie settings through your browser." },
  { title: "7. Policy Changes",         body: "We may update this privacy policy periodically. We will notify users of significant changes by posting the new policy on this page." },
  { title: "8. Contact",               body: "For privacy-related inquiries, please contact us through our contact page." },
];

export default function PrivacyPage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10" style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">Legal</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(28px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700 }}>Privacy Policy</h1>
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
              Privacy questions? Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
