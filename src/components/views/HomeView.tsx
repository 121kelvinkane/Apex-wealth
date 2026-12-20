"use client";
import React, { useState } from "react";
import { Eye, EyeOff, ArrowUpRight, ArrowRight, Boxes, Users, Activity, Gift, FileText, MessageSquare, Settings, MoreHorizontal, Sparkles } from "lucide-react";
import Sparkline from "@/components/ui/Sparkline";

const quickAccess = [
  { label: "Products", icon: Boxes }, { label: "My Team", icon: Users },
  { label: "Activity", icon: Activity }, { label: "Rewards", icon: Gift },
  { label: "Transactions", icon: FileText }, { label: "Messages", icon: MessageSquare },
  { label: "Settings", icon: Settings }, { label: "More", icon: MoreHorizontal },
];
const activity = [
  { title: "Robot activated", time: "Today, 08:24 AM", amount: "+FCFA 0.00", icon: Sparkles },
  { title: "Deposit successful", time: "Yesterday, 06:12 PM", amount: "+FCFA 5,000", icon: ArrowUpRight },
];

export default function HomeView({ onTopUp }: { onTopUp: () => void }) {
  const [showBalance, setShowBalance] = useState(true);
  return (
    <div className="space-y-6">
      <section className="banner-gradient rounded-2xl p-6 md:p-8 border border-line relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink">Hello, Lacazet👋</h2>
          <p className="text-sm md:text-base text-ink-muted mt-1">Welcome back to Gridbot. Let's make more together!</p>
        </div>
        <div className="absolute right-6 bottom-3 text-6xl md:text-7xl opacity-90">🤖</div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-surface rounded-2xl p-6 border border-line shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-muted">Wallet Balance</span>
            <button onClick={() => setShowBalance(s => !s)} aria-label="Toggle balance visibility" className="p-1.5 rounded-lg hover:bg-surface-2 text-ink-muted hover:text-ink transition-colors">
              {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
          <div className="flex items-end justify-between mt-2 gap-4">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-ink">{showBalance ? "FCFA 652,130.569" : "FCFA ••••••••"}</h1>
            <span className="text-success hidden sm:block"><Sparkline positive /></span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-sm">
            <span className="text-success font-semibold flex items-center bg-success/10 px-2 py-0.5 rounded-md"><ArrowUpRight size={14} /> +12.5%</span>
            <span className="text-ink-muted">vs last week</span>
          </div>
          <button onClick={onTopUp} className="w-full sm:w-auto mt-6 brand-gradient text-brand-contrast font-semibold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity">
            <ArrowUpRight size={18} /> Top Up Wallet
          </button>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="bg-surface rounded-2xl p-5 border border-line shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between"><span className="text-2xl">🤖</span><span className="w-2 h-2 rounded-full bg-success"></span></div>
            <div className="mt-4"><p className="text-xs text-ink-muted">My Robots</p><p className="text-2xl font-bold text-ink leading-tight">0 <span className="text-sm font-normal text-ink-muted">Active</span></p></div>
          </div>
          <div className="bg-surface rounded-2xl p-5 border border-line shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between"><span className="text-2xl">🏆</span><span className="text-success"><Sparkline positive /></span></div>
            <div className="mt-4"><p className="text-xs text-ink-muted">Today's Earnings</p><p className="text-2xl font-bold text-ink leading-tight">FCFA 0.00</p></div>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-surface rounded-2xl p-6 border border-line shadow-sm">
          <h3 className="text-sm font-semibold text-ink mb-4">Quick Access</h3>
          <div className="grid grid-cols-4 gap-3">
            {quickAccess.map((q) => { const Icon = q.icon; return (
              <button key={q.label} className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-surface-2 transition-colors group">
                <span className="w-12 h-12 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-brand group-hover:border-brand/30 transition-colors"><Icon size={20} /></span>
                <span className="text-[11px] font-medium text-ink-muted group-hover:text-ink transition-colors">{q.label}</span>
              </button>
            ); })}
          </div>
        </section>
        <section className="bg-surface rounded-2xl p-6 border border-line shadow-sm">
          <div className="flex items-center justify-between mb-4"><h3 className="text-sm font-semibold text-ink">Recent Activity</h3><button className="text-xs font-semibold text-brand flex items-center gap-0.5">View All <ArrowRight size={12} /></button></div>
          <div className="space-y-4">{activity.map((a, i) => { const Icon = a.icon; return (
            <div key={i} className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-success/10 text-success flex items-center justify-center flex-shrink-0"><Icon size={16} /></span>
              <div className="flex-1 min-w-0"><p className="text-sm font-medium text-ink truncate">{a.title}</p><p className="text-xs text-ink-muted">{a.time}</p></div>
              <span className="text-sm font-semibold text-success">{a.amount}</span>
            </div>
          ); })}</div>
        </section>
      </div>

      <section className="brand-gradient rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-sm gap-4">
        <div className="text-center md:text-left"><h3 className="text-xl md:text-2xl font-bold text-brand-contrast">Invite Friends</h3><p className="text-sm text-brand-contrast/80 mt-1">Get exciting rewards when your team grows!</p></div>
        <button className="bg-brand-contrast text-ink text-sm font-semibold px-6 py-3 rounded-xl flex items-center gap-2 shadow-sm hover:bg-white/90 transition-colors whitespace-nowrap">Invite Now <ArrowRight size={16} /></button>
      </section>
    </div>
  );
}
