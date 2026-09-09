import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";

const F = "var(--font-inter)";

const sections = [
  { title: "General Disclaimer",     body: "Information on the DNA Investment platform is for general informational purposes only. All investment opportunities, returns, and projections are illustrative unless explicitly stated in legal documentation." },
  { title: "Investment Risks",       body: "All investments carry risks, including risk of loss of principal. Investments are subject to market risks, regulatory changes, and other factors that may affect performance." },
  { title: "No Guaranteed Returns",  body: "Unless explicitly guaranteed in legally binding documentation, returns are not guaranteed. Return rates shown are as per applicable investment terms and subject to actual business performance." },
  { title: "Not Financial Advice",   body: "Content on this platform does not constitute financial advice. Please consult a qualified financial advisor before making any investment decisions." },
  { title: "Accuracy of Information", body: "While we strive to provide accurate and up-to-date information, we make no representations about completeness, accuracy, or reliability of any information on the platform." },
  { title: "Legal Compliance",       body: "All investments are subject to applicable laws and regulations. Investors should ensure compliance with all relevant legal requirements before investing." },
  { title: "Third-Party Links",      body: "Our platform may contain links to third-party websites. We are not responsible for the content or practices of these third-party sites." },
];

export default function DisclaimerPage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

      {/* Hero */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10" style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">Legal</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(28px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700 }}>
            Disclaimer
          </h1>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* Content */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8" style={{ paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>

          {/* Warning */}
          <div className="flex gap-4" style={{ background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.20)", borderRadius: "14px", padding: "20px", marginBottom: "48px" }}>
            <AlertTriangle style={{ width: "18px", height: "18px", color: "#8B7355", flexShrink: 0, marginTop: "2px" }} />
            <p style={{ color: "#7A5C38", fontSize: "14px", fontFamily: F, lineHeight: "1.7" }}>
              Please read this disclaimer carefully before using the DNA Investment platform or making any investment decisions.
            </p>
          </div>

          {/* Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {sections.map(({ title, body }) => (
              <div key={title} style={{ paddingBottom: "36px", borderBottom: "1px solid #E8E0D4" }}>
                <h2 className="font-serif" style={{ color: "#1A1A1A", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "10px" }}>{title}</h2>
                <p style={{ color: "#5A5A5A", fontSize: "15px", fontFamily: F, lineHeight: "1.8" }}>{body}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "40px" }}>
            <Link href="/contact" className="inline-flex items-center gap-2 font-semibold transition-colors"
              style={{ color: "#8B7355", fontSize: "14px", fontFamily: F }}>
              Have questions? Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
