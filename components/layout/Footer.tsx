import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/my-articles", label: "My Articles" },
  { href: "/world-news", label: "World News" },
  { href: "/contact", label: "Contact" },
];

const techStack = ["Next.js 16", "Strapi CMS", "GraphQL", "Apollo Client", "Storybook"];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#1a1a2e", color: "rgba(255,255,255,0.65)", marginTop: "auto" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 24px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>

          {/* Brand */}
          <div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: "700", color: "#fff" }}>
              News<span style={{ color: "#e94560" }}>Portal</span>
            </span>
            <p style={{ fontSize: "14px", lineHeight: "1.75", marginTop: "14px", maxWidth: "220px" }}>
              Your trusted source for the latest news, in-depth articles, and global coverage.
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              {["🐦", "💼", "📰"].map((icon, i) => (
                <div key={i} style={{
                  width: "36px", height: "36px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "16px",
                }}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "#fff", marginBottom: "18px" }}>Navigation</p>
            {navLinks.map((l) => (
              <div key={l.href} style={{ marginBottom: "10px" }}>
                <Link href={l.href} style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "14px" }}>
                  {l.label}
                </Link>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "#fff", marginBottom: "18px" }}>Built With</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {techStack.map((t) => (
                <span key={t} style={{
                  fontSize: "12px", padding: "4px 10px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "6px", color: "rgba(255,255,255,0.6)",
                }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "#fff", marginBottom: "18px" }}>Stay Updated</p>
            <p style={{ fontSize: "13px", lineHeight: "1.6", marginBottom: "16px" }}>Get the latest articles delivered to your inbox.</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <input placeholder="your@email.com" style={{
                flex: 1, padding: "10px 14px", borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "#fff", fontSize: "13px", outline: "none",
                fontFamily: "inherit",
              }} />
              <button style={{
                padding: "10px 16px", background: "#e94560",
                border: "none", borderRadius: "8px",
                color: "#fff", fontSize: "13px", fontWeight: "600",
                cursor: "pointer",
              }}>→</button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "12px",
          fontSize: "13px", color: "rgba(255,255,255,0.35)",
        }}>
          <span>© {year} NewsPortal. All rights reserved.</span>
          <span>Built with Next.js 16 + Strapi CMS + GraphQL</span>
        </div>
      </div>

      <style>{`
        footer a:hover { color: #e94560 !important; }
        footer input::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>
    </footer>
  );
}
