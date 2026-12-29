"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "./api";

type User = { id: string; email: string; name: string | null; role: string; kycStatus: string } | null;
type Tx = { id: string; kind: string; direction: string; amountMinor: string; reference: string; status: string; createdAt: string };

interface AppCtx {
  user: User;
  balance: string;
  transactions: Tx[];
  refresh: () => Promise<void>;
  loading: boolean;
}
const Ctx = createContext<AppCtx>({ user: null, balance: "0", transactions: [], refresh: async () => {}, loading: true });

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [balance, setBalance] = useState("0");
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const [me, bal, txs] = await Promise.all([
        apiFetch<{ user: User }>("/api/auth/me").catch(() => ({ user: null })),
        apiFetch<{ balanceMinor: string }>("/api/balance").catch(() => ({ balanceMinor: "0" })),
        apiFetch<{ transactions: Tx[] }>("/api/transactions").catch(() => ({ transactions: [] })),
      ]);
      setUser(me.user);
      setBalance(bal.balanceMinor);
      setTransactions(txs.transactions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  return <Ctx.Provider value={{ user, balance, transactions, refresh, loading }}>{children}</Ctx.Provider>;
}
export const useApp = () => useContext(Ctx);