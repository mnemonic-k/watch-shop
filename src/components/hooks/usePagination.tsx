import { useEffect, useMemo, useState } from "react";

type Props<T> = {
  items: T[];
  pageSize: number;
};

export function usePagination<T>({ items, pageSize }: Props<T>) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / pageSize);

  useEffect(() => {
    setPage(1);
  }, [items]);

  const paginatedItems = useMemo(() => {
    const startIndex = (page - 1) * pageSize;
    return items.slice(startIndex, startIndex + pageSize);
  }, [page, items]);

  return {
    paginatedItems,
    currentPage: page,
    totalPages,
    setPage,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
