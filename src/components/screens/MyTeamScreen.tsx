"use client";
import React from "react";
import { Users, TrendingUp, Crown, ArrowRight } from "lucide-react";

const members = [
  { name: "Amina K.", tier: "Tier 1", level: "Gold", deposits: "FCFA 420,000", contrib: "FCFA 12,500" },
  { name: "Jean-Paul M.", tier: "Tier 2", level: "Silver", deposits: "FCFA 180,000", contrib: "FCFA 8,200" },
  { name: "Fatou D.", tier: "Tier 1", level: "Gold", deposits: "FCFA 95,000", contrib: "FCFA 5,000" },
  { name: "Ousmane B.", tier: "Tier 3", level: "Bronze", deposits: "FCFA 40,000", contrib: "FCFA 1,200" },
];
const tierColor: any = { "Tier 1": "text-amber-600 bg-amber-100", "Tier 2": "text-slate-600 bg-slate-100", "Tier 3": "text-orange-700 bg-orange-100" };
export default function MyTeamScreen({ onAction }: { onAction: (a: string) => void }) {
  return (
    <>
      <section className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
        <h2 className="text-base font-bold text-ink mb-3">Team Overview</h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-surface-2 rounded-xl p-3 text-center"><Users size={18} className="mx-auto text-brand"/><p className="text-xl font-bold text-ink mt-1">14</p><p className="text-[10px] text-ink-muted">Members</p></div>
          <div className="bg-surface-2 rounded-xl p-3 text-center"><TrendingUp size={18} className="mx-auto text-success"/><p className="text-xl font-bold text-ink mt-1">9</p><p className="text-[10px] text-ink-muted">Active</p></div>
          <div className="bg-surface-2 rounded-xl p-3 text-center"><Crown size={18} className="mx-auto text-amber-500"/><p className="text-xl font-bold text-ink mt-1">2</p><p className="text-[10px] text-ink-muted">Gold</p></div>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ink">Members</h3>
        <button onClick={()=>onAction("nav:team")} className="text-xs font-semibold text-brand flex items-center gap-0.5">Invite more <ArrowRight size={12}/></button>
      </div>
      <section className="bg-surface rounded-2xl border border-line shadow-sm divide-y divide-line">
        {members.map((m)=>(
          <div key={m.name} className="flex items-center gap-3 p-4">
            <div className="w-11 h-11 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center">{m.name[0]}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2"><p className="text-sm font-semibold text-ink truncate">{m.name}</p><span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${tierColor[m.tier]}`}>{m.tier}</span></div>
              <p className="text-xs text-ink-muted mt-0.5">Deposited {m.deposits}</p>
            </div>
            <div className="text-right"><p className="text-sm font-bold text-success">{m.contrib}</p><p className="text-[10px] text-ink-muted">earned</p></div>
          </div>
        ))}
      </section>
    </>
  );
}
