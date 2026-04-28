import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ProductGrid } from '@/components/products/ProductGrid';
import { AIRecommendWidget } from '@/components/ai/AIRecommendWidget';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { ShieldCheck, Truck, RotateCcw, Headphones } from 'lucide-react';

const TrustSignals = () => (
  <section className="py-12 border-y border-zinc-800">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: <Truck className="h-8 w-8 text-emerald-500" />, title: "Free Shipping", desc: "On all orders over $999" },
          { icon: <ShieldCheck className="h-8 w-8 text-emerald-500" />, title: "Secure Payment", desc: "100% secure payment processing" },
          { icon: <RotateCcw className="h-8 w-8 text-emerald-500" />, title: "Easy Returns", desc: "30-day money back guarantee" },
          { icon: <Headphones className="h-8 w-8 text-emerald-500" />, title: "24/7 Support", desc: "Dedicated support team" },
        ].map((signal, index) => (
          <div key={index} className="flex items-center gap-4">
            {signal.icon}
            <div>
              <h3 className="font-bold">{signal.title}</h3>
              <p className="text-sm text-muted-foreground">{signal.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProductSection = ({ title, queryKey, endpoint }: { title: string, queryKey: string, endpoint: string }) => {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [queryKey],
    queryFn: () => apiFetch(endpoint),
  });

  if (isLoading) return null;
  if (!products || products.length === 0) return null;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">{title}</h2>
        <ProductGrid products={products} />
      </div>
    </section>
  );
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CategoryGrid />
      
      <ProductSection 
        title="Featured Products" 
        queryKey="featured-products" 
        endpoint="/products/featured" 
      />
      
      <TrustSignals />
      
      <ProductSection 
        title="New Arrivals" 
        queryKey="new-arrivals" 
        endpoint="/products/new-arrivals" 
      />
      
      <AIRecommendWidget />
      
      <ProductSection 
        title="Bestsellers" 
        queryKey="bestsellers" 
        endpoint="/products/bestsellers" 
      />
    </div>
  );
}
