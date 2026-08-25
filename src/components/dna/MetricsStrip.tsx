import React from "react";
import { Building2, Users, TrendingUp, Calendar } from "lucide-react";

interface Metric {
  icon: React.ReactNode;
  value: string;
  label: string;
}

interface MetricsStripProps {
  metrics?: Metric[];
}

const defaultMetrics: Metric[] = [
  {
    icon: <Building2 className="w-5 h-5" />,
    value: "12+",
    label: "Premium Properties",
  },
  {
    icon: <Users className="w-5 h-5" />,
    value: "500+",
    label: "Active Investors",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    value: "20% p.a.",
    label: "Target Returns",
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    value: "5+ Years",
    label: "Industry Experience",
  },
];

export default function MetricsStrip({ metrics = defaultMetrics }: MetricsStripProps) {
  return (
    <div className="relative z-30 -mt-16 mb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-stone shadow-deep p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-champagne/10 flex items-center justify-center shrink-0">
                  <div className="text-champagne">{metric.icon}</div>
                </div>
                <div>
                  <p className="text-obsidian font-bold text-2xl md:text-3xl">{metric.value}</p>
                  <p className="text-text-muted text-sm mt-1">{metric.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
