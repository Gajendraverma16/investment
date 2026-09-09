import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Building, TrendingUp, Shield, Target, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "About DNA Investment | Real Estate Investment Platform in Indore",
  description:
    "Learn about DNA Investment — a technology-first real estate investment platform based in Indore, Madhya Pradesh. Transparent plans, verified assets and structured returns.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DNA Investment | Real Estate Investment Platform in Indore",
    description:
      "DNA Investment is a structured real estate investment platform in Indore, connecting investors with verified property opportunities.",
    url: "/about",
    type: "website",
  },
};

const F = { inter: "var(--font-inter)" };
const hero = { background: "#0A0807", position: "relative" as const, overflow: "hidden" as const };
const glow = { background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" };
const divider = { height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" };

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

      {/* ── HERO ── */}
      <section style={hero}>
        <div className="absolute inset-0 pointer-events-none" style={glow} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10"
          style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">About Us</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(30px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "16px" }}>
            About<br /><span style={{ color: "#C9A87A", fontStyle: "italic" }}>DNA Investment.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.3vw,17px)", maxWidth: "520px", lineHeight: "1.75", fontFamily: F.inter }}>
            A technology-first Investment platform designed to provide structured, transparent investment opportunities.
          </p>
        </div>
        <div style={divider} />
      </section>

      {/* ── MISSION & VISION ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
          style={{ paddingTop: "clamp(48px, 7vw, 100px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { Icon: Target, title: "Our Mission", desc: "To democratize Investment by providing structured, transparent, and technology-driven investment opportunities accessible to a wider range of investors." },
              { Icon: Eye,    title: "Our Vision",  desc: "To become India's leading technology-powered Investment platform, known for transparency, trust, and innovative investment solutions." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "20px", padding: "clamp(22px,3vw,36px) clamp(20px,3vw,32px)" }}>
                <div style={{ width: "52px", height: "52px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.22)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                  <Icon style={{ width: "24px", height: "24px", color: "#8B7355" }} />
                </div>
                <h2 className="font-serif" style={{ color: "#1A1A1A", fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "12px" }}>{title}</h2>
                <p style={{ color: "#5A5A5A", fontSize: "15px", lineHeight: "1.8", fontFamily: F.inter }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
          style={{ paddingTop: "clamp(48px, 7vw, 100px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 60px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">What We Do</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>
              Structured Investment opportunities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { Icon: Building,   title: "Real Assets",      desc: "Opportunities connected to verified Colony projects" },
              { Icon: TrendingUp, title: "Structured Plans",  desc: "Multiple investment models for different preferences" },
              { Icon: Shield,     title: "Transparency",      desc: "Clear terms and documentation for every investment" },
              { Icon: Building,   title: "Technology",        desc: "Digital platform for seamless investment experience" },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "24px 20px" }}>
                <div style={{ width: "44px", height: "44px", background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.18)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                  <Icon style={{ width: "20px", height: "20px", color: "#8B7355" }} />
                </div>
                <h3 style={{ color: "#1A1A1A", fontSize: "15px", fontWeight: 700, fontFamily: F.inter, marginBottom: "6px" }}>{title}</h3>
                <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F.inter, lineHeight: "1.7" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DNA ECOSYSTEM ── */}
      <section style={{ background: "#0F0F0F" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
          style={{ paddingTop: "clamp(48px, 7vw, 100px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div className="text-center" style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Ecosystem</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700 }}>The DNA Ecosystem</h2>
            <p style={{ color: "rgba(248,244,237,0.40)", fontSize: "15px", fontFamily: F.inter, marginTop: "12px" }}>Part of a broader technology and financial ecosystem.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { Icon: Building,   title: "DNA Fintech",   sub: "Parent technology ecosystem", desc: "Digital infrastructure and innovation backbone for the DNA ecosystem.", featured: false },
              { Icon: TrendingUp, title: "DNA Investment", sub: "Investment platform",  desc: "Connects investors with structured opportunities through a digital platform.", featured: true  },
              { Icon: Shield,     title: "DNA Finserv",   sub: "Financial partner",           desc: "Provides financial support and services to enhance the investment experience.", featured: false },
            ].map(({ Icon, title, sub, desc, featured }) => (
              <div key={title} style={{ background: featured ? "#1A1A1A" : "rgba(255,255,255,0.04)", border: featured ? "none" : "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "32px 28px", textAlign: "center" }}>
                <div style={{ width: "52px", height: "52px", background: featured ? "rgba(201,168,122,0.15)" : "rgba(139,115,85,0.10)", border: `1px solid ${featured ? "rgba(201,168,122,0.25)" : "rgba(139,115,85,0.18)"}`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <Icon style={{ width: "22px", height: "22px", color: featured ? "#C9A87A" : "#8B7355" }} />
                </div>
                <h3 className="font-serif" style={{ color: "#F8F4ED", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "6px" }}>{title}</h3>
                <p style={{ color: featured ? "rgba(201,168,122,0.60)" : "rgba(248,244,237,0.35)", fontSize: "10px", letterSpacing: "0.14em", fontFamily: F.inter, fontWeight: 700, marginBottom: "12px" }} className="uppercase">{sub}</p>
                <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "13px", fontFamily: F.inter, lineHeight: "1.7" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR FOCUS ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
          style={{ paddingTop: "clamp(48px, 7vw, 100px)", paddingBottom: "clamp(48px, 7vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 60px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Our Focus</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>Designed for the Indian market.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            {[
              { title: "Investment",                desc: "Real estate-backed opportunities with tangible assets and growth potential." },
              { title: "Technology-First Approach",  desc: "Modern platform for a seamless digital experience from discovery to tracking." },
              { title: "Indian Market Focus",        desc: "Tailored for Indian regulations, market dynamics, and investor preferences." },
              { title: "Structured Opportunities",  desc: "Clear investment models with defined terms, documentation, and exit mechanisms." },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-4" style={{ padding: "20px", background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "14px" }}>
                <CheckCircle style={{ width: "18px", height: "18px", color: "#5A8A5A", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <h3 style={{ color: "#1A1A1A", fontSize: "15px", fontWeight: 700, fontFamily: F.inter, marginBottom: "4px" }}>{title}</h3>
                  <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F.inter, lineHeight: "1.7" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center relative z-10"
          style={{ paddingTop: "clamp(80px, 12vw, 140px)", paddingBottom: "clamp(80px, 12vw, 140px)" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.0", marginBottom: "20px" }}>
            Start Your Investment Journey
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "17px", fontFamily: F.inter, maxWidth: "480px", margin: "0 auto 40px" }}>
            Explore our investment plans and find the right opportunity for you.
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
