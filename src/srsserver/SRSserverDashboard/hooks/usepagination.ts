import { useState, useMemo, useEffect } from "react";

interface UsePaginationReturn<T> {
  paginatedData: T[];
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  reset: () => void;
}

export function usePagination<T>(
  data: T[],
  itemsPerPage: number = 5
): UsePaginationReturn<T> {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.max(
    1,
    Math.ceil(data.length / itemsPerPage)
  );

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;

    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  useEffect(() => {
    // Prevent invalid page after filtering/searching
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const reset = () => setCurrentPage(1);

  return {
    paginatedData,
    currentPage,
    totalPages,
    setCurrentPage,
    reset,
  };
}