// ReviewCards.jsx
import React, { useMemo, useState } from "react";
import { reviews } from "../data/reviews";
import ScrollReveal from "./ScrollReveal";

function ratingToFace(rating: number) {
  if (rating >= 5) return "😍";
  if (rating === 4) return "🙂";
  if (rating === 3) return "😐";
  if (rating === 2) return "😕";
  return "😡";
}

function ratingRow(rating: number) {
  const filled = "😋";
  const empty = "▫️";
  return filled.repeat(rating) + empty.repeat(5 - rating);
}

export default function ReviewCards() {
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(3, reviews.length),
  );
  const loadStep = 3;

  const stats = useMemo(() => {
    const total = reviews.length || 1;
    const avg =
      reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

    const byRating = [5, 4, 3, 2, 1].map((star) => ({
      star: star as 1 | 2 | 3 | 4 | 5,
      count: reviews.filter((r) => r.rating === star).length,
    }));

    const byTag = Object.entries(
      reviews.reduce<Record<string, number>>((acc, r) => {
        acc[r.tag] = (acc[r.tag] || 0) + 1;
        return acc;
      }, {}),
    )
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);

    const verifiedCount = reviews.filter((r) => r.verified).length;

    return { total, avg, byRating, byTag, verifiedCount };
  }, []);

  const visibleReviews = useMemo(
    () => reviews.slice(0, visibleCount),
    [visibleCount],
  );

  const canLoadMore = visibleCount < reviews.length;

  return (
    <div className="max-w-7xl mx-auto p-10 space-y-8">
      {/* Breakdown (merged into Emoji view) */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#fdf7f1] to-white border border-[#e6c8a0]/50 shadow-sm animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#5a2d0c] to-[#a05a2c] bg-clip-text text-transparent">
            Customer Reviews
          </h2>
          <p className="text-[#5a2d0c]/70 mt-2 font-medium">
            Insights + emoji cards from {reviews.length} customer reviews.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border border-[#e6c8a0] hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default group/stat">
            <div className="text-sm text-[#5a2d0c]/70 group-hover/stat:text-[#5a2d0c]">Average</div>
            <div className="text-2xl font-bold">
              {stats.avg.toFixed(1)}{" "}
              <span className="align-middle inline-block transition-transform duration-300 group-hover/stat:scale-125 group-hover/stat:rotate-6" aria-hidden="true">
                {ratingToFace(Math.round(stats.avg))}
              </span>
            </div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border border-[#e6c8a0] hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default group/stat">
            <div className="text-sm text-[#5a2d0c]/70 group-hover/stat:text-[#5a2d0c]">Verified</div>
            <div className="text-2xl font-bold group-hover/stat:text-green-600 transition-colors">
              {stats.verifiedCount}/{reviews.length} ✔
            </div>
          </div>

          <div className="px-4 py-3 rounded-2xl bg-orange-50 shadow-sm border border-orange-200/60 hidden sm:block hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default group/stat">
            <div className="text-sm text-orange-800/80 group-hover/stat:text-orange-600">Trending</div>
            <div className="text-2xl font-bold text-orange-600 flex items-baseline gap-1">
              45 <span className="text-xs font-medium text-orange-600/70 group-hover/stat:text-orange-600">bought past 24h</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <ScrollReveal animation="fade-up" delay={100} className="p-6 rounded-3xl bg-white border border-[#e6c8a0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-semibold mb-4">Rating distribution</h3>
          <div className="space-y-3">
            {stats.byRating.map((r) => {
              const percent = (r.count / stats.total) * 100;
              return (
                <div key={r.star} className="flex items-center gap-3 group/row">
                  <div className="w-16 text-sm flex items-center gap-2">
                    <span className="font-semibold">{r.star}</span>
                    <span
                      className="inline-block transition-transform duration-200 group-hover/row:scale-125 motion-reduce:transition-none"
                      aria-hidden="true"
                    >
                      {ratingToFace(r.star)}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#f5f5f5] h-3 rounded-full overflow-hidden transition-all duration-200 ease-out group-hover/row:h-4 motion-reduce:transition-none">
                    <div
                      className="bg-[#5a2d0c] h-3 rounded-full transition-all duration-700 ease-out group-hover/row:h-4 group-hover/row:brightness-110 motion-reduce:transition-none"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="w-14 text-right text-sm text-gray-600">
                    {Math.round(percent)}%
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={200} className="p-6 rounded-3xl bg-white border border-[#e6c8a0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-semibold mb-4">What people mention</h3>
          <div className="flex flex-wrap gap-2">
            {stats.byTag.map((t) => (
              <div
                key={t.tag}
                className="px-3 py-2 rounded-2xl bg-[#f5f5f5] border border-[#e6c8a0] text-sm cursor-pointer hover:bg-[#5a2d0c] hover:text-white hover:border-[#5a2d0c] hover:scale-105 hover:shadow-md transition-all duration-200 ease-out"
              >
                <span className="font-semibold">{t.tag}</span>{" "}
                <span className="opacity-70">({t.count})</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Emoji Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {visibleReviews.map((r, index) => {

          // 🎯 Dynamic styles based on rating
          const isGood = r.rating >= 4;
          const bgColor = isGood ? "from-[#f3e1c9] to-white" : "from-[#f5f5f5] to-white";
          const borderColor = "border-[#e6c8a0]";
          const emoji = ratingToFace(r.rating);

          return (
            <ScrollReveal
              key={r.id}
              animation="fade-up"
              delay={(index % 4) * 100}
              className="h-full"
            >
              <div className={`group relative overflow-hidden p-5 rounded-3xl border ${borderColor} bg-gradient-to-br ${bgColor} shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 h-full`}>
                {/* Corner emoji (default) */}
                <div
                  className="pointer-events-none absolute -top-6 -right-6 text-7xl opacity-[0.08] rotate-12 select-none transition-all duration-200 group-hover:opacity-[0.04] motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  {emoji}
                </div>

                {/* Background emoji (on hover) */}
                <div
                  className="pointer-events-none absolute inset-0 grid place-items-center select-none opacity-0 scale-90 blur-[0.5px] transition-all duration-200 group-hover:opacity-[0.16] group-hover:scale-100 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                <span className="text-[160px] leading-none">{emoji}</span>
              </div>

              {/* User Row */}
              <div className="flex items-center gap-3 group/user cursor-pointer">
                <div className={`w-10 h-10 rounded-full ${r.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ring-2 ring-white shadow transition-transform duration-300 group-hover/user:scale-110 group-hover/user:rotate-3`}>
                  {r.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate group-hover/user:text-[#5a2d0c] transition-colors">{r.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">📍 {r.location}</p>
                </div>
                <span
                  className="inline-block text-2xl cursor-default transition-transform duration-200 ease-out hover:scale-150 flex-shrink-0 origin-right"
                  aria-hidden="true"
                >
                  {emoji}
                </span>
              </div>

              {/* Rating row */}
              <p className="mt-1 text-sm tracking-wide text-gray-700">{ratingRow(r.rating)}</p>

              {/* Review title */}
              <p className="mt-1 font-semibold text-gray-800 text-sm">{r.title}</p>

              {/* Comment */}
              <p className="text-gray-700 mt-1 text-sm">
                {r.comment}
              </p>

              {/* Tag */}
              <div className="mt-4">
                <span className="text-xs bg-[#5a2d0c] text-white px-3 py-1.5 rounded-full inline-block cursor-pointer hover:bg-[#8b4513] hover:scale-105 hover:shadow-sm active:scale-95 transition-all duration-200">
                  #{r.tag}
                </span>
              </div>

              {/* Verified & Extra Info */}
              <div className="mt-4 pt-3 border-t border-[#e6c8a0]/30 border-dashed flex items-center justify-between text-xs text-[#5a2d0c]">
                <div className="flex items-center gap-2 flex-wrap">
                  {r.verified && <span>✔ Verified</span>}
                  <span className="opacity-50">|</span>
                  <span className="opacity-70">Bought: {r.purchasedSize}</span>
                  <span className="opacity-50">|</span>
                  <span className="opacity-60">{r.time}</span>
                </div>
                <button className="hover:text-black hover:underline transition flex-shrink-0">Share</button>
              </div>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Load More */}
      <div className="text-center pt-2">
        <button
          onClick={() =>
            setVisibleCount((c) => Math.min(c + loadStep, reviews.length))
          }
          disabled={!canLoadMore}
          className="border border-[#e6c8a0] px-6 py-2 rounded-full bg-white hover:bg-[#f5f5f5] hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition duration-200 motion-reduce:transition-none disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:shadow-none disabled:hover:translate-y-0"
        >
          {canLoadMore ? "Load More Reviews" : "All reviews loaded"}
        </button>
        <div className="mt-2 text-sm text-gray-500">
          Showing {Math.min(visibleCount, reviews.length)} of {reviews.length}
        </div>
      </div>
    </div>
  );
}