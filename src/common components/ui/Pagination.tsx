"use client";

import { useMemo } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }, [totalPages]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
      {/* INFO */}
      <p className="text-slate-500 dark:text-slate-400 text-sm">
        Page {currentPage} of {totalPages}
      </p>

      {/* CONTROLS */}
      <div className="flex items-center gap-2 flex-wrap justify-center">
        {/* PREVIOUS */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="
            px-4 py-2 rounded-xl text-sm transition
            bg-slate-100 dark:bg-slate-800
            text-slate-700 dark:text-slate-300
            border border-slate-200 dark:border-slate-700
            hover:bg-slate-200 dark:hover:bg-slate-700
            disabled:opacity-40 disabled:cursor-not-allowed
          "
        >
          Previous
        </button>

        {/* PAGES */}
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              px-4 py-2 rounded-xl text-sm transition border
              ${
                page === currentPage
                  ? "bg-cyan-500 text-white border-cyan-500 font-semibold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
              }
            `}
          >
            {page}
          </button>
        ))}

        {/* NEXT */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="
            px-4 py-2 rounded-xl text-sm transition
            bg-slate-100 dark:bg-slate-800
            text-slate-700 dark:text-slate-300
            border border-slate-200 dark:border-slate-700
            hover:bg-slate-200 dark:hover:bg-slate-700
            disabled:opacity-40 disabled:cursor-not-allowed
          "
        >
          Next
        </button>
      </div>
    </div>
  );
}