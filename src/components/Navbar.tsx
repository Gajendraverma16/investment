"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks: { href: string; label: string; external?: boolean }[] = [
  { href: "/",                label: "Home"             },
  { href: "/investment-plans", label: "Investment Plans" },
  { href: "/calculator",      label: "Calculator"       },
  { href: "/properties",      label: "Properties"       },
  { href: "/why-dna",         label: "Why DNA"          },
  { href: "https://www.dnafinservs.com/", label: "DNA Finserv", external: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── FLOATING CAPSULE NAV ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center"
        style={{ paddingTop: "20px", pointerEvents: "none" }}
      >
        <nav
          className="flex items-center justify-between transition-all duration-500"
          style={{
            pointerEvents: "auto",
            /* Capsule shape */
            borderRadius: "999px",
            height: "52px",
            padding: "0 8px 0 20px",
            width: "min(1120px, calc(100vw - 40px))",
            /* Glass mirror effect */
            background: scrolled
              ? "rgba(12, 10, 9, 0.82)"
              : "rgba(12, 10, 9, 0.62)",
            backdropFilter: "blur(32px) saturate(180%)",
            WebkitBackdropFilter: "blur(32px) saturate(180%)",
            /* Mirror highlight on top edge */
            border: "1px solid rgba(255,255,255,0.13)",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            /* Soft shadow */
            boxShadow: scrolled
              ? "0 8px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.10)"
              : "0 4px 32px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 mr-6">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)" }}
            >
              <span style={{ color: "#fff", fontSize: "12px", fontWeight: 800, fontFamily: "serif", letterSpacing: "-0.02em" }}>D</span>
            </div>
            <span
              className="hidden sm:block text-sm font-semibold"
              style={{ color: "#F8F4ED", letterSpacing: "0.01em" }}
            >
              DNA Investment
            </span>
          </Link>

          {/* Center nav — hidden on mobile */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
            {navLinks.map(link => {
              const isActive = !link.external && pathname === link.href;
              const cls = "relative px-4 py-1.5 rounded-full text-[13px] transition-all duration-200 font-medium";
              const style = {
                color: isActive ? "#1A1A1A" : "rgba(248,244,237,0.80)",
                background: isActive
                  ? "linear-gradient(135deg, rgba(248,244,237,0.95), rgba(220,210,195,0.9))"
                  : "transparent",
                boxShadow: isActive
                  ? "0 1px 8px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.8)"
                  : "none",
                letterSpacing: "0.01em",
                textDecoration: "none",
              };
              const hoverIn = (e: React.MouseEvent) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = "#F8F4ED";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.10)";
                }
              };
              const hoverOut = (e: React.MouseEvent) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = "rgba(248,244,237,0.80)";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }
              };
              return link.external ? (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                  className={cls} style={style} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href}
                  className={cls} style={style} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-1 shrink-0 ml-4">
            <Link
              href="/login"
              className="px-4 py-1.5 text-[13px] rounded-full transition-all duration-200 font-medium"
              style={{ color: "rgba(248,244,237,0.72)", letterSpacing: "0.01em" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#F8F4ED"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(248,244,237,0.72)"; }}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold rounded-full transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #8B7355, #A68B68)",
                color: "#FFFFFF",
                padding: "8px 20px",
                letterSpacing: "0.01em",
                boxShadow: "0 2px 12px rgba(139,115,85,0.4)",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              Start Investing →
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-3 rounded-full ml-2 transition-colors duration-200"
            style={{ color: "#F8F4ED", background: "rgba(255,255,255,0.08)", minWidth: "44px", minHeight: "44px" }}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* ── MOBILE MENU ── */}
      <div
        className={`fixed inset-x-4 z-40 lg:hidden transition-all duration-300 ${
          open
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-3"
        }`}
        style={{
          top: "80px",
          background: "rgba(10, 8, 8, 0.92)",
          backdropFilter: "blur(32px) saturate(180%)",
          WebkitBackdropFilter: "blur(32px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          borderRadius: "20px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          padding: "16px",
          maxHeight: "calc(100vh - 120px)",
          overflowY: "auto",
        }}
      >
        <nav className="flex flex-col gap-1 mb-4" role="navigation" aria-label="Mobile navigation">
          {navLinks.map(link => {
            const isActive = !link.external && pathname === link.href;
            const style = {
              color: isActive ? "#1A1A1A" : "rgba(248,244,237,0.82)",
              background: isActive ? "rgba(248,244,237,0.92)" : "transparent",
              letterSpacing: "0.01em",
              textDecoration: "none",
              minHeight: "48px",
            };
            return link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                className="px-4 py-4 rounded-xl text-sm font-medium transition-colors flex items-center" style={style}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="px-4 py-4 rounded-xl text-sm font-medium transition-colors flex items-center" style={style}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-col gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="px-5 py-4 text-center text-sm font-medium rounded-full"
            style={{ color: "rgba(248,244,237,0.75)", border: "1px solid rgba(255,255,255,0.12)", minHeight: "48px" }}
          >
            Login
          </Link>
          <Link
            href="/register"
            onClick={() => setOpen(false)}
            className="px-5 py-4 text-center text-sm font-semibold rounded-full"
            style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", minHeight: "48px" }}
          >
            Start Investing →
          </Link>
        </div>
      </div>
    </>
  );
}
