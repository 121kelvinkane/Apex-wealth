"use client";
import React, { useState } from "react";
import {
  EyeOff, ArrowUpRight, ArrowRight, Boxes, Users, Activity, Gift,
  FileText, MessageSquare, Settings, MoreHorizontal, Crown, Wallet,
  Bot, CheckSquare, History, CreditCard, UserPlus,
} from "lucide-react";
import { useApp } from "@/lib/context";
import { formatFCFA } from "@/lib/api";

const quickAccess = [
  { label: "Products", icon: Boxes, color: "text-blue-500", action: "nav:products" },
  { label: "My Team", icon: Users, color: "text-blue-500", action: "nav:myteam" },
  { label: "Activity", icon: Activity, color: "text-blue-500", action: "sheet:transactions" },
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

export default function HomeScreen({ onAction }: { onAction: (a: string) => void }) {
  // ✅ CORRECT: useApp() is INSIDE the component function
  const { balance, loading, user } = useApp();
  const [showBalance, setShowBalance] = useState(true);
  
  const displayBal = showBalance ? formatFCFA(balance) : "FCFA ••••••••";
  const firstName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  return (
    <>
      <section className="brand-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"/>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white">
            Hello, {firstName} 👋
          </h2>
          <p className="text-sm text-white/80 mt-0.5">Welcome back to Gridbot</p>
          <div className="inline-flex items-center gap-1.5 mt-3 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
            <Crown size={14} className="text-yellow-300" fill="#FCD34D"/>
            <span className="text-xs font-semibold text-white">Premium Member</span>
          </div>
        </div>
        <div className="absolute right-2 bottom-2 z-10 text-6xl opacity-80">🤖</div>
      </section>

      <section className="grid grid-cols-5 gap-3">
        <div className="col-span-3 bg-surface rounded-2xl p-4 border border-line shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center"><Wallet size={18} className="text-blue-600"/></div>
              <span className="text-sm font-semibold text-ink">Wallet Balance</span>
            </div>
            <button onClick={()=>setShowBalance(s=>!s)} className="p-1 text-ink-muted hover:text-ink"><EyeOff size={18}/></button>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink leading-tight">
            {loading ? "Loading..." : displayBal}
          </h1>
          <div className="inline-flex items-center gap-1 mt-1.5 bg-emerald-50 px-2 py-0.5 rounded-md">
            <ArrowUpRight size={12} className="text-success"/><span className="text-xs font-semibold text-success">+12.5%</span><span className="text-xs text-ink-muted">vs last week</span>
          </div>
          <button onClick={()=>onAction("deposit")} className="w-full mt-3 bg-brand hover:bg-brand-hover text-brand-contrast font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm transition-colors">
            <Wallet size={16}/> Top Up Wallet
          </button>
          <button onClick={()=>onAction("withdraw")} className="w-full mt-2 bg-surface border border-line hover:bg-surface-2 text-ink font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors">
            <ArrowUpRight size={16} className="rotate-180"/> Withdraw
          </button>
        </div>
        <div className="col-span-2 bg-surface rounded-2xl p-4 border border-line shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-violet/10 rounded-lg flex items-center justify-center"><Bot size={16} className="text-violet"/></div>
            <span className="text-sm font-semibold text-ink">Mes Robots</span>
          </div>
          <p className="text-3xl font-extrabold text-ink leading-tight">0</p>
          <p className="text-xs text-ink-muted">Robots actifs</p>
          <button onClick={()=>onAction("nav:products")} className="w-full mt-2 border border-line hover:bg-surface-2 text-ink text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1 transition-colors">Gérer <ArrowRight size={12}/></button>
        </div>
      </section>

      <section className="growth-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white flex items-center gap-1">Your Growth <ArrowUpRight size={18}/></h3>
            <p className="text-sm text-white/80 mt-0.5">Invite friends and grow together!</p>
            <button onClick={()=>onAction("nav:team")} className="w-full mt-3 bg-white text-ink font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm hover:bg-surface-2 transition-colors">
              <UserPlus size={16}/> Invite Friends <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-ink">Quick Access</h3>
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
            <div><h3 className="text-sm font-bold text-ink">Services and Tasks</h3></div>
          </div>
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