"use client";
import { useState } from "react";

export interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

export interface TableProps {
  columns: Column[];
  data: Record<string, unknown>[];
  onRowClick?: (row: Record<string, unknown>) => void;
}

export default function Table({ columns, data, onRowClick }: TableProps) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sorted = sortKey
    ? [...data].sort((a, b) => {
        const av = String(a[sortKey] ?? "");
        const bv = String(b[sortKey] ?? "");
        return sortOrder === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      })
    : data;

  return (
    <div style={{ width: "100%", overflowX: "auto", borderRadius: "12px", border: "1px solid #e2e2ee" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead>
          <tr style={{ background: "#f6f6fb", borderBottom: "1px solid #e2e2ee" }}>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                style={{
                  padding: "12px 16px",
                  textAlign: "left",
                  fontWeight: "600",
                  fontSize: "12px",
                  color: "#5a5a7a",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  cursor: col.sortable ? "pointer" : "default",
                  userSelect: "none",
                  whiteSpace: "nowrap",
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {col.label}
                  {col.sortable && (
                    <span style={{ color: sortKey === col.key ? "#e94560" : "#c0c0d8", fontSize: "11px" }}>
                      {sortKey === col.key ? (sortOrder === "asc" ? "↑" : "↓") : "↕"}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ padding: "48px 16px", textAlign: "center", color: "#9494b0", fontSize: "14px" }}>
                <div style={{ fontSize: "32px", marginBottom: "8px" }}>📭</div>
                No data found
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => (
              <tr
                key={i}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
                onClick={() => onRowClick?.(row)}
                style={{
                  borderBottom: i < sorted.length - 1 ? "1px solid #f0f0f8" : "none",
                  background: hoveredRow === i ? "#fafafa" : "#ffffff",
                  cursor: onRowClick ? "pointer" : "default",
                  transition: "background 150ms ease",
                }}>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    style={{ padding: "14px 16px", color: "#1a1a2e", verticalAlign: "middle" }}>
                    {String(row[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
