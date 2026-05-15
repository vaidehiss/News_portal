"use client";
import { useState, InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export default function Input({ label, error, hint, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      {label && (
        <label style={{ fontSize: "13px", fontWeight: "600", color: "#1a1a2e" }}>
          {label}
        </label>
      )}
      <input
        {...props}
        onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        style={{
          padding: "11px 14px",
          border: `1.5px solid ${error ? "#e94560" : focused ? "#1a1a2e" : "#e2e2ee"}`,
          borderRadius: "10px", fontSize: "14px", color: "#1a1a2e",
          background: "#fff", outline: "none", width: "100%",
          fontFamily: "'DM Sans', sans-serif",
          transition: "border-color 200ms ease",
          boxSizing: "border-box",
          ...props.style,
        }}
      />
      {error && <p style={{ fontSize: "12px", color: "#e94560" }}>{error}</p>}
      {hint && !error && <p style={{ fontSize: "12px", color: "#9494b0" }}>{hint}</p>}
    </div>
  );
}
