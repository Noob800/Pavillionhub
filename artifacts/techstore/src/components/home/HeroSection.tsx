import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, Wrench } from 'lucide-react';

const TRUST_POINTS = [
  { label: "Free Nairobi Delivery", sub: "Orders KES 50k+" },
  { label: "Same-Day Repairs", sub: "Walk-in welcome" },
  { label: "1-Year Warranty", sub: "All products" },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      {/* Radial glow */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/3 pointer-events-none" />
      {/* Noise / dot grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          backgroundSize: '160px 160px',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ── Left: Copy ───────────────────────── */}
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold tracking-wider uppercase mb-5 md:mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              Nairobi's Tech Hub 🇰🇪
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.05] mb-5 md:mb-6">
              Premium Tech,
              <br />
              <span className="text-blue-400">Kenyan Prices.</span>
            </h1>

            <p className="text-base md:text-lg text-zinc-400 mb-8 max-w-md leading-relaxed">
              Laptops, desktops, repairs, upgrades, and trade-ins.
              Kenya's most trusted technology partner in Westlands.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/products">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 font-bold px-7 rounded-xl h-12 shadow-lg shadow-blue-900/30">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services/repairs">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white font-semibold px-7 rounded-xl h-12"
                >
                  <Wrench className="mr-2 h-4 w-4" />
                  Book a Repair
                </Button>
              </Link>
            </div>

            {/* Trust micro-strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {TRUST_POINTS.map((tp) => (
                <div key={tp.label} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span className="text-[12px] text-zinc-300 font-medium">
                    {tp.label}
                    <span className="text-zinc-600 ml-1">{tp.sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Editorial image ─────────── */}
          <div className="lg:col-span-5 hidden lg:flex justify-end">
            <div className="relative w-full max-w-sm">
              {/* Main image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=85"
                  alt="MacBook Pro"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Floating product pill */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">MacBook Pro M3 Max</p>
                    <p className="text-zinc-400 text-[11px] mt-0.5">Apple · 16-inch</p>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-300 font-extrabold text-sm">KES 519k</p>
                    <p className="text-zinc-500 text-[10px]">+ Free delivery</p>
                  </div>
                </div>
              </div>

              {/* Floating secondary card — top-left offset */}
              <div className="absolute -left-10 top-14 bg-zinc-900 border border-zinc-800 rounded-xl p-3 shadow-xl w-36">
                <img
                  src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=200&q=80"
                  alt="Gaming PC"
                  className="w-full aspect-video rounded-lg object-cover mb-2"
                />
                <p className="text-white text-[11px] font-semibold leading-tight">Custom RTX 4090</p>
                <p className="text-blue-400 text-[11px] font-bold mt-0.5">KES 779k</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile hero background hint */}
      <div className="lg:hidden w-full h-1 bg-gradient-to-r from-blue-600 to-blue-800" />
    </section>
  );
};
