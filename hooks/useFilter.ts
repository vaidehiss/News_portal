import { useState, useMemo } from "react";

export function useFilter<T>(items: T[], filterFn: (item: T, value: string) => boolean) {
  const [filterValue, setFilterValue] = useState("all");
  const filtered = useMemo(() => {
    if (filterValue === "all") return items;
    return items.filter((item) => filterFn(item, filterValue));
  }, [items, filterValue, filterFn]);
  return { filterValue, setFilterValue, filtered };
}
