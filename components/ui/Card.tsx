"use client";
import { useState } from "react";

export interface CardProps {
  title: string;
  description?: string;
  date?: string;
  source?: string;
  imageUrl?: string;
  tag?: string;
  slug?: string;
}

export default function Card({ title, description, date, source, imageUrl, tag }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        border: `1.5px solid ${hovered ? "#e94560" : "#e2e2ee"}`,
        borderRadius: "16px", overflow: "hidden",
        transition: "all 250ms cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 40px rgba(26,26,46,0.12)" : "0 1px 4px rgba(26,26,46,0.06)",
        display: "flex", flexDirection: "column", height: "100%",
        cursor: "pointer",
      }}>
      {imageUrl && (
        <div style={{ height: "200px", overflow: "hidden", background: "#f0f0f8" }}>
          <img src={imageUrl} alt={title}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transition: "transform 400ms ease",
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
            onError={(e: any) => e.target.parentElement.style.display = "none"}
          />
        </div>
      )}
      <div style={{ padding: "20px 22px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {(tag || source) && (
            <span style={{
              fontSize: "10px", fontWeight: "700", color: "#e94560",
              background: "rgba(233,69,96,0.08)", padding: "3px 10px",
              borderRadius: "99px", textTransform: "uppercase", letterSpacing: "0.6px",
            }}>
              {tag || source}
            </span>
          )}
          {date && (
            <span style={{ fontSize: "11px", color: "#9494b0", marginLeft: "auto" }}>
              {date}
            </span>
          )}
        </div>
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "16px", fontWeight: "600", color: "#1a1a2e",
          lineHeight: "1.45", flex: 1,
          display: "-webkit-box", WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {title}
        </h3>
        {description && (
          <p style={{
            fontSize: "13px", color: "#5a5a7a", lineHeight: "1.65",
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {description}
          </p>
        )}
        <div style={{
          display: "flex", alignItems: "center", gap: "4px",
          fontSize: "12px", fontWeight: "600", color: "#e94560", marginTop: "4px",
        }}>
          Read more
          <span style={{
            transition: "transform 200ms",
            transform: hovered ? "translateX(4px)" : "none",
            display: "inline-block",
          }}>→</span>
        </div>
      </div>
    </div>
  );
}
