import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "./providers";
import BreakingNewsTicker from "@/components/ui/BreakingNewsTicker";
import BackToTop from "@/components/ui/BackToTop";
import ReadingProgress from "@/components/ui/ReadingProgress";

export const metadata: Metadata = {
  title: "NewsPortal — Stay Informed, Stay Ahead",
  description: "Your trusted source for the latest news and in-depth articles",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif", margin: 0, transition: "background 300ms, color 300ms" }}>
        <Providers>
          <ReadingProgress />
          <BreakingNewsTicker />
          <Header />
          <main style={{ minHeight: "calc(100vh - 64px)" }}>{children}</main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
