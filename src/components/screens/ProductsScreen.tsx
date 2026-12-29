"use client";
import React, { useState } from "react";
import { PlayCircle, Gift, ArrowRight, X, ExternalLink } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/lib/context";

export default function ProductsScreen({ onAction }: { onAction: (a: string) => void }) {
  const [isWatching, setIsWatching] = useState(false);
  const [message, setMessage] = useState("");
  const { refresh } = useApp();

  const handleWatchAd = async () => {
    setIsWatching(true);
    setMessage("Loading partner offer...");
    
    // Simulate 5-second "Ad" view
    setTimeout(async () => {
      try {
        setMessage("Verifying completion...");
        await apiFetch("/api/rewards/ad-watch", { method: "POST" });
        await refresh();
        setMessage("Success! +50 FCFA added to your wallet.");
      } catch (e) {
        setMessage("Reward failed. Please try again.");
      } finally {
        setIsWatching(false);
        setTimeout(() => setMessage(""), 3000);
      }
    }, 5000);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-ink">Investment Products</h2>
      
      {/* Standard Product Cards */}
      <div className="bg-surface p-4 rounded-2xl border border-line shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-ink">Gridbot Alpha</span>
          <span className="text-xs bg-brand/10 text-brand px-2 py-1 rounded-full">8% APY</span>
        </div>
        <p className="text-sm text-ink-muted mb-3">Low-risk automated trading strategy.</p>
        <button onClick={() => onAction("deposit")} className="w-full bg-surface-2 hover:bg-line text-ink text-sm font-medium py-2 rounded-lg transition-colors">
          Invest Now
        </button>
      </div>

      {/* PARTNER OFFER / REWARD CARD */}
      <div className="bg-gradient-to-r from-violet/10 to-blue/10 p-4 rounded-2xl border border-violet/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Gift size={64} />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <ExternalLink className="text-violet" size={20} />
            <h3 className="font-bold text-ink">Partner Rewards</h3>
          </div>
          
          <p className="text-sm text-ink-muted mb-4">
            View a sponsored partner offer and receive <span className="font-bold text-violet">+50 FCFA</span> instantly.
          </p>

          {message && (
            <div className={`text-xs mb-3 p-2 rounded ${message.includes("Success") ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
              {message}
            </div>
          )}

          {!isWatching ? (
            <button 
              onClick={handleWatchAd} 
              className="w-full bg-violet hover:bg-violet/90 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <PlayCircle size={18} />
              View Offer & Earn
            </button>
          ) : (
            <div className="w-full h-48 bg-black/5 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-violet/30 relative">
              <div className="w-12 h-12 border-4 border-violet border-t-transparent rounded-full animate-spin mb-3"/>
              <p className="text-sm font-medium text-ink">Viewing Partner Offer...</p>
              <p className="text-xs text-ink-muted mt-1">Reward unlocks in 5s</p>
              
              <button 
                onClick={() => setIsWatching(false)} 
                className="absolute top-2 right-2 p-1 bg-white/10 rounded-full text-ink-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}