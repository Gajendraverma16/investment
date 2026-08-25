import Link from "next/link";
import { InvestmentPlan } from "@/types";
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";

const PALETTE = [
  { accent:"#A67C1F", bg:"#FEF9EC" },
  { accent:"#0D7A55", bg:"#ECFDF5" },
  { accent:"#B45309", bg:"#FFF7ED" },
  { accent:"#7C3AED", bg:"#F5F3FF" },
];

const ICONS: Record<string, React.ReactNode> = {
  "direct-cash":    <TrendingUp className="w-7 h-7" />,
  "emi-investment": <Zap className="w-7 h-7" />,
  "partnership":    <Shield className="w-7 h-7" />,
  "profile":        <TrendingUp className="w-7 h-7" />,
};

export default function InvestmentPlanCard({ plan, index = 0 }: { plan: InvestmentPlan; index?: number }) {
  const p = PALETTE[index % PALETTE.length];

  return (
    <div className="bg-p-card rounded-2xl border border-p-rule shadow-card hover:shadow-mid hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
      style={{ borderTop:`3px solid ${p.accent}` }}>
      <div className="p-7 flex-1">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ background:p.bg, color:p.accent, border:`1px solid ${p.accent}30` }}>
          {ICONS[plan.id] ?? <TrendingUp className="w-7 h-7" />}
        </div>
        <p className="text-[11px] font-black tracking-widest uppercase mb-2" style={{ color:p.accent }}>{plan.id}</p>
        <h3 className="text-xl font-bold text-p-ink mb-3">{plan.name}</h3>
        <p className="text-p-body text-sm leading-relaxed mb-5">{plan.description}</p>
        <div className="rounded-xl p-4 mb-5 border" style={{ background:p.bg, borderColor:`${p.accent}25` }}>
          <p className="text-sm text-p-body">
            <span className="font-semibold" style={{ color:p.accent }}>Key Benefit: </span>
            {plan.keyBenefit}
          </p>
        </div>
      </div>
      <div className="px-7 pb-6">
        <Link href="/investment-plans"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
          style={{ background:p.accent }}>
          Learn More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
