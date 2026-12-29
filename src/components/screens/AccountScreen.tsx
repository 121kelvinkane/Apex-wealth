"use client";
import React from "react";
import { ChevronRight, Shield, Bell, CreditCard, FileText, HelpCircle, LogOut, Crown, Wallet, KeyRound } from "lucide-react";
import { useApp } from "@/lib/context";
import { apiFetch } from "@/lib/api";

const sections = [
  { title: "Profile", items: [
    { label: "Personal Information", icon: Crown, action: "sheet:profile" },
    { label: "Notifications", icon: Bell, action: "sheet:notifications" },
  ]},
  { title: "Security", items: [
    { label: "Two-Factor Authentication", icon: Shield, action: "sheet:2fa" },
    { label: "Change Password", icon: KeyRound, action: "sheet:password" },
    { label: "Active Devices", icon: FileText, action: "sheet:devices" },
  ]},
  { title: "Wallet", items: [
    { label: "Withdrawal Account", icon: CreditCard, action: "sheet:withdrawal" },
    { label: "Payment Methods", icon: Wallet, action: "deposit" },
  ]},
  { title: "Support", items: [
    { label: "Help Center", icon: HelpCircle, action: "sheet:help" },
    { label: "Terms of Service", icon: FileText, action: "sheet:terms" },
    { label: "Risk Disclosures", icon: Shield, action: "sheet:terms" },
  ]},
];

export default function AccountScreen({ onAction }: { onAction: (a: string) => void }) {
  const { user, refresh } = useApp();

  const handleLogout = async () => {
    try {
      await apiFetch("/api/auth/logout", { method: "POST" });
      await refresh(); // This will clear the user and show AuthScreen
    } catch (e) {
      console.error("Logout failed:", e);
    }
  };

  return (
    <>
      <section className="brand-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/10 rounded-full blur-2xl"/>
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-2xl font-bold text-white">
            {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.name || "User"}</h2>
            <p className="text-sm text-white/80">{user?.email}</p>
            <div className="inline-flex items-center gap-1 mt-1.5 bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white">
              <Crown size={11}/> Premium Member
            </div>
          </div>
        </div>
      </section>

      {sections.map((sec)=>(
        <section key={sec.title} className="bg-surface rounded-2xl border border-line shadow-sm overflow-hidden">
          <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide px-4 pt-4 pb-2">{sec.title}</p>
          <div className="divide-y divide-line">
            {sec.items.map((it)=>{ 
              const Icon = it.icon; 
              return (
                <button key={it.label} onClick={()=>onAction(it.action)} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-surface-2 transition-colors text-left">
                  <span className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center text-brand"><Icon size={18}/></span>
                  <span className="flex-1 text-sm font-medium text-ink">{it.label}</span>
                  <ChevronRight size={18} className="text-ink-muted"/>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <button 
        onClick={handleLogout} 
        className="w-full bg-surface border border-line text-danger font-semibold py-3.5 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
      >
        <LogOut size={18}/> Log Out
      </button>
    </>
  );
}