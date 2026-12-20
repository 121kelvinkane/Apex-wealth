"use client";
import React, { useState } from "react";
import { Copy, Check, Share2, Users, TrendingUp, Gift } from "lucide-react";

const referrals = [
  { name: "Amina K.", tier: "Tier 1", earned: "FCFA 12,500" },
  { name: "Jean-Paul M.", tier: "Tier 2", earned: "FCFA 8,200" },
  { name: "Fatou D.", tier: "Tier 1", earned: "FCFA 5,000" },
];
export default function TeamScreen({ onAction }: { onAction: (a: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { setCopied(true); setTimeout(()=>setCopied(false), 1500); };
  return (
    <>
      <section className="growth-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-500/20"/>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white">Invite & Earn 🎁</h2>
          <p className="text-sm text-white/80 mt-0.5">Earn up to +10% on every referral's deposit</p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/25"><p className="text-xs text-white/80">Total earned</p><p className="text-lg font-bold text-white">FCFA 25,700</p></div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/25"><p className="text-xs text-white/80">Active referrals</p><p className="text-lg font-bold text-white">14</p></div>
          </div>
        </div>
      </section>

      <section className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
        <p className="text-sm font-semibold text-ink mb-2">Your invite code</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-surface-2 border border-line rounded-xl px-4 py-3 font-mono font-bold text-ink tracking-widest">DANIEL-X7K9</div>
          <button onClick={copy} className="w-12 h-12 bg-brand text-brand-contrast rounded-xl flex items-center justify-center hover:bg-brand-hover transition-colors" aria-label="Copy code">
            {copied ? <Check size={20}/> : <Copy size={20}/>}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <button onClick={()=>onAction("sheet:share")} className="flex items-center justify-center gap-1.5 bg-surface-2 hover:bg-line rounded-lg py-2.5 text-xs font-semibold text-ink transition-colors"><Share2 size={14}/> Share</button>
          <button onClick={()=>onAction("sheet:share")} className="flex items-center justify-center gap-1.5 bg-surface-2 hover:bg-line rounded-lg py-2.5 text-xs font-semibold text-ink transition-colors"><Gift size={14}/> Rewards</button>
          <button onClick={()=>onAction("nav:myteam")} className="flex items-center justify-center gap-1.5 bg-surface-2 hover:bg-line rounded-lg py-2.5 text-xs font-semibold text-ink transition-colors"><Users size={14}/> My Team</button>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ink">Recent Referrals</h3>
        <button onClick={()=>onAction("nav:myteam")} className="text-xs font-semibold text-brand">View all</button>
      </div>
      <section className="bg-surface rounded-2xl p-4 border border-line shadow-sm space-y-3">
        {referrals.map((r)=>(
          <div key={r.name} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet/10 text-violet font-bold flex items-center justify-center">{r.name[0]}</div>
            <div className="flex-1"><p className="text-sm font-medium text-ink">{r.name}</p><span className="text-[10px] font-semibold text-violet bg-violet/10 px-2 py-0.5 rounded">{r.tier}</span></div>
            <span className="text-sm font-semibold text-success flex items-center gap-1"><TrendingUp size={14}/>{r.earned}</span>
          </div>
        ))}
      </section>
    </>
  );
}
