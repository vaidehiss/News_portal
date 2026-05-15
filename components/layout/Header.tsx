"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useBookmarks } from "@/lib/bookmarks";
import { useTheme } from "@/lib/theme";
import { useDebounce } from "@/hooks/useDebounce";

const navLinks = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/my-articles", label: "Articles", icon: "📄" },
  { href: "/world-news", label: "World News", icon: "🌍" },
  { href: "/saved", label: "Saved", icon: "🔖" },
  { href: "/contact", label: "Contact", icon: "✉️" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { bookmarks } = useBookmarks();
  const { dark, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, 350);
  const savedCount = bookmarks.length;

  const bg = dark ? "#0f0f1a" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.4)" : "#5a5a7a";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50); }, [searchOpen]);
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); setQuery(""); setResults([]); }, [pathname]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
      if (e.key === "Escape") { setSearchOpen(false); setQuery(""); setResults([]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!debouncedQuery.trim()) { setResults([]); return; }
    setSearching(true);
    fetch(`/api/world-news?category=general&country=in&pageSize=20`)
      .then(r => r.json())
      .then(d => {
        const res = (d.articles || [])
          .filter((a: any) => a.title?.toLowerCase().includes(debouncedQuery.toLowerCase()))
          .slice(0, 5)
          .map((a: any) => ({ id: a.url, title: a.title, url: a.url, source: a.source?.name }));
        setResults(res);
      })
      .finally(() => setSearching(false));
  }, [debouncedQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/my-articles?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false); setQuery(""); setResults([]);
  };

  return (
    <>
      <header style={{
        background: scrolled ? (dark ? "rgba(15,15,26,0.96)" : "rgba(255,255,255,0.96)") : bg,
        borderBottom: `1px solid ${border}`,
        position: "sticky", top: 0, zIndex: 50,
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.1)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 300ms ease",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: "700", color: text }}>
              News<span style={{ color: "#e94560" }}>Portal</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2px" }} className="desktop-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} style={{
                textDecoration: "none", padding: "7px 13px", borderRadius: "8px",
                fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap", position: "relative",
                color: pathname === link.href ? "#e94560" : subtle,
                background: pathname === link.href ? "rgba(233,69,96,0.08)" : "transparent",
                transition: "all 150ms",
              }}>
                {link.label}
                {link.href === "/saved" && savedCount > 0 && (
                  <span style={{ position: "absolute", top: "2px", right: "2px", background: "#e94560", color: "#fff", fontSize: "9px", fontWeight: "700", width: "16px", height: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {savedCount > 9 ? "9+" : savedCount}
                  </span>
                )}
              </Link>
            ))}

            {/* Search */}
            <button onClick={() => setSearchOpen(true)} style={{
              marginLeft: "6px", display: "flex", alignItems: "center", gap: "8px",
              padding: "8px 14px", borderRadius: "8px", border: `1px solid ${border}`,
              background: dark ? "rgba(255,255,255,0.06)" : "#f6f6fb",
              cursor: "pointer", fontSize: "13px", color: subtle, transition: "all 150ms",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              Search
              <kbd style={{ fontSize: "11px", color: subtle, background: dark ? "rgba(255,255,255,0.08)" : "#ebebf5", borderRadius: "4px", padding: "1px 6px", fontFamily: "monospace" }}>⌘K</kbd>
            </button>

            {/* Dark mode toggle */}
            <button onClick={toggle} title={dark ? "Light mode" : "Dark mode"} style={{
              marginLeft: "4px", width: "36px", height: "36px", borderRadius: "8px",
              border: `1px solid ${border}`, background: dark ? "rgba(255,255,255,0.06)" : "#f6f6fb",
              cursor: "pointer", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 150ms",
            }}>
              {dark ? "☀️" : "🌙"}
            </button>
          </nav>

          {/* Mobile */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="mobile-nav">
            <button onClick={() => setSearchOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", color: subtle }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
            <button onClick={toggle} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", fontSize: "18px" }}>
              {dark ? "☀️" : "🌙"}
            </button>
            <Link href="/saved" style={{ position: "relative", padding: "8px", textDecoration: "none", fontSize: "20px" }}>
              🔖
              {savedCount > 0 && <span style={{ position: "absolute", top: "4px", right: "4px", background: "#e94560", color: "#fff", fontSize: "9px", fontWeight: "700", width: "14px", height: "14px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{savedCount > 9 ? "9+" : savedCount}</span>}
            </Link>
            <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", color: text }}>
              {menuOpen
                ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div style={{ borderTop: `1px solid ${border}`, background: bg, padding: "12px 24px 16px" }}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "12px 0", borderBottom: `1px solid ${border}`,
                textDecoration: "none", fontSize: "15px", fontWeight: "500",
                color: pathname === link.href ? "#e94560" : text,
              }}>
                <span>{link.icon} {link.label}</span>
                {link.href === "/saved" && savedCount > 0 && <span style={{ background: "#e94560", color: "#fff", fontSize: "11px", fontWeight: "700", padding: "2px 8px", borderRadius: "99px" }}>{savedCount}</span>}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div onClick={() => { setSearchOpen(false); setQuery(""); setResults([]); }} style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(15,15,26,0.7)", backdropFilter: "blur(6px)",
          display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "12vh",
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: bg, borderRadius: "20px", width: "100%", maxWidth: "600px", margin: "0 24px",
            boxShadow: "0 32px 80px rgba(0,0,0,0.3)", overflow: "hidden", border: `1px solid ${border}`,
          }}>
            <form onSubmit={handleSearch} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "18px 20px", borderBottom: `1px solid ${border}` }}>
              {searching
                ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e94560" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, animation: "spin 1s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={subtle} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              }
              <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search news, articles..."
                style={{ flex: 1, border: "none", outline: "none", fontSize: "17px", color: text, background: "transparent", fontFamily: "inherit" }} />
              {query && <button type="button" onClick={() => { setQuery(""); setResults([]); }} style={{ background: dark ? "rgba(255,255,255,0.1)" : "#f0f0f8", border: "none", borderRadius: "50%", width: "26px", height: "26px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: subtle, fontSize: "15px" }}>×</button>}
            </form>

            {results.length > 0 && (
              <div style={{ padding: "8px 12px", borderBottom: `1px solid ${border}`, maxHeight: "300px", overflowY: "auto" }}>
                <p style={{ fontSize: "11px", color: subtle, fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.8px", padding: "4px 8px 8px" }}>Live Results</p>
                {results.map((r: any) => (
                  <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" onClick={() => setSearchOpen(false)}
                    style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 8px", borderRadius: "10px", textDecoration: "none", color: text, transition: "background 150ms" }}
                    onMouseEnter={e => (e.currentTarget.style.background = dark ? "rgba(255,255,255,0.05)" : "#f6f6fb")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(233,69,96,0.1)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>📰</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "13px", fontWeight: "500", color: text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", margin: 0 }}>{r.title}</p>
                      <p style={{ fontSize: "11px", color: subtle, margin: 0 }}>{r.source || "World News"}</p>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {query && !searching && results.length === 0 && (
              <div style={{ padding: "24px", textAlign: "center" }}>
                <p style={{ fontSize: "14px", color: subtle }}>No results for "<strong style={{ color: text }}>{query}</strong>"</p>
                <button onClick={handleSearch} style={{ marginTop: "10px", padding: "8px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Search in articles →</button>
              </div>
            )}

            {!query && (
              <div style={{ padding: "8px 12px" }}>
                <p style={{ fontSize: "11px", color: subtle, fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.8px", padding: "4px 8px 8px" }}>Quick Links</p>
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 8px", borderRadius: "10px", textDecoration: "none", color: text, fontSize: "14px", transition: "background 150ms" }}
                    onMouseEnter={e => (e.currentTarget.style.background = dark ? "rgba(255,255,255,0.05)" : "#f6f6fb")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: dark ? "rgba(255,255,255,0.06)" : "#f0f0f8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px" }}>{link.icon}</div>
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <div style={{ padding: "10px 20px", borderTop: `1px solid ${border}`, display: "flex", gap: "16px", fontSize: "11px", color: subtle }}>
              <span><kbd style={{ background: dark ? "rgba(255,255,255,0.08)" : "#f0f0f8", borderRadius: "3px", padding: "1px 5px", fontFamily: "monospace" }}>↵</kbd> search</span>
              <span><kbd style={{ background: dark ? "rgba(255,255,255,0.08)" : "#f0f0f8", borderRadius: "3px", padding: "1px 5px", fontFamily: "monospace" }}>Esc</kbd> close</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-nav { display: flex !important; } }
        @media (min-width: 769px) { .desktop-nav { display: flex !important; } .mobile-nav { display: none !important; } }
      `}</style>
    </>
  );
}
