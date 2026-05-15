"use client";
import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { useBookmarks } from "@/lib/bookmarks";
import { useTheme } from "@/lib/theme";
import { GET_ARTICLE_BY_SLUG, GET_ARTICLES } from "@/lib/queries";

interface Article {
  documentId: string;
  title: string;
  description: string;
  content?: string;
  publishedAt: string;
  slug: string;
}

function readingTime(text: string) {
  const words = text?.trim().split(/\s+/).length || 0;
  return Math.max(1, Math.ceil(words / 200));
}

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }); }
  catch { return d; }
}

function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : `https://newsportal.com/news/${slug}`;
  const copy = () => {
    navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
      <span style={{ fontSize: "12px", fontWeight: "600", color: "#9494b0", textTransform: "uppercase", letterSpacing: "1px" }}>Share:</span>
      <a href={`https://wa.me/?text=${encodeURIComponent(title + " " + url)}`} target="_blank" rel="noopener noreferrer"
        style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#25D366", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "12px", fontWeight: "600" }}>
        📱 WhatsApp
      </a>
      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"
        style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#000", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "12px", fontWeight: "600" }}>
        𝕏 Twitter
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"
        style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#0077b5", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "12px", fontWeight: "600" }}>
        in LinkedIn
      </a>
      <button onClick={copy} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: copied ? "#22c55e" : "#f0f0f8", color: copied ? "#fff" : "#5a5a7a", border: "none", borderRadius: "8px", fontSize: "12px", fontWeight: "600", cursor: "pointer", transition: "all 200ms" }}>
        {copied ? "✓ Copied!" : "🔗 Copy link"}
      </button>
      <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#f0f0f8", color: "#5a5a7a", border: "none", borderRadius: "8px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
        🖨️ Print
      </button>
    </div>
  );
}

export default function ArticleDetail({ slug }: { slug: string }) {
  const { toggle, isSaved } = useBookmarks();
  const { dark } = useTheme();

  const { data, loading, error } = useQuery(GET_ARTICLE_BY_SLUG, {
    variables: { slug },
    fetchPolicy: "cache-and-network",
  });

  const { data: allData } = useQuery(GET_ARTICLES, {
    fetchPolicy: "cache-and-network",
  });

  const bg     = dark ? "#0f0f1a" : "#f8f8f6";
  const cardBg = dark ? "#1a1a2e" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text   = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.5)" : "#5a5a7a";

  if (loading) return (
    <div style={{ background: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: subtle, fontSize: "16px" }}>Loading article...</p>
    </div>
  );

  if (error) return (
    <div style={{ background: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#e94560", fontSize: "16px" }}>Error: {error.message}</p>
    </div>
  );

  const article: Article | undefined = data?.articles?.[0];

  if (!article) return (
    <div style={{ background: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: subtle, fontSize: "16px" }}>Article not found.</p>
    </div>
  );

  const saved = isSaved(article.documentId);
  const fullText = `${article.title} ${article.description || ""} ${article.content || ""}`;
  const mins = readingTime(fullText);
  const related: Article[] = (allData?.articles || []).filter((a: Article) => a.slug !== slug).slice(0, 3);

  return (
    <div style={{ background: bg, minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px", display: "grid", gridTemplateColumns: "1fr 300px", gap: "40px", alignItems: "start" }}>

        <article>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px", fontSize: "13px", color: subtle }}>
            <Link href="/" style={{ color: "#e94560", textDecoration: "none", fontWeight: "500" }}>Home</Link>
            <span>›</span>
            <Link href="/my-articles" style={{ color: "#e94560", textDecoration: "none", fontWeight: "500" }}>Articles</Link>
            <span>›</span>
            <span style={{ color: subtle, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{article.title}</span>
          </div>

          <div style={{ background: cardBg, borderRadius: "4px", border: `1px solid ${border}`, overflow: "hidden" }}>
            <div style={{ padding: "40px 48px 32px", borderBottom: `1px solid ${border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
                <span style={{ background: "#e94560", color: "#fff", fontSize: "9px", fontWeight: "800", padding: "3px 10px", borderRadius: "2px", textTransform: "uppercase", letterSpacing: "1px" }}>Article</span>
                <span style={{ fontSize: "13px", color: subtle }}>{formatDate(article.publishedAt)}</span>
                <span style={{ fontSize: "13px", color: subtle }}>·</span>
                <span style={{ fontSize: "13px", color: subtle }}>⏱ {mins} min read</span>
                <button onClick={() => toggle({ id: article.documentId, title: article.title, description: article.description, slug: article.slug, publishedAt: article.publishedAt, type: "article" })}
                  style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: saved ? "#e94560" : (dark ? "rgba(255,255,255,0.06)" : "#f6f6fb"), border: `1px solid ${saved ? "#e94560" : border}`, borderRadius: "8px", fontSize: "12px", fontWeight: "600", color: saved ? "#fff" : subtle, cursor: "pointer", transition: "all 200ms" }}>
                  {saved ? "🔖 Saved" : "🔖 Save"}
                </button>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: "700", color: text, lineHeight: "1.2", margin: "0 0 16px" }}>
                {article.title}
              </h1>
              <div style={{ width: "56px", height: "3px", background: "#e94560", marginBottom: "20px" }} />
              {article.description && (
                <p style={{ fontSize: "18px", color: subtle, lineHeight: "1.75", margin: 0, fontStyle: "italic", borderLeft: "3px solid #e94560", paddingLeft: "16px" }}>
                  {article.description}
                </p>
              )}
            </div>

            <div style={{ padding: "40px 48px" }}>
              {article.content ? (
                <div style={{ fontSize: "17px", color: subtle, lineHeight: "1.85" }} dangerouslySetInnerHTML={{ __html: article.content }} />
              ) : (
                <p style={{ fontSize: "17px", color: subtle, lineHeight: "1.85" }}>{article.description}</p>
              )}
            </div>

            <div style={{ padding: "24px 48px 32px", borderTop: `1px solid ${border}` }}>
              <ShareButtons title={article.title} slug={article.slug} />
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: "40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: "700", color: text, margin: 0 }}>Related Articles</h2>
                <div style={{ flex: 1, height: "1px", background: border }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                {related.map((r) => (
                  <Link key={r.documentId} href={`/news/${r.slug}`} style={{ textDecoration: "none" }}>
                    <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "4px", padding: "20px", cursor: "pointer", borderTop: "3px solid transparent", transition: "border-top-color 200ms" }}
                      onMouseEnter={e => (e.currentTarget.style.borderTopColor = "#e94560")}
                      onMouseLeave={e => (e.currentTarget.style.borderTopColor = "transparent")}>
                      <span style={{ fontSize: "10px", color: subtle, display: "block", marginBottom: "8px" }}>{formatDate(r.publishedAt)}</span>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: "700", color: text, lineHeight: "1.35", margin: "0 0 8px" }}>{r.title}</h4>
                      <span style={{ fontSize: "12px", fontWeight: "600", color: "#e94560" }}>Read →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        <aside style={{ position: "sticky", top: "84px" }}>
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "4px", padding: "20px", marginBottom: "20px" }}>
            <Link href="/my-articles" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", fontSize: "14px", fontWeight: "600", color: "#e94560" }}>
              ← Back to Articles
            </Link>
          </div>
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: "4px", padding: "24px", marginBottom: "20px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: "700", color: text, margin: "0 0 16px", paddingBottom: "12px", borderBottom: `1px solid ${border}` }}>Article Info</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Published", value: formatDate(article.publishedAt) },
                { label: "Reading Time", value: `${mins} min read` },
                { label: "Category", value: "Article" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "12px", color: subtle }}>{item.label}</span>
                  <span style={{ fontSize: "12px", fontWeight: "600", color: text }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)", borderRadius: "4px", padding: "24px" }}>
            <span style={{ fontSize: "10px", fontWeight: "800", color: "#e94560", textTransform: "uppercase", letterSpacing: "2px" }}>🔴 Live</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700", color: "#fff", margin: "10px 0 10px" }}>World News</h3>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 16px" }}>Stay updated with live international headlines.</p>
            <Link href="/world-news" style={{ display: "inline-block", padding: "9px 20px", background: "#e94560", color: "#fff", borderRadius: "2px", textDecoration: "none", fontWeight: "700", fontSize: "12px" }}>
              Explore →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
