import { useState, useMemo } from "react";

type SortOrder = "asc" | "desc";

export function useSort<T>(items: T[], defaultKey: keyof T) {
  const [sortKey, setSortKey] = useState<keyof T>(defaultKey);
  const [order, setOrder] = useState<SortOrder>("desc");
  const sorted = useMemo(() => {
    return [...items].sort((a, b) => {
      const aVal = String(a[sortKey] ?? "");
      const bVal = String(b[sortKey] ?? "");
      return order === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
  }, [items, sortKey, order]);
  const toggleOrder = () => setOrder((o) => (o === "asc" ? "desc" : "asc"));
  return { sortKey, setSortKey, order, toggleOrder, sorted };
}
