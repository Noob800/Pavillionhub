import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ProductGrid } from '@/components/products/ProductGrid';
import { AIRecommendWidget } from '@/components/ai/AIRecommendWidget';
import { FeaturedBanner } from '@/components/home/FeaturedBanner';
import { apiFetch } from '@/lib/api';
import { Product } from '@/components/products/ProductCard';
import { Truck, Wrench, RefreshCw, MessageCircle, ShieldCheck } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Free Nairobi Delivery",
    sub: "Orders over KES 50,000",
  },
  {
    icon: Wrench,
    title: "Same-Day Repairs",
    sub: "Walk-in or book ahead",
  },
  {
    icon: ShieldCheck,
    title: "1-Year Warranty",
    sub: "On all products",
  },
  {
    icon: RefreshCw,
    title: "Trade-In Programme",
    sub: "Upgrade & save",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    sub: "0700 123 456",
  },
];

const TrustBar = () => (
  <section className="bg-white border-y border-zinc-100">
    <div className="container mx-auto px-4 py-5">
      <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
        {TRUST_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <React.Fragment key={index}>
              <div className="flex items-center gap-3 shrink-0">
                <div className="bg-blue-50 rounded-xl p-2.5 flex-shrink-0">
                  <Icon className="h-4 w-4 text-blue-600" />
                </div>
                <div className="leading-tight">
                  <p className="text-[13px] font-bold text-zinc-900 whitespace-nowrap">{item.title}</p>
                  <p className="text-[11px] text-zinc-400 whitespace-nowrap">{item.sub}</p>
                </div>
              </div>
              {index < TRUST_ITEMS.length - 1 && (
                <div className="hidden lg:block h-8 w-px bg-zinc-100 flex-shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  </section>
);

interface ProductSectionProps {
  title: string;
  eyebrow?: string;
  queryKey: string;
  endpoint: string;
  className?: string;
  limit?: number;
}

const ProductSection = ({
  title,
  eyebrow,
  queryKey,
  endpoint,
  className = "bg-white",
  limit = 8,
}: ProductSectionProps) => {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [queryKey],
    queryFn: () => apiFetch(endpoint),
  });

  if (isLoading) {
    return (
      <section className={`py-14 ${className}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-16" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5] rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) return null;

  return (
    <section className={`py-14 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            {eyebrow && (
              <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-1">{eyebrow}</p>
            )}
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">{title}</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            View all →
          </Link>
        </div>
        <ProductGrid products={products.slice(0, limit)} />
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
        eyebrow="Hand-Picked"
        queryKey="featured-products"
        endpoint="/products/featured"
        className="bg-zinc-50"
        limit={8}
      />

      <FeaturedBanner />

      <ProductSection
        title="New Arrivals"
        eyebrow="Just In"
        queryKey="new-arrivals"
        endpoint="/products/new-arrivals"
        className="bg-white"
        limit={8}
      />

      <AIRecommendWidget />

      <ProductSection
        title="Bestsellers"
        eyebrow="Most Popular"
        queryKey="bestsellers"
        endpoint="/products/bestsellers"
        className="bg-zinc-50"
        limit={8}
      />
    </div>
  );
}
