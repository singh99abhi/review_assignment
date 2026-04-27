import React, { useState, useEffect } from "react";
import { reviews } from "../data/reviews";

function LiveCounter({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    // Random interval between 3s and 8s
    const interval = setInterval(() => {
      // 30% chance to increment to simulate live user activity
      if (Math.random() > 0.7) {
        setCount((c: number) => c + Math.floor(Math.random() * 2) + 1);
      }
    }, Math.random() * 5000 + 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="flex items-center gap-1">
      <span className="animate-pulse">👍</span>
      <span className="font-medium transition-all duration-300">{count.toLocaleString()}</span>
    </span>
  );
}

function ratingToFace(rating: number) {
  if (rating >= 5) return "😍";
  if (rating === 4) return "🙂";
  if (rating === 3) return "😐";
  if (rating === 2) return "😕";
  return "😡";
}

export default function DrawerReviewSection() {
  const looped = [...reviews, ...reviews, ...reviews, ...reviews];
  const lane1 = looped.slice(0, 10);
  const lane2 = looped.slice(5, 15);
  const lane3 = looped.slice(2, 12);

  return (
    <div className="w-full py-10 space-y-6 overflow-hidden">
      <div className="px-10 max-w-7xl mx-auto animate-fade-in-up">
        <div className="inline-block p-6 rounded-3xl bg-gradient-to-br from-[#fdf7f1] to-white border border-[#e6c8a0]/50 shadow-sm mb-2">
          <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#5a2d0c] to-[#a05a2c] bg-clip-text text-transparent">
            Infinity Floating Reviews
          </h2>
          <p className="text-sm md:text-base text-[#5a2d0c]/70 mt-2 font-medium">
            Reviews float around in endless motion. Hover over any card to inspect.
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden border-y border-[#e6c8a0] bg-gradient-to-b from-[#f5f5f5] to-white py-6 md:py-8 space-y-4">
        {[lane1, lane2, lane3].map((lane, laneIndex) => (
          <div key={laneIndex} className="overflow-hidden lane">
            <div
              className={`flex w-max gap-4 lane-track ${laneIndex % 2 === 0
                ? "animate-[infinite-lane-left_60s_linear_infinite]"
                : "animate-[infinite-lane-right_55s_linear_infinite]"
                }`}
            >
              {[...lane, ...lane].map((review, cardIndex) => (
                <article
                  key={`${laneIndex}-${review.id}-${cardIndex}`}
                  className="w-[320px] md:w-[380px] rounded-2xl border border-[#e6c8a0] bg-white/90 p-6 shadow-sm backdrop-blur-sm transition duration-200 review-card flex flex-col gap-3"
                  style={{
                    animation: `float-card ${3 + (cardIndex % 3)}s ease-in-out ${(cardIndex % 5) * 0.2}s infinite`,
                  }}
                >
                  {/* User Row */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ring-2 ring-white shadow`}>
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#5a2d0c] truncate">{review.name}</p>
                      <p className="text-[10px] text-gray-400 truncate">📍 {review.location}</p>
                    </div>
                    <span className="text-xl flex-shrink-0" aria-hidden="true">{ratingToFace(review.rating)}</span>
                  </div>

                  {/* Stars + Verified */}
                  <div className="flex items-center gap-2 group/stars">
                    <div className="flex text-sm transition-transform duration-300 group-hover/stars:scale-110 origin-left" aria-label={`${review.rating} stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={i < review.rating ? "text-yellow-400 group-hover/stars:text-yellow-500 transition-colors" : "text-gray-200"}>★</span>
                      ))}
                    </div>
                    {review.verified && <span className="text-[9px] text-green-600 font-bold uppercase tracking-wider bg-green-50 px-1.5 py-0.5 rounded border border-green-200">✔ Verified</span>}
                    <span className="text-[10px] text-gray-400 ml-auto">{review.time}</span>
                  </div>

                  {/* Title */}
                  <p className="text-sm font-semibold text-gray-800">{review.title}</p>

                  {/* Comment */}
                  <p className="text-sm text-gray-600 line-clamp-3">{review.comment}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#e6c8a0]/40">
                    <span className="text-xs bg-[#5a2d0c] text-white px-2.5 py-1 rounded-full cursor-pointer hover:bg-[#7a3d1c] hover:scale-105 hover:shadow-sm active:scale-95 transition-all duration-200">#{review.tag}</span>
                    <span className="text-[10px] text-gray-400">Bought: {review.purchasedSize}</span>
                    <span className="text-xs text-[#5a2d0c]/80 flex items-center group-hover:bg-[#5a2d0c]/10 cursor-pointer px-2 py-0.5 rounded transition-colors">
                      <LiveCounter initialCount={review.helpful} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes infinite-lane-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes infinite-lane-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          @keyframes float-card {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }

          .lane:hover .lane-track {
            animation-play-state: paused;
          }

          .lane:hover .review-card {
            opacity: 0.72;
            transform: scale(0.98);
          }

          .lane .review-card:hover {
            opacity: 1;
            transform: scale(1.1) translateY(-4px);
            box-shadow: 0 16px 32px rgba(90, 45, 12, 0.25);
            border-color: #5a2d0c;
            z-index: 2;
          }
        `}
      </style>
    </div>
  );
}

