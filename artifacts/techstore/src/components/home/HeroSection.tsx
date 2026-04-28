import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden bg-black">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-emerald-500/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-blue-500/20 blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm text-sm text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium">Next-Gen Tech is here</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Premium Tech, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
              Delivered.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Experience the pinnacle of technology with our curated collection of high-performance gadgets and innovative electronics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Link href="/products">
              <Button size="lg" className="bg-white text-black hover:bg-zinc-200 font-bold px-8">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/deals">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold px-8">
                Explore Deals
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8 animate-in fade-in duration-1000 delay-500">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">2.5k+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Products</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">99%</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Satisfaction</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">24h</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full hidden lg:block opacity-50">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent z-10" />
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-transparent flex items-center justify-center">
             <div className="w-96 h-96 border border-white/5 rounded-full flex items-center justify-center animate-spin-slow">
                <div className="w-72 h-72 border border-white/10 rounded-full flex items-center justify-center">
                   <div className="w-48 h-48 border border-white/20 rounded-full bg-gradient-to-tr from-emerald-500/20 to-blue-500/20 backdrop-blur-3xl" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
