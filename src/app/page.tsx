"use client";
import React, { useState } from "react";
import {
  Eye, EyeOff, ArrowUpRight, ArrowRight, Boxes, Users, Activity, Gift,
  FileText, MessageSquare, Settings, MoreHorizontal, Home, Sparkles,
} from "lucide-react";
import Header from "@/components/layout/Header";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";
import DepositModal from "@/components/ui/DepositModal";

const quickAccess = [
  { label: "Products", icon: Boxes },
  { label: "My Team", icon: Users },
  { label: "Activity", icon: Activity },
  { label: "Rewards", icon: Gift },
  { label: "Transactions", icon: FileText },
  { label: "Messages", icon: MessageSquare },
  { label: "Settings", icon: Settings },
  { label: "More", icon: MoreHorizontal },
];

const activity = [
  { title: "Robot activated", time: "Today, 08:24 AM", amount: "+FCFA 0.00", up: true, icon: Sparkles },
  { title: "Deposit successful", time: "Yesterday, 06:12 PM", amount: "+FCFA 5,000", up: true, icon: ArrowUpRight },
];

function Sparkline({ positive = true }: { positive?: boolean }) {
  const pts = positive ? "0,20 12,14 24,16 36,8 48,10 60,2" : "0,8 12,12 24,10 36,16 48,14 60,20";
  return (
    <svg width="64" height="24" viewBox="0 0 60 24" fill="none" className="overflow-visible">
      <polyline points={pts} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [isDepositOpen, setIsDepositOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg pb-28">
      <Header />

      <main className="max-w-md mx-auto px-4 space-y-5 pt-4">
        <ThemeSwitcher />

        {/* Greeting banner */}
        <section className="banner-gradient rounded-2xl p-5 border border-line relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-ink">Hello, Daniel 👋</h2>
            <p className="text-sm text-ink-muted mt-0.5">Welcome back to Gridbot</p>
          </div>
          <div className="absolute right-4 bottom-2 text-4xl opacity-90">🤖</div>
        </section>

        {/* Wallet balance card */}
        <section className="bg-surface rounded-2xl p-5 border border-line shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-muted">Wallet Balance</span>
            <button onClick={() => setShowBalance(s => !s)} aria-label="Toggle balance visibility" className="p-1 text-ink-muted hover:text-ink">
              {showBalance ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
          <div className="flex items-end justify-between mt-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-ink">
              {showBalance ? "FCFA 652,130.569" : "FCFA ••••••••"}
            </h1>
            <span className="text-success"><Sparkline positive /></span>
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-sm">
            <span className="text-success font-semibold flex items-center"><ArrowUpRight size={14} /> +12.5%</span>
            <span className="text-ink-muted">vs last week</span>
          </div>
          <button
            onClick={() => setIsDepositOpen(true)}
            className="w-full mt-4 brand-gradient text-brand-contrast font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <ArrowUpRight size={18} /> Top Up Wallet
          </button>
        </section>

        {/* Stat cards */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
            <div className="text-2xl">🤖</div>
            <p className="text-xs text-ink-muted mt-2">My Robots</p>
            <p className="text-2xl font-bold text-ink leading-tight">0</p>
            <p className="text-xs text-ink-muted flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-success" /> Active</p>
          </div>
          <div className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
            <div className="flex items-center justify-between"><span className="text-2xl">🏆</span><span className="text-success"><Sparkline positive /></span></div>
            <p className="text-xs text-ink-muted mt-2">Today's Earnings</p>
            <p className="text-2xl font-bold text-ink leading-tight">FCFA 0.00</p>
          </div>
        </section>

        {/* Quick access */}
        <section>
          <h3 className="text-sm font-semibold text-ink mb-3">Quick Access</h3>
          <div className="grid grid-cols-4 gap-3">
            {quickAccess.map((q) => {
              const Icon = q.icon;
              return (
                <button key={q.label} className="bg-surface rounded-xl p-3 border border-line flex flex-col items-center gap-2 hover:bg-surface-2 transition-colors shadow-sm">
                  <span className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center text-brand"><Icon size={18} /></span>
                  <span className="text-[11px] font-medium text-ink">{q.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recent activity */}
        <section className="bg-surface rounded-2xl p-5 border border-line shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-ink">Recent Activity</h3>
            <button className="text-xs font-semibold text-brand flex items-center gap-0.5">View All <ArrowRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {activity.map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-success/10 text-success flex items-center justify-center flex-shrink-0"><Icon size={16} /></span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{a.title}</p>
                    <p className="text-xs text-ink-muted">{a.time}</p>
                  </div>
                  <span className="text-sm font-semibold text-success">{a.amount}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Invite card */}
        <section className="brand-gradient rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div>
            <h3 className="text-lg font-bold text-brand-contrast">Invite Friends</h3>
            <p className="text-sm text-brand-contrast/80">Get exciting rewards!</p>
            <button className="mt-3 bg-brand-contrast text-ink text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-1">Invite Now <ArrowRight size={14} /></button>
          </div>
          <div className="text-5xl">🎁</div>
        </section>
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-line">
        <div className="max-w-md mx-auto grid grid-cols-4 py-2">
          {[
            { label: "Home", icon: Home, active: true },
            { label: "Products", icon: Boxes, active: false },
            { label: "My Team", icon: Users, active: false },
            { label: "Account", icon: MoreHorizontal, active: false },
          ].map((n) => {
            const Icon = n.icon;
            return (
              <button key={n.label} className={`flex flex-col items-center gap-1 py-1 text-[11px] font-medium transition-colors ${n.active ? "text-brand" : "text-ink-muted hover:text-ink"}`}>
                <Icon size={20} /> {n.label}
              </button>
            );
          })}
        </div>
      </nav>

      <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />
    </div>
  );
}
