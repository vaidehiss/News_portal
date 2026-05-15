"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTheme } from "@/lib/theme";

interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  publishedAt: string;
  slug: string;
}

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }); }
  catch { return d; }
}

export default function MyArticleDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const { dark } = useTheme();
  const [article, setArticle] = useState<Article | null>(null);

  const bg = dark ? "#0f0f1a" : "#f8f8f6";
  const cardBg = dark ? "#1a1a2e" : "#ffffff";
  const border = dark ? "rgba(255,255,255,0.08)" : "#e2e2ee";
  const text = dark ? "#e8e8f0" : "#1a1a2e";
  const subtle = dark ? "rgba(255,255,255,0.5)" : "#5a5a7a";

  useEffect(() => {
    try {
      const stored = localStorage.getItem("my_articles");
      if (!stored) return;
      const articles: Article[] = JSON.parse(stored);
      const slugStr = Array.isArray(slug) ? slug[0] : slug;
      const id = slugStr?.split("-").pop();
      const found = articles.find(a => a.id === id);
      setArticle(found || null);
    } catch {}
  }, [slug]);

  if (!article) return (
    <div style={{ background: bg, minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
        <p style={{ color: subtle, fontSize: "16px", marginBottom: "16px" }}>Article not found</p>
        <button onClick={() => router.push("/my-articles")} style={{ padding: "10px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: "10px", fontWeight: "600", cursor: "pointer" }}>← Back</button>
      </div>
    </div>
  );

  return (
    <div style={{ background: bg, minHeight: "100vh", padding: "40px 24px" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <button onClick={() => router.push("/my-articles")}
          style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "28px", background: "transparent", border: "none", color: "#e94560", fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>
          ← Back to Articles
        </button>
        <div style={{ background: cardBg, borderRadius: "16px", border: `1px solid ${border}`, overflow: "hidden" }}>
          <div style={{ padding: "40px 48px 32px", borderBottom: `1px solid ${border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <span style={{ background: "#e94560", color: "#fff", fontSize: "9px", fontWeight: "800", padding: "3px 10px", borderRadius: "2px", textTransform: "uppercase", letterSpacing: "1px" }}>{article.category}</span>
              <span style={{ fontSize: "13px", color: subtle }}>{formatDate(article.publishedAt)}</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px,4vw,40px)", fontWeight: "700", color: text, lineHeight: "1.25", marginBottom: "16px" }}>{article.title}</h1>
            <div style={{ width: "48px", height: "3px", background: "#e94560", marginBottom: "16px" }} />
            {article.description && (
              <p style={{ fontSize: "17px", color: subtle, lineHeight: "1.75", fontStyle: "italic", borderLeft: "3px solid #e94560", paddingLeft: "16px" }}>{article.description}</p>
            )}
          </div>
          <div style={{ padding: "36px 48px" }}>
            {article.content.split("\n").map((para, i) => (
              para.trim() ? <p key={i} style={{ fontSize: "17px", color: subtle, lineHeight: "1.85", marginBottom: "20px" }}>{para}</p> : <br key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
