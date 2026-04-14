"use client";

// components/catalog/pagination-controls.tsx

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
          currentPage === 1
            ? "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400"
            : "border-neutral-300 bg-white text-neutral-800 hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-500 hover:shadow-md"
        )}
      >
        <ChevronLeft className="h-4 w-4" />
        Назад
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                isActive
                  ? "bg-amber-400 text-neutral-900 shadow-md"
                  : "border border-neutral-300 bg-white text-neutral-800 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-500"
              )}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
          currentPage === totalPages
            ? "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400"
            : "border-neutral-300 bg-white text-neutral-800 hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-500 hover:shadow-md"
        )}
      >
        Вперед
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}