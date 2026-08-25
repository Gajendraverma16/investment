"use client";

import { useState } from "react";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { Search, Filter, ArrowRight, Building2 } from "lucide-react";

export default function PropertiesClient() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [investmentFilter, setInvestmentFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = properties.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus =
      statusFilter === "all" || p.status === statusFilter;
    const matchInv =
      investmentFilter === "all" ||
      (investmentFilter === "low" && p.minInvestment < 1000000) ||
      (investmentFilter === "medium" &&
        p.minInvestment >= 1000000 &&
        p.minInvestment < 2000000) ||
      (investmentFilter === "high" && p.minInvestment >= 2000000);
    return matchSearch && matchStatus && matchInv;
  });

  const selectCls =
    "w-full px-4 sm:px-5 py-3 rounded-xl border border-border bg-white text-text-dark focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 transition-all duration-200 text-sm";

  return (
    <main className="bg-ivory text-text-dark">
      {/* Hero */}
      <section
        className="bg-obsidian relative overflow-hidden"
        style={{
          paddingTop: "clamp(100px,16vh,140px)",
          paddingBottom: "clamp(48px,6vw,80px)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle at top right, rgba(201,164,92,.1) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 relative z-10">
          <p className="text-champagne text-xs font-bold tracking-[0.2em] uppercase mb-4 sm:mb-5">
            Investment Opportunities
          </p>
          <h1
            className="font-serif font-bold leading-tight text-white mb-4 sm:mb-6"
            style={{ fontSize: "clamp(1.75rem,5vw,4rem)" }}
          >
            Opportunities Worth Exploring
          </h1>
          <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            Premium real estate investment opportunities in Indore and across
            India. Verified projects with transparent terms and documented
            structures.
          </p>
        </div>
      </section>

      {/* Search + Filters */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-stone shadow-soft">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 sm:w-5 sm:h-5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search properties or locations…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search properties"
                className="w-full pl-11 sm:pl-12 pr-4 py-3 rounded-xl border border-border bg-white text-text-dark placeholder-text-muted/60 focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 text-sm transition-all duration-200"
              />
            </div>
            <div className="flex gap-3 items-center">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl border border-stone bg-white text-text-dark hover:border-champagne hover:text-champagne text-sm font-semibold transition-all duration-200"
                aria-expanded={showFilters}
                aria-controls="filter-panel"
                style={{ minHeight: "44px" }}
              >
                <Filter className="w-4 h-4" aria-hidden="true" />
                Filters
              </button>
              <p className="text-text-muted text-sm font-medium whitespace-nowrap">
                {filtered.length} found
              </p>
            </div>
          </div>

          {showFilters && (
            <div
              id="filter-panel"
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-stone"
            >
              <div>
                <label
                  htmlFor="statusFilter"
                  className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                >
                  Status
                </label>
                <select
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={selectCls}
                >
                  <option value="all">All Status</option>
                  <option value="open">Open for Investment</option>
                  <option value="coming-soon">Coming Soon</option>
                  <option value="fully-invested">Fully Invested</option>
                  <option value="closed">Closed</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="investmentFilter"
                  className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                >
                  Investment Range
                </label>
                <select
                  id="investmentFilter"
                  value={investmentFilter}
                  onChange={(e) => setInvestmentFilter(e.target.value)}
                  className={selectCls}
                >
                  <option value="all">All Ranges</option>
                  <option value="low">Under ₹10 Lakh</option>
                  <option value="medium">₹10L – ₹20L</option>
                  <option value="high">₹20 Lakh+</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setInvestmentFilter("all");
                  }}
                  className="w-full px-5 py-3 rounded-xl border border-stone text-text-muted hover:text-text-dark hover:border-champagne text-sm font-semibold transition-all duration-200"
                  style={{ minHeight: "44px" }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 sm:py-24">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mx-auto mb-6">
                <Building2
                  className="w-8 h-8 sm:w-10 sm:h-10 text-champagne"
                  aria-hidden="true"
                />
              </div>
              <p className="text-text-muted text-lg sm:text-xl mb-6 font-medium">
                No properties match your filters
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setInvestmentFilter("all");
                }}
                className="inline-flex items-center gap-2 bg-obsidian text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-midnight transition-all duration-200"
                style={{ minHeight: "48px" }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 md:py-32 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(201,164,92,.15) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 text-center relative z-10">
          <h2
            className="font-serif font-bold text-white mb-4 sm:mb-6 leading-tight"
            style={{ fontSize: "clamp(1.75rem,5vw,3.5rem)" }}
          >
            Need Help Choosing?
          </h2>
          <p className="text-white/70 text-base sm:text-lg md:text-xl mb-10 sm:mb-12 max-w-2xl mx-auto">
            Use our calculator to understand potential returns or contact us for
            personalised guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/calculator"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-gold text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-semibold transition-all duration-300 hover:opacity-90 hover:scale-[1.02] shadow-gold"
              style={{ minHeight: "52px" }}
            >
              Calculate Returns
              <ArrowRight
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 border border-white/25 text-white font-semibold text-sm px-8 sm:px-10 py-4 sm:py-5 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all"
              style={{ minHeight: "52px" }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
