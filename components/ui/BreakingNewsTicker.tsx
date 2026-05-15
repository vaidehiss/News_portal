"use client";
import { useState, useEffect } from "react";

export default function BreakingNewsTicker() {
  const [headlines, setHeadlines] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    fetch("/api/world-news?category=general&country=in&pageSize=5")
      .then((r) => r.json())
      .then((d) => {
        const titles = (d.articles || []).slice(0, 6).map((a: any) => a.title).filter(Boolean);
        if (titles.length) setHeadlines(titles);
      })
      .catch(() => {});
  }, []);

  if (!visible || headlines.length === 0) return null;

  const marqueeText = headlines.join("   •   ");

  return (
    <div style={{
      background: "linear-gradient(90deg, #e94560, #c73652)",
      color: "#fff", height: "36px",
      display: "flex", alignItems: "center",
      overflow: "hidden", position: "relative",
      zIndex: 49,
    }}>
      {/* BREAKING label */}
      <div style={{
        flexShrink: 0, padding: "0 16px",
        background: "#1a1a2e", height: "100%",
        display: "flex", alignItems: "center", gap: "6px",
        fontSize: "11px", fontWeight: "800",
        textTransform: "uppercase", letterSpacing: "1.5px",
        whiteSpace: "nowrap", zIndex: 2,
      }}>
        <span style={{
          width: "7px", height: "7px", borderRadius: "50%",
          background: "#e94560",
          animation: "pulse 1.2s ease-in-out infinite",
          display: "inline-block", flexShrink: 0,
        }} />
        Breaking
      </div>

      {/* Scrolling text */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div style={{
          display: "flex", whiteSpace: "nowrap",
          animation: "ticker 40s linear infinite",
        }}>
          <span style={{ fontSize: "12px", fontWeight: "500", padding: "0 40px", letterSpacing: "0.2px" }}>
            {marqueeText} &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; {marqueeText}
          </span>
        </div>
      </div>

      {/* Close */}
      <button onClick={() => setVisible(false)} style={{
        flexShrink: 0, background: "rgba(0,0,0,0.2)",
        border: "none", color: "#fff", cursor: "pointer",
        width: "36px", height: "36px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "16px", transition: "background 150ms",
      }}>×</button>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}
