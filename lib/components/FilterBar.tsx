'use client';

import { categories } from '@/lib/data';

type FilterBarProps = {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
};

export default function FilterBar({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Category chips */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => onCategoryChange(cat.key)}
            className={`
              rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150
              ${
                activeCategory === cat.key
                  ? 'bg-white/20 border-white/40 text-white shadow-sm'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80'
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search input */}
      <div className="relative w-full sm:w-64">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search cards…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="
            w-full rounded-full border border-white/10 bg-white/5 
            py-2 pl-10 pr-4 text-sm text-white/80 placeholder-white/30
            outline-none transition-all duration-150
            focus:border-white/30 focus:bg-white/10 focus:ring-1 focus:ring-white/20
          "
        />
      </div>
    </div>
  );
}
