import React, { useState } from "react";
import { reviews } from "../data/reviews";
import ScrollReveal from "./ScrollReveal";

export default function ReviewSection() {
  const total = reviews.length;
  const [filter, setFilter] = useState(0);

  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  const filteredReviews = filter
    ? reviews.filter((r) => r.rating === filter)
    : reviews;

  return (
    <div className="max-w-7xl mx-auto p-10 space-y-10">

      <div className="max-w-3xl mx-auto text-center p-8 rounded-3xl bg-gradient-to-br from-[#f0fdf4] to-white border border-green-200/50 shadow-sm animate-fade-in-up">
        <h2 className="text-3xl md:text-5xl font-extrabold text-green-900 select-none">
          <span className="inline-flex items-center gap-3">
            <span
              className="inline-block motion-reduce:animate-none animate-bounce"
              aria-hidden="true"
            >
              🍀
            </span>
            <span className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent">
              What Our Customers Are Saying
            </span>
            <span
              className="inline-block motion-reduce:animate-none animate-bounce"
              style={{ animationDelay: '200ms' }}
              aria-hidden="true"
            >
              🍀
            </span>
          </span>
        </h2>
        <p className="mt-4 text-green-700/80 font-medium">Read verified testimonials from our happy customers.</p>
      </div>


      <div className="grid md:grid-cols-2 gap-6">


        <ScrollReveal animation="fade-up" delay={100} className="group p-6 bg-white rounded-3xl shadow-sm border border-[#e6c8a0] hover:shadow-lg hover:-translate-y-0.5 transition duration-200 motion-reduce:transition-none">
          <h2 className="text-4xl font-bold">
            4.8{" "}
            <span className="inline-flex items-center gap-0.5 align-middle">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-transform duration-200 hover:scale-150 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  🍀
                </span>
              ))}
            </span>
          </h2>
          <p className="text-gray-500">Based on {total} reviews</p>

          <div className="flex justify-between mt-6 text-center gap-4">
            <div>
              <p className="font-bold text-[#5a2d0c]">98%</p>
              <p className="text-xs text-gray-500">Recommend</p>
            </div>
            <div>
              <p className="font-bold flex items-center gap-1 justify-center"><span className="animate-pulse">🔥</span> 45</p>
              <p className="text-xs text-gray-500">Bought past 24h</p>
            </div>
            <div>
              <p className="font-bold">2.1K+</p>
              <p className="text-xs text-gray-500">Verified</p>
            </div>
            <div>
              <p className="font-bold text-[#5a2d0c]">100%</p>
              <p className="text-xs text-gray-500">Natural</p>
            </div>
          </div>
        </ScrollReveal>


        <ScrollReveal animation="fade-up" delay={200} className="group p-6 bg-white rounded-3xl shadow-sm border border-[#e6c8a0] hover:shadow-lg hover:-translate-y-0.5 transition duration-200 motion-reduce:transition-none">
          <h3 className="font-semibold mb-4">Rating Breakdown</h3>

          {counts.map((r) => {
            const percent = total
              ? ((r.count / total) * 100).toFixed(0)
              : 0;

            return (
              <div
                key={r.star}
                className="flex items-center gap-3 mb-3 group/row"
              >
                <span className="w-16 text-sm flex items-center gap-1">
                  <span className="font-semibold">{r.star}</span>
                  <span
                    className="inline-block transition-transform duration-200 hover:scale-150 group-hover/row:scale-125 motion-reduce:transition-none"
                    aria-hidden="true"
                  >
                    🍀
                  </span>
                </span>

                <div className="flex-1 bg-[#f5f5f5] h-3 rounded-full overflow-hidden transition-all duration-200 ease-out group-hover/row:h-4 motion-reduce:transition-none">
                  <div
                    className="bg-[#5a2d0c] h-3 rounded-full transition-all duration-700 ease-out group-hover/row:h-4 group-hover/row:brightness-110 motion-reduce:transition-none"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <span className="text-sm text-gray-600">
                  {percent}%
                </span>
              </div>
            );
          })}
        </ScrollReveal>
      </div>


      <ScrollReveal animation="fade-up" delay={300} className="p-6 bg-[#5a2d0c] text-[#f5f5f5] rounded-3xl flex flex-col justify-center items-center text-center shadow-md">
        <h3 className="text-2xl font-bold tracking-wide">
          Leave a review
        </h3>
        <p className="opacity-80 mt-2 mb-6">Share your experience with others!</p>
        <button className="bg-white text-[#5a2d0c] font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform duration-200">
          Write review
        </button>
      </ScrollReveal>


      <div className="flex flex-wrap gap-3 items-center">
        <button
          onClick={() => setFilter(0)}
          className={`px-4 py-2 rounded-full shadow-sm transition duration-200 ${filter === 0 ? "bg-[#5a2d0c] text-white" : "bg-white border hover:bg-gray-50"}`}
        >
          All Reviews ({total})
        </button>

        {[5, 4, 3, 2, 1].map((r) => (
          <button
            key={r}
            onClick={() => setFilter(r)}
            className={`group/filter px-4 py-2 rounded-full border transition duration-200 ${filter === r ? "bg-[#e6c8a0] border-[#e6c8a0]" : "bg-[#f5f5f5] border-transparent hover:border-[#e6c8a0] hover:bg-white"}`}
          >
            <span className="inline-flex items-center gap-1">
              {r}
              <span
                className="inline-block transition-transform duration-200 group-hover/filter:scale-125 motion-reduce:transition-none"
                aria-hidden="true"
              >
                🍀
              </span>
            </span>
          </button>
        ))}

        <div className="ml-auto">
          <select className="border border-[#e6c8a0] px-3 py-2 rounded-full bg-white hover:shadow-sm transition duration-200 motion-reduce:transition-none">
            <option>Most Recent</option>
          </select>
        </div>
      </div>


      <div className="space-y-6">
        {filteredReviews.map((review, idx) => {
          const hoverCoverage = (review.rating / 5) * 100;

          return (
            <ScrollReveal key={review.id} animation="fade-up" delay={(idx % 3) * 100}>
              <div className="group relative overflow-hidden rounded-3xl bg-white border border-[#e6c8a0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 motion-reduce:transition-none">


                <div className="h-2 w-full bg-gradient-to-r from-green-400 to-green-600"></div>


                <div
                  className="pointer-events-none absolute inset-y-0 left-0 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none"
                  style={{
                    width: `${hoverCoverage}%`,
                    background:
                      "linear-gradient(90deg, rgba(34, 197, 94, 0.24) 0%, rgba(34, 197, 94, 0.12) 78%, rgba(34, 197, 94, 0) 100%)",
                  }}
                />


                <div
                  className="pointer-events-none absolute -top-10 -right-10 text-8xl opacity-[0.06] rotate-12 select-none"
                  aria-hidden="true"
                >
                  🍀
                </div>

                <div className="p-6 relative flex justify-between gap-6">

                  <div className="flex gap-4 flex-1">

                    <div className={`w-12 h-12 rounded-full ${review.avatarColor} flex items-center justify-center text-white text-sm font-bold ring-2 ring-white shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                      {review.avatar}
                    </div>

                    <div className="flex-1">
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-[10px] text-gray-400">📍 {review.location}</p>
                      {review.verified && <p className="text-xs text-green-600">✔ Verified Buyer</p>}
                      <p className="text-xs text-gray-500">{review.time} · Bought: {review.purchasedSize}</p>

                      <div className="mt-2 text-green-700 tracking-wide flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <span key={i} className="inline-block transition-transform duration-200 hover:scale-150 hover:-rotate-6 motion-reduce:transition-none" aria-hidden="true">🍀</span>
                        ))}
                      </div>

                      <p className="mt-1 font-semibold text-sm">{review.title}</p>
                      <p className="mt-1 font-medium text-sm text-gray-700">{review.comment}</p>

                      <span className="text-xs bg-green-100 px-3 py-1.5 rounded-full mt-2 inline-flex items-center gap-1 border border-green-200 cursor-pointer hover:bg-green-200 hover:scale-105 hover:shadow-sm transition-all duration-200">
                        <span aria-hidden="true">🏷️</span>
                        {review.tag}
                      </span>

                      {review.rating >= 4 && (
                        <div className="mt-4 text-xs font-semibold text-green-700 flex items-center gap-1">
                          <span aria-hidden="true">👍</span> I recommend this product
                        </div>
                      )}
                    </div>
                  </div>


                  <div className="text-sm text-gray-500 flex-shrink-0">
                    <button className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-50 border hover:bg-white hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition duration-200 motion-reduce:transition-none">
                      <span
                        className="inline-block group-hover:animate-bounce motion-reduce:group-hover:animate-none"
                        aria-hidden="true"
                      >
                        👍
                      </span>
                      Helpful ({review.helpful})
                    </button>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>


      <div className="text-center pt-2">
        <button className="border px-6 py-2 rounded-full bg-white hover:bg-gray-100 hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition duration-200 motion-reduce:transition-none">
          Load More Reviews
        </button>
      </div>

    </div>
  );
}