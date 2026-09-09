"use client";

import { useState } from "react";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { Search, Filter, ArrowRight, Building2, X } from "lucide-react";

const F = "var(--font-inter)";

export default function PropertiesClient() {
  const [searchTerm, setSearchTerm]           = useState("");
  const [statusFilter, setStatusFilter]       = useState("all");
  const [investmentFilter, setInvestmentFilter] = useState("all");
  const [showFilters, setShowFilters]         = useState(false);

  const filtered = properties.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus  = statusFilter === "all" || p.status === statusFilter;
    const matchInv =
      investmentFilter === "all" ||
      (investmentFilter === "low"    && p.minInvestment < 1000000)  ||
      (investmentFilter === "medium" && p.minInvestment >= 1000000 && p.minInvestment < 2000000) ||
      (investmentFilter === "high"   && p.minInvestment >= 2000000);
    return matchSearch && matchStatus && matchInv;
  });

  const selectStyle: React.CSSProperties = {
    width: "100%",
    padding: "13px 16px",
    borderRadius: "10px",
    border: "1px solid #D4CFC4",
    background: "#FFFFFF",
    color: "#1A1A1A",
    fontFamily: F,
    fontSize: "14px",
    outline: "none",
    appearance: "none",
    cursor: "pointer",
  };

  const activeFilters =
    statusFilter !== "all" || investmentFilter !== "all" || searchTerm !== "";

  return (
    <main style={{ background: "#F8F4ED", color: "#1A1A1A" }}>

      {/* ── HERO ── */}
      <section
        style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)",
        }} />
        <div
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10"
          style={{ paddingTop: "clamp(96px,15vh,136px)", paddingBottom: "clamp(48px,6vw,80px)" }}
        >
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">
            Investment Opportunities
          </p>
          <h1 className="font-serif" style={{ fontSize: "clamp(30px,5vw,68px)", color: "#F8F4ED", letterSpacing: "-0.03em", lineHeight: "1.05", fontWeight: 700, marginBottom: "14px" }}>
            Curated Properties<br />
            <span style={{ color: "#C9A87A", fontStyle: "italic" }}>for Serious Investors.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.2vw,17px)", maxWidth: "500px", lineHeight: "1.7", fontFamily: F }}>
            Premium real estate investment opportunities in Indore. Verified projects with transparent terms and documented structures.
          </p>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* ── SEARCH + FILTERS BAR ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 20,
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid #E8E0D4",
        boxShadow: "0 2px 16px rgba(26,26,26,0.06)",
      }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16" style={{ paddingTop: "14px", paddingBottom: "14px" }}>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            {/* Search */}
            <div style={{ position: "relative", flex: 1 }}>
              <Search style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#9A9A9A", pointerEvents: "none" }} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search properties or locations…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                aria-label="Search properties"
                style={{
                  width: "100%",
                  paddingLeft: "42px",
                  paddingRight: "14px",
                  paddingTop: "12px",
                  paddingBottom: "12px",
                  borderRadius: "10px",
                  border: "1px solid #D4CFC4",
                  background: "#FFFFFF",
                  color: "#1A1A1A",
                  fontFamily: F,
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                  boxSizing: "border-box",
                  minHeight: "48px",
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.10)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            <div className="flex gap-3 items-center">
              {/* Filters toggle */}
              <button
                type="button"
                onClick={() => setShowFilters(f => !f)}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 18px",
                  borderRadius: "10px",
                  border: showFilters || activeFilters ? "1px solid rgba(139,115,85,0.40)" : "1px solid #D4CFC4",
                  background: showFilters || activeFilters ? "rgba(139,115,85,0.08)" : "#FFFFFF",
                  color: showFilters || activeFilters ? "#8B7355" : "#4A4A4A",
                  fontFamily: F,
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  minHeight: "48px",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                <Filter style={{ width: "15px", height: "15px" }} aria-hidden="true" />
                Filters
                {activeFilters && (
                  <span style={{
                    width: "8px", height: "8px", borderRadius: "50%",
                    background: "#8B7355",
                    display: "inline-block",
                  }} />
                )}
              </button>

              {/* Count */}
              <p style={{ color: "#9A9A9A", fontSize: "13px", fontFamily: F, fontWeight: 500, whiteSpace: "nowrap" }}>
                {filtered.length} {filtered.length === 1 ? "property" : "properties"}
              </p>
            </div>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div
              id="filter-panel"
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
              style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid #E8E0D4" }}
            >
              <div>
                <label htmlFor="statusFilter" style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#9A9A9A", marginBottom: "6px", fontFamily: F }}>
                  Status
                </label>
                <select id="statusFilter" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={selectStyle}>
                  <option value="all">All Status</option>
                  <option value="open">Open for Investment</option>
                  <option value="coming-soon">Coming Soon</option>
                  <option value="fully-invested">Fully Invested</option>
                  <option value="closed">Closed</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label htmlFor="investmentFilter" style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#9A9A9A", marginBottom: "6px", fontFamily: F }}>
                  Investment Range
                </label>
                <select id="investmentFilter" value={investmentFilter} onChange={e => setInvestmentFilter(e.target.value)} style={selectStyle}>
                  <option value="all">All Ranges</option>
                  <option value="low">Under ₹10 Lakh</option>
                  <option value="medium">₹10L – ₹20L</option>
                  <option value="high">₹20 Lakh+</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => { setSearchTerm(""); setStatusFilter("all"); setInvestmentFilter("all"); setShowFilters(false); }}
                  style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "1px solid #D4CFC4",
                    background: "#FFFFFF",
                    color: "#9A9A9A",
                    fontFamily: F,
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    minHeight: "48px",
                    justifyContent: "center",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#8B7355"; (e.currentTarget as HTMLElement).style.color = "#8B7355"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#D4CFC4"; (e.currentTarget as HTMLElement).style.color = "#9A9A9A"; }}
                >
                  <X style={{ width: "14px", height: "14px" }} aria-hidden="true" />
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── PROPERTY GRID ── */}
      <section style={{ paddingTop: "clamp(48px,7vw,80px)", paddingBottom: "clamp(48px,7vw,80px)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filtered.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", paddingTop: "clamp(48px,10vw,96px)", paddingBottom: "clamp(48px,10vw,96px)" }}>
              <div style={{ width: "72px", height: "72px", borderRadius: "18px", background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.16)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <Building2 style={{ width: "32px", height: "32px", color: "#8B7355" }} aria-hidden="true" />
              </div>
              <p style={{ color: "#6A6A6A", fontSize: "clamp(15px,1.5vw,18px)", fontFamily: F, fontWeight: 500, marginBottom: "20px" }}>
                No properties match your filters
              </p>
              <button
                type="button"
                onClick={() => { setSearchTerm(""); setStatusFilter("all"); setInvestmentFilter("all"); }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "#1A1A1A", color: "#F8F4ED",
                  padding: "13px 28px", borderRadius: "999px",
                  fontFamily: F, fontSize: "14px", fontWeight: 600,
                  border: "none", cursor: "pointer", minHeight: "48px",
                  transition: "opacity 0.2s ease",
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 text-center relative z-10" style={{ paddingTop: "clamp(64px,10vw,112px)", paddingBottom: "clamp(64px,10vw,112px)" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(26px,4.5vw,56px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.05", marginBottom: "14px" }}>
            Need Help Choosing?
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "clamp(14px,1.3vw,17px)", marginBottom: "36px", fontFamily: F, maxWidth: "440px", margin: "0 auto 36px", lineHeight: "1.7" }}>
            Use our calculator to understand potential returns or contact us for personalised guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/calculator"
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 w-full sm:w-auto"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, boxShadow: "0 6px 28px rgba(139,115,85,0.30)", minHeight: "52px", maxWidth: "220px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              Calculate Returns <ArrowRight style={{ width: "16px", height: "16px" }} />
            </Link>
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 font-medium rounded-full border transition-all duration-300 w-full sm:w-auto"
              style={{ borderColor: "rgba(248,244,237,0.22)", color: "rgba(248,244,237,0.80)", fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, minHeight: "52px", maxWidth: "180px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,244,237,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,244,237,0.38)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,244,237,0.22)"; }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
