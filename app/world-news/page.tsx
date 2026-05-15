"use client";
import { useState, useEffect, useMemo, useCallback } from "react";
import { useBookmarks } from "@/lib/bookmarks";
import { useTheme } from "@/lib/theme";

const CATEGORIES = ["general","business","technology","sports","health","entertainment","science"];
const CATEGORY_ICONS: Record<string,string> = { general:"🗞️",business:"💼",technology:"💻",sports:"⚽",health:"🏥",entertainment:"🎬",science:"🔬" };
const COUNTRIES = [
  { code:"in", label:"🇮🇳 India" },{ code:"us", label:"🇺🇸 USA" },
  { code:"gb", label:"🇬🇧 UK" },{ code:"au", label:"🇦🇺 Australia" },{ code:"ca", label:"🇨🇦 Canada" },
];
const TIME_FILTERS = [
  { label: "All Time", value: "all" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
];

function isWithin(dateStr: string, filter: string) {
  if (filter === "all") return true;
  if (!dateStr) return false;
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return false;
  const now = new Date();
  if (filter === "today") {
    const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    return date >= dayAgo;
  }
  if (filter === "week") {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return date >= weekAgo;
  }
  if (filter === "month") {
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    return date >= monthAgo;
  }
  return true;
}

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" }); }
  catch { return d; }
}

function ShareMenu({ article, dark }: { article: any; dark: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const url = article.url;
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const menuBg = dark ? "#1a1a2e" : "#fff";
  const menuText = dark ? "#e8e8f0" : "#1a1a2e";

  const copy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  const openLink = (e: React.MouseEvent, href: string) => {
    e.stopPropagation();
    window.open(href, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div style={{ position: "relative" }} onClick={e => e.stopPropagation()}>
      <button onClick={e => { e.stopPropagation(); setOpen(o => !o); }}
        style={{ background: dark ? "rgba(255,255,255,0.08)" : "#f0f0f8", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", cursor: "pointer", color: dark ? "#e8e8f0" : "#5a5a7a" }}>
        ↗ Share
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 10 }} />
          <div style={{ position: "absolute", bottom: "110%", right: 0, background: menuBg, border: `1px solid ${border}`, borderRadius: "12px", padding: "8px", boxShadow: "0 8px 32px rgba(0,0,0,0.15)", zIndex: 20, minWidth: "160px", display: "flex", flexDirection: "column", gap: "2px" }}>
            {[
              { label: "📱 WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(article.title + " " + url)}` },
              { label: "𝕏 Twitter", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(url)}` },
              { label: "in LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
            ].map(item => (
              <button key={item.label} onClick={e => openLink(e, item.href)}
                style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "8px", fontSize: "13px", color: menuText, fontWeight: "500", background: "transparent", border: "none", cursor: "pointer", textAlign: "left", width: "100%" }}
                onMouseEnter={e => e.currentTarget.style.background = dark ? "rgba(255,255,255,0.06)" : "#f6f6fb"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                {item.label}
              </button>
            ))}
            <button onClick={copy}
              style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "8px", fontSize: "13px", color: copied ? "#22c55e" : menuText, fontWeight: "500", background: "transparent", border: "none", cursor: "pointer", textAlign: "left", width: "100%" }}
              onMouseEnter={e => e.currentTarget.style.background = dark ? "rgba(255,255,255,0.06)" : "#f6f6fb"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              {copied ? "✓ Copied!" : "🔗 Copy link"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ArticleCard({ article, isNew }: { article: any; isNew?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [highlight, setHighlight] = useState(isNew || false);
  const { toggle, isSaved } = useBookmarks();
  const { dark } = useTheme();
  const saved = isSaved(article.url);
  const cardBg = dark ? "#1a1a2e" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.5)" : "#5a5a7a";

  useEffect(() => {
    if (isNew) {
      setHighlight(true);
      const t = setTimeout(() => setHighlight(false), 3000);
      return () => clearTimeout(t);
    }
  }, [isNew]);

  const openArticle = () => window.open(article.url, "_blank", "noopener,noreferrer");

  return (
    <div
      onClick={openArticle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: highlight ? (dark ? "#1a2a1a" : "#f0fff4") : cardBg,
        border: `1.5px solid ${highlight ? "#22c55e" : hovered ? "#e94560" : border}`,
        borderRadius: "12px", overflow: "hidden", transition: "all 400ms ease",
        height: "100%", display: "flex", flexDirection: "column", cursor: "pointer",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: highlight ? "0 0 0 3px rgba(34,197,94,0.15)" : hovered ? "0 12px 40px rgba(26,26,46,0.12)" : "none",
      }}>
      {highlight && (
        <div style={{ background: "#22c55e", padding: "4px 12px", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fff", animation: "pulse 1s infinite" }} />
          <span style={{ fontSize: "10px", fontWeight: "700", color: "#fff", letterSpacing: "1px", textTransform: "uppercase" }}>New Article</span>
        </div>
      )}
      {article.urlToImage && (
        <div style={{ height: "180px", overflow: "hidden", background: "#f0f0f8", flexShrink: 0, position: "relative" }}>
          <img src={article.urlToImage} alt={article.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 400ms", transform: hovered ? "scale(1.05)" : "scale(1)" }}
            onError={(e: any) => { e.target.parentElement.style.display = "none"; }} />
          <button
            onClick={e => { e.stopPropagation(); toggle({ id: article.url, title: article.title, description: article.description, url: article.url, source: article.source?.name, publishedAt: article.publishedAt, urlToImage: article.urlToImage, type: "news" }); }}
            style={{ position: "absolute", top: "10px", right: "10px", background: saved ? "#e94560" : "rgba(255,255,255,0.95)", border: "none", borderRadius: "8px", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", transition: "all 200ms" }}>
            {saved ? "★" : "☆"}
          </button>
        </div>
      )}
      <div style={{ padding: "16px 18px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "10px", fontWeight: "700", color: "#e94560", background: "rgba(233,69,96,0.08)", padding: "3px 10px", borderRadius: "99px", textTransform: "uppercase" }}>{article.source?.name || "News"}</span>
          <span style={{ fontSize: "11px", color: subtle }}>{formatDate(article.publishedAt)}</span>
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: "700", color: text, lineHeight: "1.4", flex: 1, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", margin: 0 }}>{article.title}</h3>
        {article.description && <p style={{ fontSize: "12px", color: subtle, lineHeight: "1.6", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", margin: 0 }}>{article.description}</p>}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#e94560" }}>Read →</span>
          <ShareMenu article={article} dark={dark} />
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ background: "#fff", border: "1px solid #e2e2ee", borderRadius: "12px", overflow: "hidden" }}>
      <div style={{ height: "180px", background: "linear-gradient(90deg,#f0f0f8 25%,#e2e2ee 50%,#f0f0f8 75%)", backgroundSize: "800px 100%", animation: "shimmer 1.5s infinite" }} />
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {[70,100,85].map((w,i) => <div key={i} style={{ width:`${w}%`, height:"14px", background:"linear-gradient(90deg,#f0f0f8 25%,#e2e2ee 50%,#f0f0f8 75%)", backgroundSize:"800px 100%", animation:"shimmer 1.5s infinite", borderRadius:"4px" }} />)}
      </div>
    </div>
  );
}

const PAGE_SIZE = 9;
const AUTO_REFRESH_INTERVAL = 15000; // 15 seconds

export default function WorldNewsPage() {
  const [allArticles, setAllArticles] = useState<any[]>([]);
  const [newUrls, setNewUrls] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState("general");
  const [country, setCountry] = useState("in");
  const [search, setSearch] = useState("");
  const [timeFilter, setTimeFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [countdown, setCountdown] = useState(AUTO_REFRESH_INTERVAL / 1000);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [newCount, setNewCount] = useState(0);
  const { dark } = useTheme();

  const bg = dark ? "#0f0f1a" : "#f8f8f6";
  const cardBg = dark ? "#1a1a2e" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.5)" : "#5a5a7a";

  const fetchNews = useCallback(async (cat: string, cou: string, silent = false) => {
    if (!silent) { setLoading(true); setError(null); setVisibleCount(PAGE_SIZE); }
    else setRefreshing(true);
    try {
      const res = await fetch(`/api/world-news?category=${cat}&country=${cou}&pageSize=30&_t=${Date.now()}`);
      const d = await res.json();
      const fetched = d.articles?.filter((a: any) => a.title !== "[Removed]") || [];

      if (silent) {
        setAllArticles(prev => {
          const prevUrls = new Set(prev.map((a: any) => a.url));
          const incoming = fetched.filter((a: any) => !prevUrls.has(a.url));
          if (incoming.length > 0) {
            setNewUrls(new Set(incoming.map((a: any) => a.url)));
            setNewCount(incoming.length);
            setTimeout(() => { setNewUrls(new Set()); setNewCount(0); }, 4000);
            return [...incoming, ...prev];
          }
          return prev;
        });
      } else {
        setAllArticles(fetched);
        setNewUrls(new Set());
        setNewCount(0);
      }
      setLastUpdated(new Date());
    } catch {
      if (!silent) setError("Failed to load news.");
    } finally {
      if (!silent) setLoading(false);
      else setRefreshing(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    setTimeFilter("all");
  }, []);

  useEffect(() => {
    fetchNews(category, country, false);
  }, [category, country]);

  // Auto-refresh every 15s (silent)
  useEffect(() => {
    setCountdown(AUTO_REFRESH_INTERVAL / 1000);
    const interval = setInterval(() => {
      fetchNews(category, country, true);
      setCountdown(AUTO_REFRESH_INTERVAL / 1000);
    }, AUTO_REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [category, country, fetchNews]);

  // Countdown tick
  useEffect(() => {
    const tick = setInterval(() => {
      setCountdown(c => c > 0 ? c - 1 : AUTO_REFRESH_INTERVAL / 1000);
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const filtered = useMemo(() => {
    let list = allArticles;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(a => a.title?.toLowerCase().includes(q) || a.description?.toLowerCase().includes(q));
    }
    if (timeFilter !== "all") list = list.filter(a => isWithin(a.publishedAt, timeFilter));
    return list;
  }, [allArticles, search, timeFilter]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div style={{ background: bg, minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}>

        {/* HERO */}
        <div style={{ background: "linear-gradient(135deg,#1a1a2e,#0f3460)", borderRadius: "12px", padding: "28px 36px", marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: "800", color: "#e94560", textTransform: "uppercase", letterSpacing: "2px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#e94560", animation: "pulse 1s infinite", display: "inline-block" }} />
                  Live Feed
                </span>
                {newCount > 0 && (
                  <span style={{ background: "#22c55e", color: "#fff", fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "99px", animation: "fadeIn 400ms ease" }}>
                    +{newCount} new
                  </span>
                )}
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: "700", color: "#fff", margin: "0 0 6px" }}>World News</h1>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", margin: 0 }}>
                {loading ? "Loading..." : `${filtered.length} articles`}
                {lastUpdated && <span> · Updated {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>}
              </p>
            </div>

            {/* Refresh controls */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
              <button onClick={() => { fetchNews(category, country, true); setCountdown(AUTO_REFRESH_INTERVAL / 1000); }}
                style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 18px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.2)", background: refreshing ? "rgba(233,69,96,0.2)" : "rgba(255,255,255,0.08)", color: "#fff", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "all 200ms" }}>
                <span style={{ display: "inline-block", animation: refreshing ? "spin 1s linear infinite" : "none" }}>↻</span>
                {refreshing ? "Refreshing..." : "Refresh Now"}
              </button>

              {/* Countdown ring */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ position: "relative", width: "32px", height: "32px" }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="16" cy="16" r="13" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                    <circle cx="16" cy="16" r="13" fill="none" stroke="#e94560" strokeWidth="3"
                      strokeDasharray={`${2 * Math.PI * 13}`}
                      strokeDashoffset={`${2 * Math.PI * 13 * (1 - countdown / (AUTO_REFRESH_INTERVAL / 1000))}`}
                      strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s linear" }} />
                  </svg>
                  <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: "700", color: "#fff" }}>{countdown}</span>
                </div>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>auto-refresh</span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: "20px", height: "3px", background: "rgba(255,255,255,0.1)", borderRadius: "99px", overflow: "hidden" }}>
            <div style={{
              height: "100%", background: "#e94560", borderRadius: "99px",
              width: `${((AUTO_REFRESH_INTERVAL / 1000 - countdown) / (AUTO_REFRESH_INTERVAL / 1000)) * 100}%`,
              transition: "width 1s linear",
            }} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: "24px", alignItems: "start" }}>
          <div>
            {/* Search */}
            <div style={{ position: "relative", marginBottom: "14px" }}>
              <svg style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9494b0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ width: "100%", padding: "12px 16px 12px 42px", border: `1.5px solid ${border}`, borderRadius: "10px", fontSize: "14px", color: text, background: cardBg, outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor="#e94560"} onBlur={e => e.target.style.borderColor=border} />
              {search && <button onClick={() => setSearch("")} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "#f0f0f8", border: "none", borderRadius: "50%", width: "22px", height: "22px", cursor: "pointer", fontSize: "13px", color: "#5a5a7a" }}>×</button>}
            </div>

            {/* Country */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
              {COUNTRIES.map(c => (
                <button key={c.code} onClick={() => setCountry(c.code)} style={{ padding: "7px 16px", borderRadius: "99px", fontSize: "12px", fontWeight: "600", cursor: "pointer", border: `1.5px solid ${country===c.code?"#e94560":border}`, background: country===c.code?"#e94560":cardBg, color: country===c.code?"#fff":subtle, transition: "all 150ms" }}>{c.label}</button>
              ))}
            </div>

            {/* Category */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)} style={{ padding: "7px 16px", borderRadius: "99px", fontSize: "12px", fontWeight: "600", cursor: "pointer", border: `1.5px solid ${category===cat?"#1a1a2e":border}`, background: category===cat?"#1a1a2e":cardBg, color: category===cat?"#fff":subtle, transition: "all 150ms", textTransform: "capitalize", display: "flex", alignItems: "center", gap: "5px" }}>
                  {CATEGORY_ICONS[cat]} {cat}
                  {category===cat && !loading && <span style={{ background: "rgba(255,255,255,0.2)", borderRadius: "99px", padding: "1px 7px", fontSize: "10px", fontWeight: "700" }}>{filtered.length}</span>}
                </button>
              ))}
            </div>

            {/* Time filter */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "24px", background: cardBg, border: `1px solid ${border}`, borderRadius: "10px", padding: "4px", width: "fit-content" }}>
              {TIME_FILTERS.map(t => (
                <button key={t.value} onClick={() => { setTimeFilter(t.value); setVisibleCount(PAGE_SIZE); }} style={{ padding: "7px 16px", borderRadius: "8px", border: "none", fontSize: "12px", fontWeight: "600", cursor: "pointer", background: timeFilter===t.value?"#e94560":"transparent", color: timeFilter===t.value?"#fff":subtle, transition: "all 150ms" }}>{t.label}</button>
              ))}
            </div>

            {error && (
              <div style={{ padding: "20px", background: "rgba(233,69,96,0.06)", border: "1px solid rgba(233,69,96,0.2)", borderRadius: "10px", marginBottom: "20px", textAlign: "center" }}>
                <p style={{ color: "#e94560", fontWeight: "500", marginBottom: "10px" }}>{error}</p>
                <button onClick={() => fetchNews(category, country, false)} style={{ padding: "8px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>Retry</button>
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 24px" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
                <p style={{ fontSize: "16px", fontWeight: "600", color: text, marginBottom: "6px" }}>No articles found</p>
                <button onClick={() => { setSearch(""); setTimeFilter("all"); }} style={{ padding: "9px 22px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "13px", cursor: "pointer" }}>Clear filters</button>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px", marginBottom: "28px" }}>
              {loading
                ? Array.from({length:6}).map((_,i) => <SkeletonCard key={i} />)
                : visible.map((article,i) => <ArticleCard key={article.url || i} article={article} isNew={newUrls.has(article.url)} />)}
            </div>

            {!loading && hasMore && (
              <div style={{ textAlign: "center" }}>
                <button onClick={() => setVisibleCount(v => v+PAGE_SIZE)}
                  style={{ padding: "12px 36px", border: `2px solid ${text}`, background: "transparent", color: text, borderRadius: "4px", fontWeight: "700", fontSize: "13px", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", transition: "all 200ms" }}
                  onMouseEnter={e => { e.currentTarget.style.background="#1a1a2e"; e.currentTarget.style.color="#fff"; e.currentTarget.style.borderColor="#1a1a2e"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color=text; e.currentTarget.style.borderColor=text; }}>
                  Load More ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <aside style={{ position: "sticky", top: "84px", display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Live status */}
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "12px", padding: "16px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", animation: "pulse 1s infinite", flexShrink: 0 }} />
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#22c55e" }}>Live · Auto-updating</span>
              </div>
              <p style={{ fontSize: "12px", color: subtle, margin: "0 0 8px", lineHeight: 1.6 }}>Refreshes every 15 seconds automatically.</p>
              {lastUpdated && (
                <p style={{ fontSize: "11px", color: subtle, margin: 0 }}>
                  Last: {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </p>
              )}
              <div style={{ marginTop: "12px", height: "4px", background: border, borderRadius: "99px", overflow: "hidden" }}>
                <div style={{ height: "100%", background: "#22c55e", width: `${((AUTO_REFRESH_INTERVAL/1000 - countdown) / (AUTO_REFRESH_INTERVAL/1000)) * 100}%`, transition: "width 1s linear", borderRadius: "99px" }} />
              </div>
              <p style={{ fontSize: "10px", color: subtle, margin: "6px 0 0", textAlign: "right" }}>Next refresh in {countdown}s</p>
            </div>

            {/* Trending */}
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "12px", overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#e94560", animation: "pulse 1.5s infinite" }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: "700", color: text, margin: 0 }}>Trending Topics</h3>
              </div>
              <div style={{ padding: "8px 0" }}>
                {CATEGORIES.map((cat, i) => (
                  <button key={cat} onClick={() => setCategory(cat)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px", background: category===cat?"rgba(233,69,96,0.06)":"transparent", border: "none", cursor: "pointer", transition: "background 150ms", borderLeft: category===cat?"3px solid #e94560":"3px solid transparent" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: "500", color: category===cat?"#e94560":text }}>
                      <span style={{ fontSize: "10px", fontWeight: "700", color: subtle, width: "16px" }}>#{i+1}</span>
                      {CATEGORY_ICONS[cat]}
                      <span style={{ textTransform: "capitalize" }}>{cat}</span>
                    </span>
                    {category===cat && !loading && <span style={{ fontSize: "10px", fontWeight: "700", color: "#e94560", background: "rgba(233,69,96,0.08)", padding: "2px 8px", borderRadius: "99px" }}>{filtered.length}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Country */}
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "12px", padding: "16px 20px" }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: "700", color: text, margin: "0 0 12px", paddingBottom: "10px", borderBottom: `1px solid ${border}` }}>Switch Country</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {COUNTRIES.map(c => (
                  <button key={c.code} onClick={() => setCountry(c.code)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: "8px", border: "none", background: country===c.code?"rgba(233,69,96,0.06)":"transparent", cursor: "pointer", fontSize: "13px", fontWeight: "500", color: country===c.code?"#e94560":text, transition: "background 150ms", textAlign: "left" }}>
                    {c.label}
                    {country===c.code && <span>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
      <style>{`
        @keyframes shimmer { 0%{background-position:-800px 0} 100%{background-position:800px 0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes fadeIn { from{opacity:0;transform:scale(0.9)} to{opacity:1;transform:scale(1)} }
      `}</style>
    </div>
  );
}
