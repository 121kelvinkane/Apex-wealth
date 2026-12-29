"use client";
import React, { useState, useEffect } from "react";
import { Home, Boxes, Users, User } from "lucide-react";
import Header from "@/components/layout/Header";
import SheetModal from "@/components/ui/SheetModal";
import DepositModal from "@/components/ui/DepositModal";
import WithdrawModal from "@/components/ui/WithdrawModal";
import { AppProvider, useApp } from "@/lib/context";
import HomeScreen from "@/components/screens/HomeScreen";
import ProductsScreen from "@/components/screens/ProductsScreen";
import TeamScreen from "@/components/screens/TeamScreen";
import MyTeamScreen from "@/components/screens/MyTeamScreen";
import AccountScreen from "@/components/screens/AccountScreen";
import AuthScreen from "@/components/screens/AuthScreen";

type Nav = "home" | "products" | "team" | "myteam" | "account";
const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "products", label: "Products", icon: Boxes },
  { id: "team", center: true, icon: Users },
  { id: "myteam", label: "My Team", icon: Users },
  { id: "account", label: "Account", icon: User },
] as const;

function Shell() {
  const [activeNav, setActiveNav] = useState<Nav>("home");
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [sheetKey, setSheetKey] = useState<string | null>(null);
  const { transactions, user, loading } = useApp();

  // Reset to home tab whenever user logs in/out
  useEffect(() => {
    if (user) {
      setActiveNav("home");
    }
  }, [user]);

  const onAction = (a: string) => {
    if (a === "deposit") return setIsDepositOpen(true);
    if (a === "withdraw") return setIsWithdrawOpen(true);
    if (a.startsWith("nav:")) return setActiveNav(a.slice(4) as Nav);
    if (a.startsWith("sheet:")) return setSheetKey(a.slice(6));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return <AuthScreen />;

  const sheetData: any = {
    transactions: { title: "Transaction Ledger", rows: transactions.map((t: any) => ({
      icon: t.direction === "CREDIT" ? "up" : "down",
      primary: t.kind, secondary: new Date(t.createdAt).toLocaleString(),
      right: `${t.direction === "CREDIT" ? "+" : "-"}${t.amountMinor}`,
      color: t.direction === "CREDIT" ? "text-success" : "text-danger"
    }))},
    rewards: { title: "Rewards", rows: [
      { icon: "up", primary: "Daily login bonus", secondary: "Claimable", right: "FCFA 250", color: "text-brand" },
    ]},
    messages: { title: "Messages", rows: [
      { icon: "up", primary: "Welcome to Gridbot Premium", secondary: "Support • 3 unread", right: "New", color: "text-brand" },
    ]},
    tasks: { title: "Services & Tasks", rows: [
      { icon: "up", primary: "Verify email", secondary: "Completed", right: "+FCFA 500", color: "text-success" },
    ]},
    account: { title: "Profile", rows: [
      { icon: "up", primary: user.email, secondary: user.role, right: "Edit", color: "text-brand" },
    ]},
  };
  const sheet = sheetKey ? sheetData[sheetKey] : null;

  return (
    <div className="min-h-screen bg-bg pb-28">
      <Header />
      <main key={activeNav} className="max-w-md mx-auto px-4 space-y-4 pt-4 screen-enter">
        {activeNav === "home" && <HomeScreen onAction={onAction} />}
        {activeNav === "products" && <ProductsScreen onAction={onAction} />}
        {activeNav === "team" && <TeamScreen onAction={onAction} />}
        {activeNav === "myteam" && <MyTeamScreen onAction={onAction} />}
        {activeNav === "account" && <AccountScreen onAction={onAction} />}
      </main>
      <nav className="fixed bottom-4 inset-x-0 z-40 px-4">
        <div className="max-w-md mx-auto bg-surface border border-line rounded-full shadow-xl px-3 py-2">
          <div className="grid grid-cols-5 items-center">
            {navItems.map((n: any) => {
              const Icon = n.icon;
              const isActive = activeNav === n.id;
              if (n.center) return (
                <button key={n.id} onClick={()=>setActiveNav(n.id)} className="flex justify-center">
                  <span className={`w-14 h-14 bg-violet text-white rounded-full flex items-center justify-center shadow-lg -mt-7 transition-transform ${isActive ? "scale-110 ring-4 ring-violet/20" : "hover:scale-105 active:scale-95"}`}>
                    <Icon size={24}/>
                  </span>
                </button>
              );
              return (
                <button key={n.id} onClick={()=>setActiveNav(n.id)} className="flex justify-center">
                  <span className={`flex flex-col items-center gap-0.5 rounded-full px-4 py-2 transition-all ${isActive ? "bg-brand text-brand-contrast shadow-sm" : "text-ink hover:text-brand"}`}>
                    <Icon size={20}/>
                    <span className="text-[11px] font-semibold">{n.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
      <SheetModal open={!!sheet} title={sheet?.title || ""} onClose={()=>setSheetKey(null)}>
        {sheet && <div className="space-y-1">{sheet.rows.map((r: any, i: number) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-line last:border-0">
            <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-brand font-bold">{r.icon === "up" ? "↑" : "↓"}</div>
            <div className="flex-1 min-w-0"><p className="text-sm font-medium text-ink truncate">{r.primary}</p><p className="text-xs text-ink-muted">{r.secondary}</p></div>
            <span className={`text-sm font-semibold ${r.color}`}>{r.right}</span>
          </div>
        ))}</div>}
      </SheetModal>
      <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />
      <WithdrawModal isOpen={isWithdrawOpen} onClose={() => setIsWithdrawOpen(false)} />
    </div>
  );
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>;
}