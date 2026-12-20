"use client";
import React from "react";
import { ArrowUpRight, ShieldCheck, TrendingUp, Zap, Layers } from "lucide-react";

const strategies = [
  { name: "Conservative Grid", risk: "Low", range: "2–5%", desc: "BTC/USDT mean-reversion", icon: ShieldCheck, tone: "text-success bg-success/10" },
  { name: "Balanced Momentum", risk: "Medium", range: "5–12%", desc: "Multi-pair trend capture", icon: TrendingUp, tone: "text-amber-600 bg-amber-500/10" },
  { name: "Aggressive Scalper", risk: "High", range: "12–30%", desc: "High-frequency alt pairs", icon: Zap, tone: "text-danger bg-danger/10" },
  { name: "Diversified Basket", risk: "Medium", range: "6–14%", desc: "Cross-asset allocation", icon: Layers, tone: "text-amber-600 bg-amber-500/10" },
];

export default function ProductsView() {
  return (
    <div className="space-y-6">
      <section className="banner-gradient rounded-2xl p-6 border border-line">
        <h2 className="text-2xl font-bold text-ink">Trading Strategies</h2>
        <p className="text-sm text-ink-muted mt-1">Deploy capital into automated grid bots. Select a risk profile that matches your mandate.</p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {strategies.map((s) => { const Icon = s.icon; return (
          <div key={s.name} className="bg-surface rounded-2xl p-5 border border-line shadow-sm flex flex-col">
            <div className="flex items-center justify-between">
              <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.tone}`}><Icon size={20} /></span>
              <span className={`text-[11px] font-bold px-2 py-1 rounded-md ${s.tone}`}>{s.risk} Risk</span>
            </div>
            <h3 className="text-base font-bold text-ink mt-4">{s.name}</h3>
            <p className="text-xs text-ink-muted mt-1 flex-1">{s.desc}</p>
            <div className="mt-4 pt-4 border-t border-line">
              <p className="text-[11px] uppercase tracking-wide text-ink-muted">Target range (illustrative)</p>
              <p className="text-2xl font-extrabold text-brand leading-tight mt-0.5">{s.range}<span className="text-sm font-semibold text-ink-muted"> / yr</span></p>
            </div>
            <button className="mt-4 w-full brand-gradient text-brand-contrast font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity">
              Deploy Bot <ArrowUpRight size={16} />
            </button>
          </div>
        ); })}
      </div>

      <p className="text-[11px] text-ink-muted leading-relaxed">
        * Ranges shown are illustrative, non-guaranteed estimates for prototype purposes only and do not constitute investment advice or a promise of return. Past performance does not indicate future results. Capital is at risk.
      </p>
    </div>
  );
}
