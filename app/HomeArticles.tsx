"use client";

import Link from "next/link";
import { useState } from "react";

interface Article {
  documentId: string;
  title: string;
  description: string;
  publishedAt: string;
  slug: string;
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  } catch { return dateStr; }
}

function ArticleCard({ article }: { article: Article }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={`/news/${article.slug}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: "#ffffff",
          border: `1.5px solid ${hovered ? "#e94560" : "#e2e2ee"}`,
          borderRadius: "16px", padding: "24px",
          transition: "all 250ms ease", cursor: "pointer",
          height: "100%", display: "flex", flexDirection: "column", gap: "12px",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered ? "0 12px 40px rgba(26,26,46,0.1)" : "none",
        }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontSize: "10px", fontWeight: "700", color: "#e94560",
            background: "rgba(233,69,96,0.08)", padding: "3px 10px",
            borderRadius: "99px", textTransform: "uppercase", letterSpacing: "0.5px",
          }}>Article</span>
          <span style={{ fontSize: "11px", color: "#9494b0" }}>{formatDate(article.publishedAt)}</span>
        </div>
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "18px", fontWeight: "600", color: "#1a1a2e",
          lineHeight: "1.4", flex: 1,
        }}>{article.title}</h3>
        {article.description && (
          <p style={{
            fontSize: "13px", color: "#5a5a7a", lineHeight: "1.6",
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>{article.description}</p>
        )}
        <span style={{ fontSize: "13px", fontWeight: "600", color: "#e94560" }}>
          Read more {hovered ? "→→" : "→"}
        </span>
      </div>
    </Link>
  );
}

export default function HomeArticles({ articles }: { articles: Article[] }) {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "40px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <p style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
            Latest from CMS
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: "700", color: "#1a1a2e" }}>
            Recent Articles
          </h2>
        </div>
        <Link href="/my-articles" style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          padding: "10px 20px", borderRadius: "8px",
          border: "1.5px solid #e2e2ee", background: "#fff",
          color: "#1a1a2e", textDecoration: "none",
          fontSize: "13px", fontWeight: "600",
        }}>View all →</Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
        {articles.map((article) => (
          <ArticleCard key={article.documentId} article={article} />
        ))}
      </div>
    </div>
  );
}
