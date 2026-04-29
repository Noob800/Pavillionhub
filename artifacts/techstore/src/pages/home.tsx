import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ProductGrid } from '@/components/products/ProductGrid';
import { AIRecommendWidget } from '@/components/ai/AIRecommendWidget';
import { FeaturedBanner } from '@/components/home/FeaturedBanner';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { ShieldCheck, Truck, Wrench, RefreshCw, Phone } from 'lucide-react';

const TrustBar = () => (
  <section className="bg-zinc-50 border-y border-zinc-200 py-6">
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap items-center justify-between gap-8 md:gap-4">
        {[
          { icon: <Truck className="h-5 w-5" />, text: "Free Nairobi Delivery (KES 50k+)" },
          { icon: <Wrench className="h-5 w-5" />, text: "Same-Day Repairs" },
          { icon: <RefreshCw className="h-5 w-5" />, text: "Trade-In Program" },
          { icon: <Phone className="h-5 w-5" />, text: "WhatsApp Support" },
        ].map((item, index) => (
          <React.Fragment key={index}>
            <div className="flex items-center gap-3 text-zinc-600">
              {item.icon}
              <span className="text-sm font-medium">{item.text}</span>
            </div>
            {index < 3 && <div className="hidden lg:block h-4 w-px bg-zinc-200" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);

const ProductSection = ({ 
  title, 
  queryKey, 
  endpoint, 
  className = "bg-white" 
}: { 
  title: string, 
  queryKey: string, 
  endpoint: string,
  className?: string
}) => {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [queryKey],
    queryFn: () => apiFetch(endpoint),
  });

  if (isLoading) return null;
  if (!products || products.length === 0) return null;

  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h2>
          <a href="/products" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            View all
          </a>
        </div>
        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  );
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      
      <TrustBar />
      
      <CategoryGrid />
      
      <ProductSection 
        title="Featured Products" 
        queryKey="featured-products" 
        endpoint="/products/featured"
        className="bg-white"
      />
      
      <FeaturedBanner />
      
      <ProductSection 
        title="New Arrivals" 
        queryKey="new-arrivals" 
        endpoint="/products/new-arrivals"
        className="bg-zinc-50"
      />
      
      <AIRecommendWidget />
      
      <ProductSection 
        title="Bestsellers" 
        queryKey="bestsellers" 
        endpoint="/products/bestsellers"
        className="bg-white"
      />
    </div>
  );
}
