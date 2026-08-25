import Link from "next/link";
import { Mail, Phone, MapPin, Shield, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#0F0F0F", color: "#F8F4ED" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 py-32"
          style={{ borderBottom: "1px solid rgba(248,244,237,0.08)" }}>

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-sm flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)" }}>
                <span className="font-serif font-bold text-lg" style={{ color: "#1A1A1A" }}>D</span>
              </div>
              <div>
                <p className="font-semibold text-lg leading-none" style={{ color: "#F8F4ED" }}>DNA Investment</p>
              </div>
            </Link>
            <p style={{ color: "rgba(248,244,237,0.6)", fontSize: "16px", lineHeight: "1.9", maxWidth: "320px" }} className="mb-12">
              Premium Investment platform. Transparent plans, verified assets, structured returns.
            </p>
            <div className="space-y-5">
              {[
                { Icon: Mail,   text: "dnafinserv252@gmail.com"              },
                { Icon: Phone,  text: "+91 98260 78890"                       },
                { Icon: Phone,  text: "+91 97136 66304"                       },
                { Icon: MapPin, text: "M-3 Shagun Tower, Vijay Nagar, Indore (M.P.)" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-5" style={{ color: "rgba(248,244,237,0.5)", fontSize: "15px" }}>
                  <Icon className="w-4 h-4 shrink-0" style={{ color: "#8B7355" }} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Invest */}
          <div>
            <h4 style={{ color: "rgba(248,244,237,0.5)", fontSize: "11px", letterSpacing: "0.35em" }} className="uppercase font-bold mb-10">Invest</h4>
            <ul className="space-y-6">
              {[
                { href: "/investment-plans",                label: "Investment Plans"   },
                { href: "/investment-plans#direct-cash",   label: "Direct Cash"        },
                { href: "/investment-plans#emi-investment", label: "EMI Investment"      },
                { href: "/investment-plans#partnership",   label: "50/50 Partnership"  },
                { href: "/investment-plans#profile",       label: "Profile Investment" },
                { href: "/properties",                     label: "Properties"         },
                { href: "/calculator",                     label: "Calculator"         },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link 
                    href={href} 
                    className="transition-colors duration-200 hover:text-champagne"
                    style={{ color: "rgba(248,244,237,0.7)", fontSize: "16px" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ color: "rgba(248,244,237,0.5)", fontSize: "11px", letterSpacing: "0.35em" }} className="uppercase font-bold mb-10">Company</h4>
            <ul className="space-y-6">
              {[
                { href: "/about",       label: "About Us"    },
                { href: "/why-dna",     label: "Why DNA"     },
                { href: "https://www.dnafinservs.com/", label: "DNA Finserv", external: true },
                { href: "/contact",     label: "Contact Us"  },
                { href: "/dashboard",   label: "Dashboard"   },
                { href: "/login",       label: "Login"       },
                { href: "/register",    label: "Register"    },
              ].map(({ href, label, external }) => (
                <li key={href}>
                  {external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-champagne"
                      style={{ color: "rgba(248,244,237,0.7)", fontSize: "16px", textDecoration: "none" }}>
                      {label}
                    </a>
                  ) : (
                    <Link href={href}
                      className="transition-colors duration-200 hover:text-champagne"
                      style={{ color: "rgba(248,244,237,0.7)", fontSize: "16px" }}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ color: "rgba(248,244,237,0.5)", fontSize: "11px", letterSpacing: "0.35em" }} className="uppercase font-bold mb-10">Legal</h4>
            <ul className="space-y-6">
              {[
                { href: "/terms",                label: "Terms of Service"      },
                { href: "/privacy",              label: "Privacy Policy"        },
                { href: "/disclaimer",           label: "Disclaimer"            },
                { href: "/investment-disclosure", label: "Investment Disclosure" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link 
                    href={href} 
                    className="transition-colors duration-200 hover:text-champagne"
                    style={{ color: "rgba(248,244,237,0.7)", fontSize: "16px" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-16 space-y-5">
              {[
                { Icon: Shield,   t: "Legally Structured"  },
                { Icon: FileText, t: "Fully Documented"    },
              ].map(({ Icon, t }) => (
                <div key={t} className="flex items-center gap-4" style={{ color: "rgba(248,244,237,0.4)", fontSize: "14px" }}>
                  <Icon className="w-4 h-4" style={{ color: "#8B7355" }} /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="py-12" style={{ borderBottom: "1px solid rgba(248,244,237,0.06)" }}>
          <p style={{ color: "rgba(248,244,237,0.35)", fontSize: "13px", lineHeight: "1.9", maxWidth: "1400px" }}>
            <span style={{ color: "rgba(248,244,237,0.6)", fontWeight: 600 }}>Disclaimer:</span> Investments are subject to market risks. Returns shown are illustrative based on applicable investment terms — not guaranteed unless stated in a legally binding agreement. Read all offer documents carefully.
          </p>
        </div>

        {/* Bottom */}
        <div className="py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p style={{ color: "rgba(248,244,237,0.5)", fontSize: "14px" }}>
            © {new Date().getFullYear()} DNA Investment. All rights reserved.
          </p>
          <p style={{ color: "rgba(248,244,237,0.35)", fontSize: "13px", letterSpacing: "0.15em" }} className="uppercase">
            Premium Investment Platform · India
          </p>
        </div>
      </div>
    </footer>
  );
}
