'use client';

import type { NewsItem } from '@/lib/data';

const statusColors: Record<string, string> = {
  success: 'bg-green-500/20 text-green-300 border-green-500/40',
  pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
  warning: 'bg-red-500/20 text-red-300 border-red-500/40',
  info: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
};

const categoryColors: Record<string, string> = {
  test: 'border-l-cyan-500',
  deployment: 'border-l-violet-500',
  analysis: 'border-l-amber-500',
  reaction: 'border-l-rose-500',
};

export default function Card({ item }: { item: NewsItem }) {
  const statusClass = item.status ? statusColors[item.status] || statusColors.info : statusColors.info;
  const categoryBorder = categoryColors[item.category] || 'border-l-gray-500';

  return (
    <article
      className={`
        relative flex flex-col gap-2 rounded-xl border border-white/10 
        bg-white/5 p-4 backdrop-blur-sm transition-all duration-200
        hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-black/20
        border-l-4 ${categoryBorder}
        ${item.heightClass === 'tall' ? 'row-span-2' : ''}
      `}
    >
      {/* Status badge */}
      {item.status && (
        <span
          className={`inline-flex self-start items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusClass}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
          {item.status}
        </span>
      )}

      {/* Micro-headline */}
      <h2 className="text-sm font-bold leading-snug text-white/90">
        {item.headline}
      </h2>

      {/* Body */}
      <p className="text-xs leading-relaxed text-white/60">
        {item.body}
      </p>

      {/* Date + source */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-[10px] text-white/40 border-t border-white/5">
        <time dateTime={item.date}>
          {new Date(item.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </time>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate hover:text-white/70 transition-colors underline underline-offset-2"
        >
          {item.source}
        </a>
      </div>
    </article>
  );
}
