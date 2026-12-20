"use client";
import React from "react";

export default function Sparkline({ positive = true }: { positive?: boolean }) {
  const pts = positive ? "0,20 12,14 24,16 36,8 48,10 60,2" : "0,8 12,12 24,10 36,16 48,14 60,20";
  return (
    <svg width="64" height="24" viewBox="0 0 60 24" fill="none" className="overflow-visible">
      <polyline points={pts} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
