import Link from "next/link";
import Image from "next/image";
import { Property } from "@/types";
import { MapPin, Calendar, TrendingUp, ArrowRight } from "lucide-react";

export default function PropertyCard({ property }: { property: Property }) {
  const statusConfig: Record<string, { label: string; cls: string }> = {
    "open":           { label:"Open for Investment", cls:"bg-emerald-50 text-emerald-700 border-emerald-200"   },
    "coming-soon":    { label:"Coming Soon",         cls:"bg-blue-50 text-blue-700 border-blue-200"            },
    "fully-invested": { label:"Fully Invested",      cls:"bg-amber-50 text-amber-700 border-amber-200"         },
    "closed":         { label:"Closed",              cls:"bg-red-50 text-red-700 border-red-200"               },
    "completed":      { label:"Completed",           cls:"bg-slate-100 text-slate-600 border-slate-200"        },
  };
  const s = statusConfig[property.status] ?? { label: property.status, cls:"bg-slate-100 text-slate-600 border-slate-200" };

  return (
    <div className="bg-p-card rounded-2xl border border-p-rule shadow-card hover:shadow-mid hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <Image src={property.image} alt={property.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-p-dark/70 via-transparent to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold rounded-full border ${s.cls}`}>{s.label}</span>
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-bold text-white text-xs sm:text-sm leading-tight">{property.name}</h3>
          <div className="flex items-center text-white/70 text-[11px] sm:text-xs mt-1">
            <MapPin className="w-3 h-3 mr-1 shrink-0" />
            {property.location}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2 mb-4 sm:mb-5">
          <div className="text-center p-2 sm:p-2.5 rounded-xl bg-p-muted">
            <TrendingUp className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-p-sub mx-auto mb-1" />
            <p className="text-[9px] sm:text-[10px] text-p-sub mb-0.5">Min</p>
            <p className="font-bold text-p-ink text-[11px] sm:text-xs">₹{(property.minInvestment/100000).toFixed(0)}L</p>
          </div>
          <div className="text-center p-2 sm:p-2.5 rounded-xl bg-p-muted">
            <Calendar className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-p-sub mx-auto mb-1" />
            <p className="text-[9px] sm:text-[10px] text-p-sub mb-0.5">Duration</p>
            <p className="font-bold text-p-ink text-[11px] sm:text-xs">{property.duration}</p>
          </div>
          <div className="text-center p-2 sm:p-2.5 rounded-xl bg-p-goldBg border border-p-gold/20">
            <TrendingUp className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-p-gold mx-auto mb-1" />
            <p className="text-[9px] sm:text-[10px] text-p-sub mb-0.5">Returns</p>
            <p className="font-bold text-p-gold text-[11px] sm:text-xs">20% p.a.</p>
          </div>
        </div>

        <Link href={`/properties/${property.slug}`}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-p-dark text-white font-bold text-xs sm:text-sm hover:bg-p-dark2 transition-colors"
          style={{ minHeight: "44px" }}
        >
          View Details <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
