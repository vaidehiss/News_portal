"use client";
import { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{
      position: "fixed", bottom: "32px", right: "32px", zIndex: 100,
      width: "44px", height: "44px", borderRadius: "50%",
      background: "#1a1a2e", color: "#fff", border: "none",
      cursor: "pointer", fontSize: "18px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} title="Back to top">↑</button>
  );
}
