"use client";
import { useBookmarks } from "@/lib/bookmarks";
import Link from "next/link";
import { useState } from "react";

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  try { return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  catch { return dateStr; }
}

export default function SavedPage() {
  const { bookmarks, toggle } = useBookmarks();
  const [filter, setFilter] = useState<"all" | "article" | "news">("all");

  const filtered = filter === "all" ? bookmarks : bookmarks.filter((b) => b.type === filter);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <p style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>Your Collection</p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: "700", color: "#1a1a2e", marginBottom: "8px" }}>
              Saved Articles
            </h1>
            <p style={{ color: "#5a5a7a", fontSize: "15px" }}>{bookmarks.length} saved</p>
          </div>
          {bookmarks.length > 0 && (
            <div style={{ display: "flex", gap: "8px" }}>
              {(["all", "article", "news"] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "7px 16px", borderRadius: "99px", fontSize: "13px", fontWeight: "500",
                  cursor: "pointer", border: `1.5px solid ${filter === f ? "#e94560" : "#e2e2ee"}`,
                  background: filter === f ? "#e94560" : "#fff",
                  color: filter === f ? "#fff" : "#5a5a7a", transition: "all 150ms",
                  textTransform: "capitalize",
                }}>{f === "all" ? `All (${bookmarks.length})` : f === "article" ? `My Articles (${bookmarks.filter(b=>b.type==="article").length})` : `World News (${bookmarks.filter(b=>b.type==="news").length})`}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🔖</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1a1a2e", marginBottom: "12px" }}>No saved articles yet</h2>
          <p style={{ color: "#9494b0", fontSize: "15px", marginBottom: "32px" }}>Click the bookmark icon on any article to save it here.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/my-articles" style={{ padding: "12px 28px", background: "#e94560", color: "#fff", borderRadius: "10px", textDecoration: "none", fontWeight: "600", fontSize: "14px" }}>Browse Articles</Link>
            <Link href="/world-news" style={{ padding: "12px 28px", background: "#1a1a2e", color: "#fff", borderRadius: "10px", textDecoration: "none", fontWeight: "600", fontSize: "14px" }}>World News</Link>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px" }}>
          {filtered.map((item) => (
            <SavedCard key={item.id} item={item} onRemove={() => toggle(item)} />
          ))}
        </div>
      )}
    </div>
  );
}

function SavedCard({ item, onRemove }: { item: any; onRemove: () => void }) {
  const [hovered, setHovered] = useState(false);
  const href = item.type === "article" ? `/news/${item.slug}` : item.url;
  const isExternal = item.type === "news";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff", borderRadius: "16px", overflow: "hidden",
        border: `1.5px solid ${hovered ? "#e94560" : "#e2e2ee"}`,
        transition: "all 250ms ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 12px 40px rgba(26,26,46,0.1)" : "none",
        display: "flex", flexDirection: "column",
      }}>
      {item.urlToImage && (
        <div style={{ height: "180px", overflow: "hidden", background: "#f0f0f8" }}>
          <img src={item.urlToImage} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 400ms", transform: hovered ? "scale(1.04)" : "scale(1)" }}
            onError={(e: any) => e.target.parentElement.style.display = "none"} />
        </div>
      )}
      <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontSize: "10px", fontWeight: "700",
            color: item.type === "article" ? "#e94560" : "#0077b5",
            background: item.type === "article" ? "rgba(233,69,96,0.08)" : "rgba(0,119,181,0.08)",
            padding: "3px 10px", borderRadius: "99px", textTransform: "uppercase", letterSpacing: "0.5px",
          }}>{item.type === "article" ? "Article" : item.source || "News"}</span>
          <button onClick={onRemove} title="Remove bookmark" style={{
            background: "rgba(233,69,96,0.08)", border: "none", borderRadius: "8px",
            width: "30px", height: "30px", cursor: "pointer", fontSize: "15px",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#e94560", transition: "background 150ms",
          }}>🗑</button>
        </div>
        <h3 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: "600",
          color: "#1a1a2e", lineHeight: "1.45", flex: 1,
          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>{item.title}</h3>
        {item.description && (
          <p style={{ fontSize: "13px", color: "#5a5a7a", lineHeight: "1.6", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.description}</p>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontSize: "11px", color: "#9494b0" }}>{formatDate(item.publishedAt)}</span>
          {isExternal ? (
            <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textDecoration: "none" }}>Read →</a>
          ) : (
            <Link href={href} style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textDecoration: "none" }}>Read →</Link>
          )}
        </div>
      </div>
    </div>
  );
}
