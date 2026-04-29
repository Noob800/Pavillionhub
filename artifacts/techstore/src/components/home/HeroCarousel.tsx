import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Slide {
  id: number;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  price: string;
  cta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  badge: string;
  bgFrom: string;
  bgTo: string;
}

const SLIDES: Slide[] = [
  {
    id: 0,
    eyebrow: "Staff Pick · Just Arrived",
    title: "MacBook Pro",
    titleAccent: "M3 Max.",
    description: "The most powerful Mac ever made. 40-core GPU, 128 GB unified memory. Genuine stock at Pavillion Hub Westlands.",
    price: "From KES 519,870",
    cta: { label: "Shop Laptops", href: "/products?category=laptops" },
    secondaryCta: { label: "View Details", href: "/products/1" },
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=90",
    badge: "New In",
    bgFrom: "from-zinc-950",
    bgTo: "to-zinc-900",
  },
  {
    id: 1,
    eyebrow: "Same-Day Service · Walk-In Welcome",
    title: "Expert Laptop",
    titleAccent: "Repairs.",
    description: "Screen replacements, battery swaps, liquid damage — fixed fast by Nairobi's best certified technicians. No appointment needed.",
    price: "From KES 3,500",
    cta: { label: "Book a Repair", href: "/services/repairs" },
    secondaryCta: { label: "View Services", href: "/services/repairs" },
    image: "https://images.unsplash.com/photo-1580191947416-62d35a55e71d?w=900&q=90",
    badge: "Service",
    bgFrom: "from-blue-950",
    bgTo: "to-zinc-950",
  },
  {
    id: 2,
    eyebrow: "Trade-In Programme",
    title: "Upgrade & Save",
    titleAccent: "Up to 40%.",
    description: "Get top-dollar value for your old laptop and apply it toward your next device. Instant quote in 60 seconds — no obligation.",
    price: "Instant Valuation",
    cta: { label: "Get Trade-In Value", href: "/services/trade-in" },
    secondaryCta: { label: "How It Works", href: "/services/trade-in" },
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&q=90",
    badge: "Save More",
    bgFrom: "from-slate-950",
    bgTo: "to-zinc-950",
  },
  {
    id: 3,
    eyebrow: "Custom Builds · Gaming & Workstation",
    title: "Built for Pure",
    titleAccent: "Performance.",
    description: "Custom RTX 4090 gaming rigs, professional workstations, and creative machines — configured to your exact specification.",
    price: "From KES 389,870",
    cta: { label: "Explore Desktops", href: "/products?category=desktops" },
    secondaryCta: { label: "Request Custom Build", href: "/services/business" },
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&q=90",
    badge: "Custom",
    bgFrom: "from-zinc-900",
    bgTo: "to-slate-950",
  },
];

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 5500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPaused, next]);

  const slide = SLIDES[current];

  return (
    <section
      className={cn(
        "relative min-h-[520px] md:min-h-[580px] lg:min-h-[620px] overflow-hidden bg-gradient-to-br transition-all duration-700",
        slide.bgFrom, slide.bgTo
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Grid texture */}
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Slides */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-in-out",
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Right-side image */}
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[52%] pointer-events-none select-none">
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover"
              style={{ maskImage: 'linear-gradient(to left, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0) 100%)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent lg:from-transparent lg:via-transparent" />
          </div>
        </div>
      ))}

      {/* Content layer */}
      <div className="container mx-auto px-4 relative z-20 h-full flex items-center py-16 md:py-20">
        <div className="max-w-xl">

          {/* Badge */}
          <div
            key={`badge-${current}`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-[11px] font-bold tracking-wider uppercase mb-5 animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            {slide.eyebrow}
          </div>

          {/* Headline */}
          <h1
            key={`title-${current}`}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-white mb-4 animate-in fade-in slide-in-from-bottom-3 duration-500 delay-75"
          >
            {slide.title}{" "}
            <span className="text-blue-400">{slide.titleAccent}</span>
          </h1>

          {/* Description */}
          <p
            key={`desc-${current}`}
            className="text-base md:text-lg text-zinc-300 mb-4 max-w-md leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100"
          >
            {slide.description}
          </p>

          {/* Price tag */}
          <div
            key={`price-${current}`}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-[13px] font-bold mb-7 animate-in fade-in duration-500 delay-150"
          >
            {slide.price}
          </div>

          {/* CTAs */}
          <div
            key={`cta-${current}`}
            className="flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-5 duration-500 delay-150"
          >
            <Link href={slide.cta.href}>
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 rounded-xl h-12 shadow-lg shadow-blue-900/40"
              >
                {slide.cta.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href={slide.secondaryCta.href}>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-600 text-zinc-200 hover:bg-white/10 hover:text-white hover:border-zinc-400 font-semibold px-7 rounded-xl h-12"
              >
                {slide.secondaryCta.label}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Arrow navigation */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            className={cn(
              "rounded-full transition-all duration-300",
              idx === current
                ? "w-7 h-2 bg-blue-400"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            )}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      {!isPaused && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-30">
          <div
            key={`progress-${current}`}
            className="h-full bg-blue-400/70"
            style={{
              animation: 'carousel-progress 5.5s linear forwards',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes carousel-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};
