import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Timer, Zap, Percent } from 'lucide-react';

export default function DealsPage() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['deals'],
    queryFn: async () => {
      const data = await apiFetch<any>(`/products?onSale=true&limit=20`);
      return data.products;
    },
  });

  // Countdown timer logic
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59);
      
      const diff = endOfDay.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      setTimeLeft({
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container py-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-blue-600 p-8 md:p-12 mb-12 text-white">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Zap size={14} /> Flash Sale
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Exclusive Deals of the Week</h1>
            <p className="text-emerald-50/80 text-lg">
              Save big on premium tech. Hand-picked products with up to 40% off. 
              Limited quantities available.
            </p>
          </div>
          
          <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center min-w-[200px]">
            <p className="text-sm font-medium text-emerald-100 mb-3 flex items-center justify-center gap-2">
              <Timer size={16} /> Deals end in:
            </p>
            <div className="flex gap-4 justify-center">
              <div className="flex flex-col">
                <span className="text-3xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-[10px] uppercase opacity-70">Hours</span>
              </div>
              <span className="text-3xl font-bold">:</span>
              <div className="flex flex-col">
                <span className="text-3xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-[10px] uppercase opacity-70">Mins</span>
              </div>
              <span className="text-3xl font-bold">:</span>
              <div className="flex flex-col">
                <span className="text-3xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="text-[10px] uppercase opacity-70">Secs</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract background shapes */}
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <Percent className="text-accent" />
        <h2 className="text-2xl font-bold">Limited Time Offers</h2>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : products && products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="py-24 text-center border rounded-lg bg-muted/30">
          <p className="text-muted-foreground">No active deals at the moment. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
