export default function Navbar() {
  return (
    <header className="w-full">
      
      {/* 🔥 Top Announcement Bar */}
      <div className="bg-[#5a2d0c] text-white text-xs md:text-sm py-2">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-center gap-2 text-center tracking-wide">
            <span className="opacity-90">GET 5% OFF — USE COUPON:</span>
            <span className="font-semibold">HEALTHY5</span>
          </div>
        </div>
      </div>

      {/* 🧭 Main Navbar */}
      <nav className="bg-[#f5f5f5] border-b border-[#e6c8a0]/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-4">
          
          {/* Logo */}
          <a
            href="#"
            className="text-xl md:text-2xl font-bold tracking-[0.18em] text-[#5a2d0c] hover:text-[#4a2409] transition"
          >
            MASKA
          </a>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-[#5a2d0c]/80">
            {[
              { label: "Home", href: "#" },
              { label: "Products", href: "#" },
              { label: "Blogs", href: "#" },
              { label: "Contact", href: "#" },
              { label: "Track My Order", href: "#" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-2 hover:text-[#5a2d0c] transition"
              >
                <span className="after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-[#e6c8a0] after:transition-all after:duration-200 hover:after:w-full">
                  {item.label}
                </span>
              </a>
            ))}
            <a
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e6c8a0] text-[#5a2d0c] hover:bg-[#f5f5f5] hover:shadow-sm transition"
            >
              Shop
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-3 text-lg text-[#5a2d0c]">
            {[
              { label: "Search", icon: "🔍" },
              { label: "Account", icon: "👤" },
              { label: "Wishlist", icon: "♡" },
              { label: "Cart", icon: "👜" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#e6c8a0] hover:bg-[#f5f5f5] hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition duration-200 motion-reduce:transition-none"
              >
                <span aria-hidden="true">{item.icon}</span>
              </button>
            ))}
          </div>

        </div>
      </nav>
    </header>
  );
}