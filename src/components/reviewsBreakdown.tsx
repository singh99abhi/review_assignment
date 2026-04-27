import React, { useMemo } from "react";
import { reviews } from "../data/reviews";
import ScrollReveal from "./ScrollReveal";

function ratingToFace(rating: 1 | 2 | 3 | 4 | 5) {
  switch (rating) {
    case 5:
      return "😍";
    case 4:
      return "🙂";
    case 3:
      return "😐";
    case 2:
      return "😕";
    case 1:
      return "😡";
  }
}

function ratingRow(rating: 1 | 2 | 3 | 4 | 5) {
  const filled = "😋";
  const empty = "▫️";
  return filled.repeat(rating) + empty.repeat(5 - rating);
}

export default function ReviewsBreakdown() {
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

    const topHelpful = [...reviews]
      .sort((a, b) => b.helpful - a.helpful)
      .slice(0, 3);

    return { total, avg, byRating, byTag, verifiedCount, topHelpful };
  }, []);

  return (
    <>
      <div className="max-w-7xl mx-auto p-10 space-y-8">


        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-gray-50 to-white border shadow-sm">
            <h2 className="text-3xl font-extrabold">
              Reviews Breakdown
            </h2>
            <p className="text-gray-600 mt-2">
              Quick insights from {reviews.length} customer reviews.
            </p>
          </div>


          <div className="flex gap-3">
            <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border">
              <div className="text-sm text-gray-500">Average</div>
              <div className="text-2xl font-bold">
                {stats.avg.toFixed(1)} {ratingToFace(Math.round(stats.avg) as 1 | 2 | 3 | 4 | 5)}
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border">
              <div className="text-sm text-gray-500">Verified</div>
              <div className="text-2xl font-bold">
                {stats.verifiedCount}/{reviews.length} ✔
              </div>
            </div>
          </div>
        </div>


        <div className="grid md:grid-cols-2 gap-6">


          <ScrollReveal className="p-6 rounded-3xl bg-white border shadow-sm">
            <h3 className="font-semibold mb-4">Rating distribution</h3>

            {stats.byRating.map((r) => {
              const percent = (r.count / stats.total) * 100;

              return (
                <div key={r.star} className="flex items-center gap-3 mb-3">
                  <span className="w-16">
                    {r.star} {ratingToFace(r.star)}
                  </span>

                  <div className="flex-1 bg-gray-200 h-3 rounded-full">
                    <div
                      className="bg-black h-3 rounded-full"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <span>{Math.round(percent)}%</span>
                </div>
              );
            })}
          </ScrollReveal>


          <ScrollReveal className="p-6 rounded-3xl bg-white border shadow-sm">
            <h3 className="font-semibold mb-4">What people mention</h3>

            <div className="flex flex-wrap gap-2">
              {stats.byTag.map((t) => (
                <div key={t.tag} className="px-3 py-2 rounded bg-gray-100">
                  {t.tag} ({t.count})
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>


      <ScrollReveal className="p-6 rounded-3xl bg-white border shadow-sm">
        <h3 className="font-semibold mb-4">Top helpful reviews</h3>

        <div className="grid md:grid-cols-3 gap-4">
          {stats.topHelpful.map((r) => (
            <div key={r.id} className="p-4 border rounded-xl">
              <div className="flex justify-between">
                <span>{r.name}</span>
                <span>{ratingToFace(r.rating)}</span>
              </div>

              <p className="text-sm mt-2">{r.comment}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </>
  );
}

