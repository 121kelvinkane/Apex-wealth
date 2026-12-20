"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "modern-clean" | "premium-dark" | "elegant";
const ThemeCtx = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({
  theme: "modern-clean",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("modern-clean");

  useEffect(() => {
    const saved = (localStorage.getItem("gridbot-theme") as Theme) || "modern-clean";
    setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gridbot-theme", theme);
  }, [theme]);

  return <ThemeCtx.Provider value={{ theme, setTheme }}>{children}</ThemeCtx.Provider>;
}

export const useTheme = () => useContext(ThemeCtx);
