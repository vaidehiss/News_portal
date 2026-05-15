"use client";
import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(26,26,46,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px",
      }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff", borderRadius: "20px",
          width: "100%", maxWidth: "520px",
          boxShadow: "0 24px 64px rgba(26,26,46,0.2)",
          animation: "fadeIn 0.2s ease",
        }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "24px 28px", borderBottom: "1px solid #e2e2ee",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "20px", fontWeight: "700", color: "#1a1a2e",
          }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "#f6f6fb", border: "none", borderRadius: "50%",
              width: "36px", height: "36px", fontSize: "18px",
              cursor: "pointer", color: "#5a5a7a",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
            ×
          </button>
        </div>
        <div style={{ padding: "28px" }}>{children}</div>
      </div>
    </div>
  );
}
