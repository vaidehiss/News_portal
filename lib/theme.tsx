"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface ThemeCtx { dark: boolean; toggle: () => void; }
const Ctx = createContext<ThemeCtx>({ dark: false, toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("np_theme");
      if (stored === "dark") setDark(true);
    } catch {}
  }, []);
  const toggle = () => {
    setDark(d => {
      const next = !d;
      try { localStorage.setItem("np_theme", next ? "dark" : "light"); } catch {}
      return next;
    });
  };
  useEffect(() => {
    document.body.style.background = dark ? "#0f0f1a" : "";
    document.body.style.color = dark ? "#e8e8f0" : "";
  }, [dark]);
  return <Ctx.Provider value={{ dark, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
