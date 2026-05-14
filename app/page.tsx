'use client';

import { useState, useMemo } from 'react';
import { newsData } from '@/lib/data';
import Card from '@/lib/components/Card';
import FilterBar from '@/lib/components/FilterBar';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return newsData.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        item.headline.toLowerCase().includes(query) ||
        item.body.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Sarmat ICBM Tracker
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-white/50">
            Tracking developments around Russia&apos;s new intercontinental ballistic missile test, deployment timeline, and global reaction.
          </p>
        </header>

        {/* Filter bar */}
        <FilterBar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Grid */}
        <div className="mt-6">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-white/30">
              <svg className="mb-4 h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">No cards match your filters.</p>
              <p className="text-xs mt-1">Try a different category or search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-min">
              {filtered.map((item) => (
                <Card key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Load more placeholder (static — all data shown) */}
        <div className="mt-8 text-center text-xs text-white/20">
          Showing {filtered.length} of {newsData.length} cards
        </div>
      </div>
    </main>
  );
}
// recheck this
// works
