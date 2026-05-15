import Link from "next/link";

const GRAPHQL_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL || "http://localhost:1337/graphql";

async function getRecentArticles() {
  try {
    const res = await fetch(GRAPHQL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query { articles { documentId title description publishedAt slug } }`,
      }),
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data?.articles || []).slice(0, 6);
  } catch {
    return [];
  }
}

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  catch { return ""; }
}

export default async function HomePage() {
  const articles = await getRecentArticles();
  const featured = articles[0];
  const secondary = articles.slice(1, 3);
  const rest = articles.slice(3, 6);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#f8f8f6" }}>

      <style>{`
        .np-featured:hover { background: #fafafa !important; }
        .np-card:hover { background: #fafafa !important; border-top-color: #e94560 !important; }
        .np-secondary:hover { background: #fafafa !important; }
        .np-navlink:hover { color: #e94560 !important; }
        .np-outline-btn:hover { background: #1a1a2e !important; color: #fff !important; }
        .np-pick:hover p { color: #e94560 !important; }
      `}</style>

      {/* DATE BAR */}
      <div style={{ background: "#1a1a2e", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "8px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px" }}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </span>
          <div style={{ display: "flex", gap: "20px" }}>
            {["General", "Business", "Technology", "Sports", "Health"].map(c => (
              <Link key={c} href="/world-news" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: "11px", letterSpacing: "0.5px" }}>{c}</Link>
            ))}
          </div>
        </div>
      </div>

      {/* MASTHEAD */}
      <div style={{ background: "#ffffff", borderBottom: "3px solid #1a1a2e" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px 24px 20px", textAlign: "center" }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(42px, 7vw, 80px)", fontWeight: "800",
            color: "#1a1a2e", letterSpacing: "-1px", lineHeight: 1, margin: 0,
          }}>NewsPortal</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "center", marginTop: "10px" }}>
            <div style={{ height: "1px", flex: 1, background: "#e2e2ee", maxWidth: "200px" }} />
            <p style={{ fontSize: "11px", color: "#9494b0", letterSpacing: "2px", textTransform: "uppercase", whiteSpace: "nowrap", margin: 0 }}>
              Stay Informed · Stay Ahead
            </p>
            <div style={{ height: "1px", flex: 1, background: "#e2e2ee", maxWidth: "200px" }} />
          </div>
        </div>

        {/* NAV STRIP */}
        <div style={{ background: "#1a1a2e" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", overflowX: "auto" }}>
            {[
              { label: "Home", href: "/", active: true },
              { label: "My Articles", href: "/my-articles" },
              { label: "World News", href: "/world-news" },
              { label: "Saved", href: "/saved" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="np-navlink" style={{
                padding: "12px 20px", fontSize: "12px", fontWeight: "600",
                color: l.active ? "#e94560" : "rgba(255,255,255,0.65)",
                textDecoration: "none", letterSpacing: "0.8px", textTransform: "uppercase",
                borderBottom: l.active ? "2px solid #e94560" : "2px solid transparent",
                whiteSpace: "nowrap", transition: "color 150ms",
              }}>{l.label}</Link>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}>

        {articles.length > 0 ? (
          <>
            {/* FEATURED GRID */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 340px",
              gap: "1px", background: "#d0d0d8",
              border: "1px solid #d0d0d8", borderRadius: "4px",
              overflow: "hidden", marginBottom: "1px",
            }}>
              <Link href={`/news/${featured?.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div className="np-featured" style={{
                  background: "#fff", padding: "36px",
                  height: "100%", boxSizing: "border-box",
                  display: "flex", flexDirection: "column", gap: "16px",
                  cursor: "pointer", transition: "background 200ms",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ background: "#e94560", color: "#fff", fontSize: "9px", fontWeight: "800", padding: "3px 10px", borderRadius: "2px", textTransform: "uppercase", letterSpacing: "1px" }}>Featured</span>
                    <span style={{ fontSize: "11px", color: "#9494b0" }}>{formatDate(featured?.publishedAt)}</span>
                  </div>
                  <h2 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(26px, 3vw, 40px)", fontWeight: "700",
                    color: "#1a1a2e", lineHeight: "1.2", margin: 0,
                  }}>{featured?.title}</h2>
                  <div style={{ width: "48px", height: "3px", background: "#e94560" }} />
                  <p style={{ fontSize: "15px", color: "#5a5a7a", lineHeight: "1.75", margin: 0 }}>{featured?.description}</p>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#e94560", marginTop: "auto", letterSpacing: "0.5px" }}>
                    Continue Reading →
                  </span>
                </div>
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#d0d0d8" }}>
                {secondary.map((a: any) => (
                  <Link key={a.documentId} href={`/news/${a.slug}`} style={{ textDecoration: "none", flex: 1, display: "flex" }}>
                    <div className="np-secondary" style={{
                      background: "#fff", padding: "24px", flex: 1,
                      display: "flex", flexDirection: "column", gap: "10px",
                      cursor: "pointer", transition: "background 200ms",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#e94560", flexShrink: 0 }} />
                        <span style={{ fontSize: "10px", color: "#9494b0" }}>{formatDate(a.publishedAt)}</span>
                      </div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: "700", color: "#1a1a2e", lineHeight: "1.3", margin: 0 }}>{a.title}</h3>
                      <p style={{ fontSize: "12px", color: "#5a5a7a", lineHeight: "1.65", margin: 0, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{a.description}</p>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#e94560", marginTop: "auto" }}>Read →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* MORE ARTICLES */}
            {rest.length > 0 && (
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1px", background: "#d0d0d8",
                border: "1px solid #d0d0d8", borderTop: "none",
                overflow: "hidden", borderRadius: "0 0 4px 4px", marginBottom: "32px",
              }}>
                {rest.map((a: any) => (
                  <Link key={a.documentId} href={`/news/${a.slug}`} style={{ textDecoration: "none" }}>
                    <div className="np-card" style={{
                      background: "#fff", padding: "24px", height: "100%",
                      boxSizing: "border-box", cursor: "pointer",
                      transition: "background 200ms, border-top-color 200ms",
                      borderTop: "3px solid transparent",
                    }}>
                      <span style={{ fontSize: "10px", color: "#9494b0", display: "block", marginBottom: "8px" }}>{formatDate(a.publishedAt)}</span>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: "700", color: "#1a1a2e", lineHeight: "1.35", margin: "0 0 10px" }}>{a.title}</h4>
                      <p style={{ fontSize: "12px", color: "#5a5a7a", lineHeight: "1.65", margin: "0 0 14px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{a.description}</p>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#e94560" }}>Read more →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <Link href="/my-articles" className="np-outline-btn" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "13px 36px", border: "2px solid #1a1a2e",
                color: "#1a1a2e", borderRadius: "2px", textDecoration: "none",
                fontWeight: "700", fontSize: "12px", letterSpacing: "1.5px",
                textTransform: "uppercase", transition: "all 200ms",
              }}>View All Articles →</Link>
            </div>
          </>
        ) : (
          <div style={{ background: "#fff", border: "1px solid #e2e2ee", borderRadius: "4px", padding: "80px 24px", textAlign: "center", marginBottom: "32px" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#1a1a2e", marginBottom: "8px" }}>No articles yet</p>
            <p style={{ fontSize: "14px", color: "#9494b0" }}>Add content in Strapi CMS to see it here.</p>
          </div>
        )}

        {/* WORLD NEWS + CATEGORIES */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "32px" }}>
          <div style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)", borderRadius: "4px", padding: "40px 36px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <span style={{ fontSize: "10px", fontWeight: "800", color: "#e94560", textTransform: "uppercase", letterSpacing: "2px" }}>🔴 Live Feed</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: "700", color: "#fff", margin: 0, lineHeight: 1.2 }}>World News</h2>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, margin: 0 }}>
              Real-time international headlines from India, USA, UK, Australia and Canada — filtered by category.
            </p>
            <Link href="/world-news" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 24px", background: "#e94560", color: "#fff", borderRadius: "2px", textDecoration: "none", fontWeight: "700", fontSize: "12px", letterSpacing: "1px", marginTop: "8px", alignSelf: "flex-start", textTransform: "uppercase" }}>
              Explore Live News →
            </Link>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e2e2ee", borderRadius: "4px", padding: "32px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "2px solid #1a1a2e" }}>Browse by Category</h3>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {[
                { label: "General News", icon: "🗞️" },
                { label: "Technology", icon: "💻" },
                { label: "Business & Finance", icon: "💼" },
                { label: "Sports", icon: "⚽" },
                { label: "Health & Science", icon: "🔬" },
              ].map((c, i, arr) => (
                <Link key={c.label} href="/world-news" style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "13px 0", textDecoration: "none",
                  borderBottom: i < arr.length - 1 ? "1px solid #f0f0f8" : "none",
                }}>
                  <span style={{ fontSize: "14px", color: "#1a1a2e", fontWeight: "500" }}>{c.icon} {c.label}</span>
                  <span style={{ fontSize: "18px", color: "#d0d0d8" }}>›</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* EDITOR'S PICKS */}
        <div style={{ background: "#fff", border: "1px solid #e2e2ee", borderRadius: "4px", padding: "28px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700", color: "#1a1a2e", margin: 0 }}>Topics to Explore</h3>
            <div style={{ flex: 1, height: "1px", background: "#e2e2ee" }} />
            <Link href="/world-news" style={{ fontSize: "12px", fontWeight: "600", color: "#e94560", textDecoration: "none", letterSpacing: "0.5px" }}>See All →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}>
            {[
              { icon: "🌏", topic: "World Affairs", headline: "Follow global politics, diplomacy and international relations as they unfold." },
              { icon: "📈", topic: "Markets", headline: "Track stocks, commodities and economic indicators from global exchanges." },
              { icon: "🔬", topic: "Science", headline: "Discoveries, research and breakthroughs shaping the future of humanity." },
              { icon: "🎭", topic: "Culture", headline: "Arts, entertainment, and the stories that define our society today." },
            ].map((p, i, arr) => (
              <Link key={p.topic} href="/world-news" className="np-pick" style={{ textDecoration: "none", display: "block" }}>
                <div style={{
                  padding: "20px 24px",
                  borderRight: i < arr.length - 1 ? "1px solid #f0f0f8" : "none",
                }}>
                  <span style={{ fontSize: "26px", display: "block", marginBottom: "10px" }}>{p.icon}</span>
                  <span style={{ fontSize: "10px", fontWeight: "800", color: "#e94560", textTransform: "uppercase", letterSpacing: "1.2px", display: "block", marginBottom: "8px" }}>{p.topic}</span>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", fontWeight: "600", color: "#1a1a2e", lineHeight: "1.55", margin: 0, transition: "color 150ms" }}>{p.headline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* FOOTER CTA */}
      <div style={{ background: "#fff", borderTop: "3px solid #1a1a2e", padding: "48px 24px", textAlign: "center", marginTop: "48px" }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "12px", color: "#9494b0", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>Get in Touch</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: "700", color: "#1a1a2e", marginBottom: "20px" }}>Have a story tip?</h2>
        <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 36px", background: "#1a1a2e", color: "#fff", borderRadius: "2px", textDecoration: "none", fontWeight: "700", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase" }}>
          Contact the Newsroom →
        </Link>
      </div>

    </div>
  );
}
