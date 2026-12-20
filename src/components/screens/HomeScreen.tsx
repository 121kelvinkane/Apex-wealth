"use client";
import React, { useState } from "react";
import {
  EyeOff, ArrowUpRight, ArrowRight, Boxes, Users, Activity, Gift,
  FileText, MessageSquare, Settings, MoreHorizontal, Crown, Wallet,
  Bot, CheckSquare, History, CreditCard, UserPlus,
} from "lucide-react";

const quickAccess = [
  { label: "Products", icon: Boxes, color: "text-blue-500", action: "nav:products" },
  { label: "My Team", icon: Users, color: "text-blue-500", action: "nav:myteam" },
  { label: "Activity", icon: Activity, color: "text-blue-500", action: "sheet:activity" },
  { label: "Rewards", icon: Gift, color: "text-red-500", action: "sheet:rewards" },
  { label: "Transactions", icon: FileText, color: "text-blue-500", action: "sheet:transactions" },
  { label: "Messages", icon: MessageSquare, color: "text-blue-500", action: "sheet:messages", badge: 2 },
  { label: "Settings", icon: Settings, color: "text-blue-500", action: "nav:account" },
  { label: "More", icon: MoreHorizontal, color: "text-blue-500", action: "nav:account" },
];
const services = [
  { label: "History of Transactions", icon: History, action: "sheet:transactions" },
  { label: "Withdrawal Account", icon: CreditCard, action: "nav:account" },
];

function BarChartIllustration() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="overflow-visible">
      <rect x="10" y="60" width="16" height="30" rx="3" fill="#60A5FA"/>
      <rect x="32" y="45" width="16" height="45" rx="3" fill="#3B82F6"/>
      <rect x="54" y="30" width="16" height="60" rx="3" fill="#2563EB"/>
      <rect x="76" y="15" width="16" height="75" rx="3" fill="#1D4ED8"/>
      <circle cx="84" cy="10" r="8" fill="#FCD34D"/>
      <path d="M84 6 L84 14 M80 10 L88 10" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M20 50 Q50 20 90 5" stroke="#FCD34D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M85 2 L90 5 L85 8" stroke="#FCD34D" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function RobotIllustration({ size = "lg" }: { size?: "sm" | "lg" }) {
  const dims = size === "lg" ? "w-28 h-28" : "w-16 h-16";
  return (
    <div className={`${dims} relative`}>
      <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"/>
      <div className="relative w-full h-full flex items-center justify-center text-6xl">🤖</div>
    </div>
  );
}

export default function HomeScreen({ onAction }: { onAction: (a: string) => void }) {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <>
      <section className="brand-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"/>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"/>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white">Hello, Lacazet 👋</h2>
          <p className="text-sm text-white/80 mt-0.5">Welcome back to Gridbot</p>
          <div className="inline-flex items-center gap-1.5 mt-3 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
            <Crown size={14} className="text-yellow-300" fill="#FCD34D"/>
            <span className="text-xs font-semibold text-white">Premium Member</span>
          </div>
        </div>
        <div className="absolute right-2 bottom-2 z-10"><RobotIllustration size="lg"/></div>
        <div className="absolute bottom-3 left-5 flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white"/><span className="w-2 h-2 rounded-full bg-white/40"/><span className="w-2 h-2 rounded-full bg-white/40"/>
        </div>
      </section>

      <section className="grid grid-cols-5 gap-3">
        <div className="col-span-3 bg-surface rounded-2xl p-4 border border-line shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center"><Wallet size={18} className="text-blue-600"/></div>
              <span className="text-sm font-semibold text-ink">Wallet Balance</span>
            </div>
            <button onClick={()=>setShowBalance(s=>!s)} aria-label="Toggle balance" className="p-1 text-ink-muted hover:text-ink"><EyeOff size={18}/></button>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink leading-tight">{showBalance ? "FCFA 652,130.569" : "FCFA ••••••••"}</h1>
          <div className="inline-flex items-center gap-1 mt-1.5 bg-emerald-50 px-2 py-0.5 rounded-md">
            <ArrowUpRight size={12} className="text-success"/><span className="text-xs font-semibold text-success">+12.5%</span><span className="text-xs text-ink-muted">vs last week</span>
          </div>
          <button onClick={()=>onAction("deposit")} className="w-full mt-3 bg-brand hover:bg-brand-hover text-brand-contrast font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm transition-colors">
            <Wallet size={16}/> Top Up Wallet
          </button>
        </div>
        <div className="col-span-2 bg-surface rounded-2xl p-4 border border-line shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-violet/10 rounded-lg flex items-center justify-center"><Bot size={16} className="text-violet"/></div>
            <span className="text-sm font-semibold text-ink">Mes Robots</span>
          </div>
          <p className="text-3xl font-extrabold text-ink leading-tight">0</p>
          <p className="text-xs text-ink-muted">Robots actifs</p>
          <div className="absolute right-0 bottom-8 opacity-60"><RobotIllustration size="sm"/></div>
          <button onClick={()=>onAction("nav:products")} className="w-full mt-2 border border-line hover:bg-surface-2 text-ink text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1 transition-colors">Gérer mes robots <ArrowRight size={12}/></button>
        </div>
      </section>

      <section className="growth-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-500/20"/>
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex-shrink-0"><BarChartIllustration/></div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white flex items-center gap-1">Your Growth <ArrowUpRight size={18}/></h3>
            <p className="text-sm text-white/80 mt-0.5">Invite friends and grow together!</p>
            <div className="mt-3 bg-white/20 backdrop-blur-sm rounded-xl p-2.5 border border-white/30">
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/90">Earn up to</span><span className="text-xl font-extrabold text-white">+10%</span><span className="text-2xl">🎁</span><span className="text-xs text-white/90">for every referral</span>
              </div>
            </div>
            <button onClick={()=>onAction("nav:team")} className="w-full mt-3 bg-white text-ink font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm hover:bg-surface-2 transition-colors">
              <UserPlus size={16}/> Invite Friends <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-ink">Quick Access</h3>
          <button onClick={()=>onAction("sheet:allservices")} className="text-xs font-semibold text-brand flex items-center gap-0.5">See All <ArrowRight size={12}/></button>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {quickAccess.map((q)=>{ const Icon=q.icon; return (
            <button key={q.label} onClick={()=>onAction(q.action)} className="bg-surface rounded-xl p-3 border border-line flex flex-col items-center gap-2 hover:bg-surface-2 transition-colors shadow-sm relative">
              <span className={`w-10 h-10 rounded-lg bg-surface-2 flex items-center justify-center ${q.color}`}><Icon size={20}/></span>
              <span className="text-[11px] font-medium text-ink">{q.label}</span>
              {q.badge && <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-surface">{q.badge}</span>}
            </button>
          );})}
        </div>
      </section>

      <section className="bg-surface rounded-2xl p-4 border border-line shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet/10 rounded-xl flex items-center justify-center"><CheckSquare size={20} className="text-violet"/></div>
            <div><h3 className="text-sm font-bold text-ink">Services and Tasks</h3><p className="text-xs text-ink-muted">Complete tasks and earn more rewards</p></div>
          </div>
          <button onClick={()=>onAction("sheet:tasks")} className="text-xs font-semibold text-violet bg-violet/10 px-3 py-1.5 rounded-lg flex items-center gap-1">View Tasks <ArrowRight size={12}/></button>
        </div>
        <div className="space-y-1">
          {services.map((s,i)=>{ const Icon=s.icon; return (
            <button key={i} onClick={()=>onAction(s.action)} className="w-full flex items-center justify-between py-3 px-2 hover:bg-surface-2 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 bg-surface-2 rounded-lg flex items-center justify-center text-ink-muted"><Icon size={16}/></span>
                <span className="text-sm font-medium text-ink">{s.label}</span>
              </div>
              <ArrowRight size={16} className="text-ink-muted"/>
            </button>
          );})}
        </div>
      </section>
    </>
  );
}