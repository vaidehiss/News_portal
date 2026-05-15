import { Suspense } from "react";
import NewsClient from "./NewsClient";
import SkeletonLoader from "@/components/ui/SkeletonLoader";

function SkeletonGrid() {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: "40px" }}>
        <div style={{ width: "120px", height: "14px", background: "#e2e2ee", borderRadius: "99px", marginBottom: "12px" }} />
        <div style={{ width: "280px", height: "42px", background: "#e2e2ee", borderRadius: "8px", marginBottom: "12px" }} />
        <div style={{ width: "100px", height: "16px", background: "#e2e2ee", borderRadius: "6px" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
        {Array.from({ length: 6 }).map((_, i) => <SkeletonLoader key={i} />)}
      </div>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<SkeletonGrid />}>
      <NewsClient />
    </Suspense>
  );
}
