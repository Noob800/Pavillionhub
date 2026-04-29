import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK_CHIPS = [
  { label: "Laptop under 80K",   q: "laptop under 80000" },
  { label: "MacBook Pro",        q: "macbook pro" },
  { label: "Screen repair",      q: "screen repair" },
  { label: "Gaming PC build",    q: "gaming pc build" },
  { label: "Compare laptops",    q: "compare laptops" },
];

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSubmit = (q?: string) => {
    const searchQuery = q ?? query;
    const lq = searchQuery.toLowerCase();
    if (lq.includes("repair") || lq.includes("fix") || lq.includes("broken")) {
      setLocation(`/services/repairs?q=${encodeURIComponent(searchQuery)}`);
    } else if (lq.includes("trade-in") || lq.includes("trade in") || lq.includes("sell")) {
      setLocation("/services/trade-in");
    } else if (lq.includes("compare") || lq.includes(" vs ")) {
      setLocation(`/compare?q=${encodeURIComponent(searchQuery)}`);
    } else if (lq.includes("upgrade")) {
      setLocation("/services/upgrades");
    } else if (lq.includes("business") || lq.includes("procurement") || lq.includes("quote")) {
      setLocation("/services/business");
    } else {
      setLocation(`/products?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      {/* ── Hero search section ──────────────────────────── */}
      <section
        className="relative bg-white py-16 md:py-24 overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle, #e4e4e7 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      >
        {/* Fade edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">

          {/* Brand logo — full mark with PAVILLION wordmark */}
          <img
            src="/pavillion-logo-clean.png"
            alt="Pavillion Hub"
            width={180}
            height={180}
            className="h-28 md:h-36 w-auto object-contain mb-6 select-none drop-shadow-sm"
            draggable={false}
          />

          {/* Eyebrow */}
          <div className="flex items-center gap-2 bg-zinc-100 border border-zinc-200 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[12px] font-bold text-zinc-600 tracking-wide">
              AI-Powered Search · Genuine Stock · Kenya's Best Prices
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-zinc-900 tracking-tight leading-[1.08] mb-4 max-w-3xl">
            Find Your Perfect
            <br />
            <span className="text-blue-600">Tech in Nairobi</span>
          </h1>

          <p className="text-zinc-500 text-base md:text-lg mb-10 max-w-xl leading-relaxed">
            Search products, book repairs, get a quote, trade in — all in one place.
          </p>

          {/* ── Search bar — TechMartKE style ── */}
          <div className="w-full max-w-2xl">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
              className="flex items-center bg-white border-2 border-zinc-200 hover:border-zinc-300 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100 rounded-full overflow-hidden shadow-lg transition-all duration-200 h-14"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Best laptop under 80K, screen repair, MacBook Pro…"
                className="flex-1 bg-transparent border-none outline-none px-5 text-[15px] text-zinc-900 placeholder:text-zinc-400 font-medium"
              />
              {/* Ask AI button — dark pill, matches TechMartKE */}
              <button
                type="submit"
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 active:scale-95 text-white font-bold text-[13px] rounded-full h-10 px-5 mr-2 transition-all duration-150 flex-shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask AI
              </button>
            </form>

            {/* Quick suggestion chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => handleSubmit(chip.q)}
                  className="px-3.5 py-1.5 bg-white border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 rounded-full text-[12px] font-medium text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Trade-in strip — matches TechMartKE black bar ── */}
      <div className="bg-zinc-900 text-white">
        <div className="container mx-auto px-4">
          <Link href="/services/trade-in" className="flex items-center justify-center gap-3 py-3.5 group">
            <span className="text-[13px] font-semibold tracking-wide">
              ↺ Trade in your device — get instant value
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </>
  );
}
