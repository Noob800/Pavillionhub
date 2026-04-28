import React from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

interface Category {
  id: number;
  name: string;
  slug: string;
}

const categoryImages: Record<string, string> = {
  laptops: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
  desktops: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&q=80",
  accessories: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
  components: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",
  monitors: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",
};

export const CategoryGrid: React.FC = () => {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: () => apiFetch('/categories'),
  });

  if (isLoading) {
    return (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="h-8 w-48 bg-zinc-100 rounded mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="aspect-video rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Shop by Category</h2>
          <Link href="/products" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            View all
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories?.map((category) => {
            const imageUrl = categoryImages[category.slug.toLowerCase()];
            return (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <div className="group relative aspect-video md:aspect-square rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                  {imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt={category.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-zinc-900" />
                  )}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-lg text-center px-4">
                      {category.name}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
