import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[520px] md:min-h-[600px] flex items-center overflow-hidden bg-zinc-950">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side */}
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-500 text-xs font-bold tracking-wider uppercase mb-6">
              NEW ARRIVALS 2024
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              The Future of Tech. <br />
              Yours to Own.
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-lg">
              Experience the pinnacle of technology with our curated collection of high-performance gadgets and innovative electronics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-emerald-600 text-white hover:bg-emerald-700 font-bold px-8">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/deals">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8">
                  View Deals
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Side - Image Grid */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
                "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
                "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&q=80",
                "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80"
              ].map((url, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden border border-zinc-800">
                  <img 
                    src={url} 
                    alt={`Product ${i + 1}`} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
