"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_ARTICLES } from "@/lib/queries";
import { useDebounce } from "@/hooks/useDebounce";
import Card from "@/components/ui/Card";
import SkeletonLoader from "@/components/ui/SkeletonLoader";

interface Article {
  documentId: string;
  title: string;
  description: string;
  publishedAt: string;
  slug: string;
}

const PER_PAGE = 6;

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  } catch { return dateStr; }
}

export default function NewsClient() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "az">("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  const { data, loading, error, refetch } = useQuery(GET_ARTICLES, {
    fetchPolicy: "cache-and-network",
  });

  const articles: Article[] = data?.articles || [];

  useEffect(() => {
    const q = searchParams.get("q") || "";
    setSearch(q);
    setCurrentPage(1);
  }, [searchParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const filtered = useMemo(() => {
    return articles
      .filter((a) =>
        a.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (a.description || "").toLowerCase().includes(debouncedSearch.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === "az") return a.title.localeCompare(b.title);
        const da = new Date(a.publishedAt).getTime();
        const db = new Date(b.publishedAt).getTime();
        return sortBy === "newest" ? db - da : da - db;
      });
  }, [articles, debouncedSearch, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  if (loading && articles.length === 0) {
    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ marginBottom: "36px" }}>
          <div style={{ width: "120px", height: "12px", background: "#e2e2ee", borderRadius: "99px", marginBottom: "12px" }} />
          <div style={{ width: "260px", height: "42px", background: "#e2e2ee", borderRadius: "8px", marginBottom: "12px" }} />
          <div style={{ width: "80px", height: "16px", background: "#e2e2ee", borderRadius: "6px" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {Array.from({ length: 6 }).map((_, i) => <SkeletonLoader key={i} />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#1a1a2e", marginBottom: "12px" }}>Failed to load articles</h2>
        <p style={{ color: "#9494b0", marginBottom: "24px", fontSize: "14px" }}>{error.message}</p>
        <button onClick={() => refetch()} style={{
          padding: "10px 24px", background: "#e94560", color: "#fff",
          border: "none", borderRadius: "10px", fontWeight: "600", fontSize: "14px", cursor: "pointer",
        }}>Try Again</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>

      <div style={{ marginBottom: "36px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <p style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>Latest Updates</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: "700", color: "#1a1a2e", lineHeight: "1.2", marginBottom: "12px" }}>
            News & Articles
          </h1>
          <p style={{ color: "#5a5a7a", fontSize: "16px" }}>
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            {debouncedSearch && <span> for <strong style={{ color: "#1a1a2e" }}>"{debouncedSearch}"</strong></span>}
          </p>
        </div>
        <button onClick={() => refetch()} style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "8px 16px", borderRadius: "8px",
          border: "1.5px solid #e2e2ee", background: "#fff",
          color: "#5a5a7a", fontSize: "13px", fontWeight: "500", cursor: "pointer",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>
          </svg>
          Refresh
        </button>
      </div>

      <div style={{ display: "flex", gap: "12px", marginBottom: "32px", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: "220px" }}>
          <svg style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }}
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9494b0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text" placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "11px 16px 11px 40px",
              border: "1.5px solid #e2e2ee", borderRadius: "10px",
              fontSize: "14px", color: "#1a1a2e", background: "#fff",
              outline: "none", boxSizing: "border-box", transition: "border-color 200ms ease",
            }}
            onFocus={(e) => e.target.style.borderColor = "#e94560"}
            onBlur={(e) => e.target.style.borderColor = "#e2e2ee"}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{
              position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
              background: "#f0f0f8", border: "none", borderRadius: "50%",
              width: "22px", height: "22px", cursor: "pointer", fontSize: "13px",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#5a5a7a",
            }}>×</button>
          )}
        </div>
        <select value={sortBy} onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setCurrentPage(1); }}
          style={{ padding: "11px 16px", border: "1.5px solid #e2e2ee", borderRadius: "10px", fontSize: "14px", background: "#fff", color: "#1a1a2e", cursor: "pointer", outline: "none" }}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">A → Z</option>
        </select>
      </div>

      {loading && articles.length > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 16px", background: "rgba(233,69,96,0.06)", borderRadius: "8px", marginBottom: "20px", fontSize: "13px", color: "#e94560", fontWeight: "500" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "spin 1s linear infinite" }}>
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
          Refreshing...
        </div>
      )}

      {paginated.length === 0 && !loading ? (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
          <p style={{ fontSize: "18px", fontWeight: "600", color: "#1a1a2e", marginBottom: "8px" }}>No articles found</p>
          <p style={{ fontSize: "14px", color: "#9494b0", marginBottom: "20px" }}>
            {articles.length === 0 ? "No articles in Strapi yet." : "Try a different search term."}
          </p>
          {search && (
            <button onClick={() => setSearch("")} style={{ padding: "10px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: "10px", fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px", marginBottom: "40px" }}>
          {paginated.map((article) => (
            <Link key={article.documentId} href={`/news/${article.slug}`} style={{ textDecoration: "none" }}>
              <Card title={article.title} description={article.description} date={formatDate(article.publishedAt)} />
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
            <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}
              style={{ padding: "10px 18px", borderRadius: "10px", border: "1.5px solid #e2e2ee", background: "#fff", color: currentPage === 1 ? "#c0c0d8" : "#1a1a2e", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontSize: "14px", fontWeight: "500" }}>
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} onClick={() => setCurrentPage(page)} style={{ width: "40px", height: "40px", borderRadius: "10px", border: currentPage === page ? "none" : "1.5px solid #e2e2ee", background: currentPage === page ? "#e94560" : "#fff", color: currentPage === page ? "#fff" : "#1a1a2e", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>{page}</button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}
              style={{ padding: "10px 18px", borderRadius: "10px", border: "1.5px solid #e2e2ee", background: "#fff", color: currentPage === totalPages ? "#c0c0d8" : "#1a1a2e", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontSize: "14px", fontWeight: "500" }}>
              Next →
            </button>
          </div>
          <p style={{ textAlign: "center", fontSize: "13px", color: "#9494b0", marginTop: "16px" }}>
            Showing {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filtered.length)} of {filtered.length} articles
          </p>
        </>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
