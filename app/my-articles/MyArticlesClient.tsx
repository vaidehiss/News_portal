"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { useTheme } from "@/lib/theme";
import { GET_ARTICLES } from "@/lib/queries";
import { useSearch } from "@/hooks/useSearch";
import { usePagination } from "@/hooks/usePagination";

interface Article {
  documentId: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  slug: string;
}

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric",
    });
  } catch { return d; }
}

function SkeletonCard({ border, cardBg }: { border: string; cardBg: string }) {
  const pulse: React.CSSProperties = {
    background: "linear-gradient(90deg, #e8e8f0 25%, #d8d8e8 50%, #e8e8f0 75%)",
    backgroundSize: "800px 100%",
    animation: "shimmer 1.4s infinite",
    borderRadius: "6px",
  };
  return (
    <div style={{ background: cardBg, border: `1.5px solid ${border}`, borderRadius: "14px", padding: "22px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
        <div style={{ ...pulse, width: "80px", height: "20px" }} />
        <div style={{ ...pulse, width: "70px", height: "16px" }} />
      </div>
      <div style={{ ...pulse, width: "100%", height: "22px", marginBottom: "8px" }} />
      <div style={{ ...pulse, width: "70%", height: "22px", marginBottom: "14px" }} />
      <div style={{ ...pulse, width: "100%", height: "14px", marginBottom: "6px" }} />
      <div style={{ ...pulse, width: "85%", height: "14px", marginBottom: "18px" }} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ ...pulse, width: "90px", height: "14px" }} />
        <div style={{ ...pulse, width: "60px", height: "14px" }} />
      </div>
    </div>
  );
}

export default function MyArticlesClient() {
  const { dark } = useTheme();

  const bg     = dark ? "#0f0f1a" : "#f8f8f6";
  const cardBg = dark ? "#1a1a2e" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text   = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.5)" : "#5a5a7a";

  const { data, loading, error, refetch } = useQuery(GET_ARTICLES, {
    fetchPolicy: "cache-and-network",
  });

  const articles: Article[] = data?.articles ?? [];

  const { query, setQuery, results: searched } = useSearch(articles, ["title", "description"]);

  const [sortKey, setSortKey] = useState<"publishedAt" | "title">("publishedAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const sorted = useMemo(() => {
    return [...searched].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [searched, sortKey, sortOrder]);

  const { page, totalPages, paginated, goTo, next, prev, reset } = usePagination(sorted, 6);

  const handleSearch = (val: string) => { setQuery(val); reset(); };
  const handleSort = (key: "publishedAt" | "title") => {
    if (key === sortKey) setSortOrder(o => o === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortOrder("desc"); }
    reset();
  };

  return (
    <div style={{ background: bg, minHeight: "100vh" }}>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position:  400px 0; }
        }
      `}</style>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", color: "#e94560", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "6px" }}>
              Strapi + GraphQL
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: "700", color: text, margin: 0 }}>
              My Articles
            </h1>
          </div>
          <button
            onClick={() => refetch()}
            style={{ padding: "10px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: "10px", fontWeight: "600", fontSize: "13px", cursor: "pointer" }}
          >
            Refresh
          </button>
        </div>

        {error && (
          <div style={{ background: "rgba(233,69,96,0.08)", border: "1.5px solid rgba(233,69,96,0.3)", borderRadius: "12px", padding: "20px 24px", marginBottom: "24px", color: "#e94560", fontSize: "14px" }}>
            GraphQL Error: {error.message}
            <button onClick={() => refetch()} style={{ marginLeft: "16px", padding: "6px 14px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontSize: "12px", cursor: "pointer" }}>
              Retry
            </button>
          </div>
        )}

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "220px" }}>
            <svg style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9494b0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              placeholder="Search articles..."
              value={query}
              onChange={e => handleSearch(e.target.value)}
              style={{ width: "100%", padding: "11px 16px 11px 40px", border: `1.5px solid ${border}`, borderRadius: "10px", fontSize: "14px", color: text, background: cardBg, outline: "none", boxSizing: "border-box" }}
              onFocus={e => (e.target.style.borderColor = "#e94560")}
              onBlur={e => (e.target.style.borderColor = border)}
            />
          </div>

          {(["publishedAt", "title"] as const).map(key => (
            <button
              key={key}
              onClick={() => handleSort(key)}
              style={{
                padding: "11px 16px",
                border: `1.5px solid ${sortKey === key ? "#e94560" : border}`,
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: "600",
                background: sortKey === key ? "rgba(233,69,96,0.08)" : cardBg,
                color: sortKey === key ? "#e94560" : subtle,
                cursor: "pointer",
              }}
            >
              {key === "publishedAt" ? "Date" : "Title"}
              {sortKey === key ? (sortOrder === "asc" ? " ↑" : " ↓") : ""}
            </button>
          ))}

          <span style={{ fontSize: "13px", color: subtle, whiteSpace: "nowrap" }}>
            {sorted.length} article{sorted.length !== 1 ? "s" : ""}
          </span>
        </div>

        {loading && !data && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} border={border} cardBg={cardBg} />
            ))}
          </div>
        )}

        {!loading && sorted.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 24px", background: cardBg, borderRadius: "16px", border: `1px solid ${border}` }}>
            <div style={{ fontSize: "56px", marginBottom: "16px" }}>📭</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: text, marginBottom: "10px" }}>
              {query ? "No results found" : "No articles yet"}
            </h2>
            <p style={{ fontSize: "15px", color: subtle }}>
              {query ? `No articles matching "${query}"` : "Add articles in your Strapi admin panel."}
            </p>
          </div>
        )}

        {paginated.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
            {paginated.map(article => (
              <div
                key={article.documentId}
                style={{ background: cardBg, border: `1.5px solid ${border}`, borderRadius: "14px", overflow: "hidden", transition: "transform 200ms, box-shadow 200ms" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(0,0,0,0.10)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div style={{ padding: "22px 22px 18px" }}>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "12px" }}>
                    <span style={{ fontSize: "11px", color: subtle }}>{formatDate(article.publishedAt)}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700", color: text, lineHeight: "1.4", marginBottom: "10px" }}>
                    {article.title}
                  </h3>
                  {article.description && (
                    <p style={{ fontSize: "13px", color: subtle, lineHeight: "1.6", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", marginBottom: "16px" }}>
                      {article.description}
                    </p>
                  )}
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <Link href={`/news/${article.slug}`} style={{ fontSize: "13px", fontWeight: "700", color: "#e94560", textDecoration: "none" }}>
                      Read →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "40px" }}>
            <button onClick={prev} disabled={page === 1}
              style={{ padding: "9px 16px", border: `1.5px solid ${border}`, borderRadius: "10px", background: cardBg, color: page === 1 ? subtle : text, cursor: page === 1 ? "not-allowed" : "pointer", fontSize: "13px", fontWeight: "600" }}>
              ← Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => goTo(i + 1)}
                style={{ padding: "9px 14px", border: `1.5px solid ${page === i + 1 ? "#e94560" : border}`, borderRadius: "10px", background: page === i + 1 ? "#e94560" : cardBg, color: page === i + 1 ? "#fff" : text, cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                {i + 1}
              </button>
            ))}
            <button onClick={next} disabled={page === totalPages}
              style={{ padding: "9px 16px", border: `1.5px solid ${border}`, borderRadius: "10px", background: cardBg, color: page === totalPages ? subtle : text, cursor: page === totalPages ? "not-allowed" : "pointer", fontSize: "13px", fontWeight: "600" }}>
              Next →
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
