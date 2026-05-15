"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface BookmarkItem {
  id: string;
  title: string;
  description?: string;
  url?: string;
  slug?: string;
  source?: string;
  publishedAt?: string;
  urlToImage?: string;
  type: "article" | "news";
}

interface BookmarkCtx {
  bookmarks: BookmarkItem[];
  toggle: (item: BookmarkItem) => void;
  isSaved: (id: string) => boolean;
}

const Ctx = createContext<BookmarkCtx>({ bookmarks: [], toggle: () => {}, isSaved: () => false });

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("np_bookmarks");
      if (stored) setBookmarks(JSON.parse(stored));
    } catch {}
  }, []);

  const toggle = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.id === item.id);
      const next = exists ? prev.filter((b) => b.id !== item.id) : [item, ...prev];
      try { localStorage.setItem("np_bookmarks", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const isSaved = (id: string) => bookmarks.some((b) => b.id === id);

  return <Ctx.Provider value={{ bookmarks, toggle, isSaved }}>{children}</Ctx.Provider>;
}

export const useBookmarks = () => useContext(Ctx);
