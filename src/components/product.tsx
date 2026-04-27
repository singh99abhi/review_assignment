import React, { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

function LiveWatchers() {
  const [count, setCount] = useState(24);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        setCount(c => Math.max(5, c + (Math.random() > 0.5 ? 1 : -1)));
      }
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50/80 px-3 py-1.5 rounded-full w-fit border border-red-100 transition-all duration-300">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
      </span>
      <span className="font-medium">{count} people are viewing this right now</span>
    </div>
  );
}

export default function ProductHero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-10 max-w-6xl mx-auto">


      <ScrollReveal animation="slide-right">
        <div className="bg-[#e6c8a0] p-6 rounded-xl flex items-center justify-center group hover:bg-[#d4b58b] hover:shadow-inner transition-all duration-500 cursor-default overflow-hidden">
          <img
            src="https://www.maskabutters.in/cdn/shop/files/1stimage_97e43668-94e5-4e14-b412-03974ad7d17d.jpg?v=1751095172&width=823" // replace with your image
            alt="product"
            className="w-[300px] object-contain group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 ease-out"
          />
        </div>
      </ScrollReveal>


      <ScrollReveal animation="slide-left" delay={100}>
        <div className="space-y-4">

          <p className="text-gray-500">Maskabutters</p>

          <h1 className="text-3xl font-bold">
            Chocolate Salvation Peanut Butter
          </h1>


          <div>
            <p className="text-sm text-gray-500 mb-2">size</p>
            <div className="flex gap-2">
              {["300g", "500g", "1Kg"].map((size) => (
                <button
                  key={size}
                  className="border px-3 py-1 rounded-lg hover:bg-black hover:text-white hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95 transition-all duration-200 ease-out"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>


          <div className="flex items-center gap-3">
            <span className="line-through text-gray-400">
              Rs. 379.00
            </span>
            <span className="text-2xl font-semibold">
              Rs. 322.20
            </span>
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
              Sale
            </span>
          </div>

          <p className="text-sm text-gray-500">Free Shipping.</p>

          <div className="flex flex-col md:flex-row md:items-center gap-4 border-b border-gray-100 pb-4">
            <div className="group flex items-center gap-2 bg-yellow-100 w-fit px-3 py-1 rounded cursor-pointer hover:bg-yellow-200 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 ease-out">
              <span className="font-semibold">4.74</span>
              <span className="group-hover:scale-125 transition-transform duration-200">⭐</span>
              <span className="text-sm text-gray-600">
                10000+ units sold
              </span>
            </div>

            <LiveWatchers />
          </div>


          <div>
            <p className="text-sm text-gray-500 mb-2">Quantity</p>
            <div className="flex items-center border rounded-lg w-fit group hover:shadow-sm hover:border-gray-400 transition-all duration-200 overflow-hidden">
              <button className="px-5 py-2 hover:bg-gray-100 active:bg-gray-200 transition-colors">-</button>
              <span className="px-4 font-medium min-w-[2.5rem] text-center">1</span>
              <button className="px-5 py-2 hover:bg-gray-100 active:bg-gray-200 transition-colors">+</button>
            </div>
          </div>


          <button className="relative w-full border py-3 rounded-lg overflow-hidden bg-black text-white hover:bg-[#333] hover:shadow-xl hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] transition-all duration-300 font-semibold group">
            <span className="relative z-10 group-hover:scale-110 inline-block transition-transform duration-300">Add to cart</span>
            <div className="absolute inset-0 w-0 bg-white/20 transition-all duration-300 ease-out group-hover:w-full"></div>
          </button>
        </div>
      </ScrollReveal>
    </div>
  );
}