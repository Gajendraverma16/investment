import type { Metadata } from "next";
import Link from "next/link";
import { Building, Shield, FileText, Users, Phone, Mail, CheckCircle, TrendingUp, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "DNA Finserv | Financial Partner of DNA Investment",
  description:
    "DNA Finserv is the registered financial services partner of DNA Investment, providing documentation support, payment processing and regulatory compliance for real estate investments in Indore.",
  alternates: { canonical: "/dna-finserv" },
  openGraph: {
    title: "DNA Finserv | Financial Partner of DNA Investment",
    description:
      "DNA Finserv supports every DNA Investment transaction with financial services, documentation and compliance.",
    url: "/dna-finserv",
    type: "website",
  },
};

const F = { inter: "var(--font-inter)" };

export default function DNAFinservPage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

      {/* ── HERO ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10" style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">DNA Finserv</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(30px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "16px" }}>
            DNA Finserv —<br />
            <span style={{ color: "#C9A87A", fontStyle: "italic" }}>Our Financial Partner.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.3vw,17px)", maxWidth: "520px", lineHeight: "1.75", fontFamily: F.inter }}>
            The financial services arm within the DNA ecosystem, providing comprehensive support for every investment.
          </p>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* ── PARTNERSHIP OVERVIEW — split dark/light ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16" style={{ paddingTop: "clamp(48px, 7vw, 100px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div className="text-center" style={{ marginBottom: "clamp(32px, 4vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Partnership</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>Clear Separation of Roles</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

            {/* DNA Investment card — dark */}
            <div style={{ background: "#1A1A1A", borderRadius: "20px", padding: "clamp(24px,3.5vw,36px) clamp(20px,3vw,32px)" }}>
              <div className="flex items-center gap-4" style={{ marginBottom: "28px" }}>
                <div style={{ width: "52px", height: "52px", background: "rgba(201,168,122,0.15)", border: "1px solid rgba(201,168,122,0.25)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Building style={{ width: "22px", height: "22px", color: "#C9A87A" }} />
                </div>
                <h3 className="font-serif" style={{ color: "#F8F4ED", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em" }}>DNA Investment</h3>
              </div>
              <p style={{ color: "rgba(201,168,122,0.70)", fontSize: "10px", letterSpacing: "0.20em", fontWeight: 700, fontFamily: F.inter, marginBottom: "20px" }} className="uppercase">Responsibilities</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {["Investment platform", "Opportunity sourcing and curation", "Investor relationship management", "Digital platform and technology", "Investment plan structuring"].map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle style={{ width: "14px", height: "14px", color: "#7AB87A", flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ color: "rgba(248,244,237,0.65)", fontSize: "14px", fontFamily: F.inter, lineHeight: "1.6" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DNA Finserv card — ivory bordered */}
            <div style={{ background: "#F8F4ED", border: "1.5px solid rgba(139,115,85,0.30)", borderRadius: "20px", padding: "clamp(24px,3.5vw,36px) clamp(20px,3vw,32px)" }}>
              <div className="flex items-center gap-4" style={{ marginBottom: "28px" }}>
                <div style={{ width: "52px", height: "52px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.22)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield style={{ width: "22px", height: "22px", color: "#8B7355" }} />
                </div>
                <h3 className="font-serif" style={{ color: "#1A1A1A", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em" }}>DNA Finserv</h3>
              </div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.20em", fontWeight: 700, fontFamily: F.inter, marginBottom: "20px" }} className="uppercase">Responsibilities</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {["Financial support and services", "Payment processing and management", "Financial documentation assistance", "Customer financial guidance", "Regulatory compliance support"].map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle style={{ width: "14px", height: "14px", color: "#8B7355", flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ color: "#4A4A4A", fontSize: "14px", fontFamily: F.inter, lineHeight: "1.6" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(64px, 8vw, 100px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Services</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>Comprehensive Financial Support</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { Icon: FileText, title: "Documentation Support", desc: "Assistance with financial documentation, KYC, and investment paperwork." },
              { Icon: Shield,   title: "Payment Processing",    desc: "Secure and efficient payment processing for investments and returns." },
              { Icon: Users,    title: "Financial Guidance",    desc: "Expert guidance on financial aspects of investment decisions." },
              { Icon: Phone,    title: "Customer Support",      desc: "Dedicated support for financial queries throughout the process." },
              { Icon: Building, title: "Ecosystem Integration", desc: "Seamless integration with DNA Fintech and DNA Investment." },
              { Icon: FileText, title: "Compliance Support",    desc: "Support for regulatory compliance and financial reporting." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "24px 22px" }}>
                <div style={{ width: "44px", height: "44px", background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.18)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                  <Icon style={{ width: "20px", height: "20px", color: "#8B7355" }} />
                </div>
                <h3 style={{ color: "#1A1A1A", fontSize: "15px", fontWeight: 700, fontFamily: F.inter, marginBottom: "6px", letterSpacing: "-0.01em" }}>{title}</h3>
                <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F.inter, lineHeight: "1.7" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPORTANT NOTE ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingBottom: "clamp(48px, 6vw, 80px)", paddingTop: "0" }}>
          <div style={{ background: "rgba(139,115,85,0.06)", border: "1px solid rgba(139,115,85,0.20)", borderRadius: "16px", padding: "28px 28px 24px", maxWidth: "800px" }}>
            <h3 style={{ color: "#7A5C38", fontSize: "14px", fontWeight: 700, fontFamily: F.inter, marginBottom: "12px" }}>Important Note</h3>
            <p style={{ color: "#7A5C38", fontSize: "14px", fontFamily: F.inter, lineHeight: "1.75", marginBottom: "8px" }}>
              DNA Finserv acts as the financial partner within the DNA ecosystem. Specific roles and services may vary based on applicable agreements and regulatory requirements.
            </p>
            <p style={{ color: "rgba(122,92,56,0.65)", fontSize: "12px", fontFamily: F.inter, lineHeight: "1.7" }}>
              <span style={{ fontWeight: 600 }}>Disclaimer:</span> DNA Finserv does not guarantee investments unless explicitly stated in legally binding documentation. All investments are subject to the terms of applicable agreements.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <div className="text-center" style={{ marginBottom: "32px" }}>
            <h2 className="font-serif" style={{ fontSize: "clamp(26px, 3vw, 40px)", color: "#1A1A1A", letterSpacing: "-0.03em", fontWeight: 700, marginBottom: "8px" }}>Get in Touch</h2>
            <p style={{ color: "#6B6B6B", fontSize: "15px", fontFamily: F.inter }}>Questions about DNA Finserv services?</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8">
            {[
              { Icon: Phone, title: "Phone", info: "+91 XXXXX XXXXX" },
              { Icon: Mail,  title: "Email", info: "finserv@dnainvestment.com" },
            ].map(({ Icon, title, info }) => (
              <div key={title} className="flex gap-4 items-center" style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "14px", padding: "20px" }}>
                <div style={{ width: "44px", height: "44px", background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.18)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon style={{ width: "18px", height: "18px", color: "#8B7355" }} />
                </div>
                <div>
                  <p style={{ color: "#1A1A1A", fontSize: "14px", fontWeight: 600, fontFamily: F.inter }}>{title}</p>
                  <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F.inter }}>{info}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 font-semibold rounded-full transition-all hover:scale-[1.02]"
              style={{ background: "#1A1A1A", color: "#FFFFFF", fontSize: "14px", padding: "13px 28px", fontFamily: F.inter }}>
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center relative z-10" style={{ paddingTop: "clamp(80px, 12vw, 140px)", paddingBottom: "clamp(80px, 12vw, 140px)" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.0", marginBottom: "20px" }}>
            Explore Investment Opportunities
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "17px", fontFamily: F.inter, maxWidth: "480px", margin: "0 auto 40px" }}>
            Structured investments with DNA Investment, supported by DNA Finserv.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/investment-plans" className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter, boxShadow: "0 6px 28px rgba(139,115,85,0.30)" }}>
              View Investment Plans <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/properties" className="inline-flex items-center justify-center gap-2 font-medium rounded-full border transition-all duration-300 hover:bg-white/10"
              style={{ borderColor: "rgba(248,244,237,0.20)", color: "rgba(248,244,237,0.80)", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter }}>
              Explore Properties
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
