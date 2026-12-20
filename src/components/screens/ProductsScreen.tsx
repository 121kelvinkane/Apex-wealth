"use client";
import React from "react";
import { ArrowRight, Shield, Zap, TrendingUp, Bot, Sparkles, Wallet } from "lucide-react";

const products = [
  { name: "GridBot Conservative", risk: "Low", yield: "8-12%", min: "FCFA 10,000", color: "from-emerald-400 to-teal-500", icon: Shield, active: false },
  { name: "GridBot Balanced", risk: "Medium", yield: "15-24%", min: "FCFA 50,000", color: "from-blue-400 to-indigo-500", icon: TrendingUp, active: true },
  { name: "GridBot Aggressive", risk: "High", yield: "30-55%", min: "FCFA 100,000", color: "from-orange-400 to-rose-500", icon: Zap, active: false },
  { name: "GridBot AI Pro", risk: "Medium", yield: "20-40%", min: "FCFA 200,000", color: "from-violet-400 to-purple-600", icon: Sparkles, active: false },
];
const riskColor: any = { Low: "bg-emerald-100 text-emerald-700", Medium: "bg-blue-100 text-blue-700", High: "bg-rose-100 text-rose-700" };

export default function ProductsScreen({ onAction }: { onAction: (a: string) => void }) {
  return (
    <>
      <section className="brand-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/10 rounded-full blur-2xl"/>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Investment Products</h2>
            <p className="text-sm text-white/80 mt-0.5">Automated bots, tuned to your risk profile</p>
          </div>
          <div className="text-5xl">🤖</div>
        </div>
        <div className="relative z-10 mt-4 bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/25 flex items-center justify-between">
          <div><p className="text-xs text-white/80">Active capital deployed</p><p className="text-lg font-bold text-white">FCFA 180,000</p></div>
          <button onClick={()=>onAction("deposit")} className="bg-white text-ink text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1"><Wallet size={14}/> Fund</button>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ink">Available Bots</h3>
        <span className="text-xs text-ink-muted">{products.length} strategies</span>
      </div>

      <section className="grid grid-cols-1 gap-3">
        {products.map((p)=>{ const Icon=p.icon; return (
          <div key={p.name} className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-sm`}><Icon size={22} className="text-white"/></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-ink truncate">{p.name}</h4>
                  {p.active && <span className="w-2 h-2 rounded-full bg-success"/>}
                </div>
                <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md mt-1 ${riskColor[p.risk]}`}>{p.risk} risk</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-muted">Est. yield</p>
                <p className="text-base font-extrabold text-success">{p.yield}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-line">
              <p className="text-xs text-ink-muted">Min. <span className="font-semibold text-ink">{p.min}</span></p>
              <button onClick={()=>onAction("deposit")} className="text-xs font-semibold text-brand bg-brand/10 hover:bg-brand/20 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
                {p.active ? "Manage" : "Activate"} <ArrowRight size={12}/>
              </button>
            </div>
          </div>
        );})}
      </section>

      <p className="text-[11px] text-ink-muted text-center leading-relaxed px-4">
        Projected yields are estimates, not guarantees. Capital is at risk. See our <span className="text-brand font-semibold">Risk Disclosures</span>.
      </p>
    </>
  );
}
