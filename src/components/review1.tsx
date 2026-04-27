

import React from "react";
import { useState } from "react";
import ReviewCards from "./emoji";
import CloverReviewSection from "./clover";
import DrawerReviewSection from "./drawer";


export default function ReviewContainer() {
  const [active, setActive] = useState("cards");

  return (
    <div className="w-full bg-gradient-to-br from-[#fffcf8] via-[#faebd7] to-[#fdf9f1] animate-gradient-xy min-h-screen py-10 transition-colors duration-500 relative overflow-hidden z-0">


      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#f3e1c9] mix-blend-multiply filter blur-[100px] opacity-70 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-[#e6c8a0] mix-blend-multiply filter blur-[100px] opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-[#d4b58b] mix-blend-multiply filter blur-[100px] opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-10 relative z-10">

        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#4a2409] tracking-tight">
            Review Experience Variations
          </h2>
          <p className="text-[#5a2d0c]/70 max-w-2xl mx-auto">
            Explore different visual representations of customer feedback, from immersive floating drawers to data-rich interactive cards.
          </p>
        </div>


        <div className="mb-12 flex flex-col items-center animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f5f5f5] border border-[#e6c8a0] shadow-sm">
            <button
              type="button"
              onClick={() => setActive("cards")}
              aria-pressed={active === "cards"}
              className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 motion-reduce:transition-none ${active === "cards"
                  ? "bg-[#5a2d0c] text-white shadow-sm"
                  : "text-[#5a2d0c]/80 hover:bg-white hover:text-[#5a2d0c]"
                }`}
            >
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">😍</span>
                Emoji
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActive("comments")}
              aria-pressed={active === "comments"}
              className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 motion-reduce:transition-none ${active === "comments"
                  ? "bg-[#5a2d0c] text-white shadow-sm"
                  : "text-[#5a2d0c]/80 hover:bg-white hover:text-[#5a2d0c]"
                }`}
            >
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">🍀</span>
                Clover
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActive("drawer")}
              aria-pressed={active === "drawer"}
              className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 motion-reduce:transition-none ${active === "drawer"
                  ? "bg-[#5a2d0c] text-white shadow-sm"
                  : "text-[#5a2d0c]/80 hover:bg-white hover:text-[#5a2d0c]"
                }`}
            >
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">🗂️</span>
                Drawer
              </span>
            </button>
          </div>

          <p className="mt-2 text-sm text-[#5a2d0c]/70">
            Selected:{" "}
            <span className="font-semibold">
              {active === "cards"
                ? "Emoji"
                : active === "comments"
                  ? "Clover"
                  : "Drawer"}
            </span>
          </p>
        </div>


        <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          {active === "cards" && <ReviewCards></ReviewCards>}
          {active === "comments" && <CloverReviewSection></CloverReviewSection>}
          {active === "drawer" && <DrawerReviewSection />}
        </div>
      </div>
    </div>
  );
}