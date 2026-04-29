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
  repairs: "https://images.unsplash.com/photo-1580191947416-62d35a55e71d?w=400&q=80",
  upgrades: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",
  "trade-in": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80",
  business: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80",
};

export const CategoryGrid: React.FC = () => {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      const data = await apiFetch('/categories') as Category[];
      const serviceCategories: (Category & { isService?: boolean })[] = [
        { id: 901, name: "Repairs", slug: "repairs", isService: true },
        { id: 902, name: "Upgrades", slug: "upgrades", isService: true },
        { id: 903, name: "Trade-In", slug: "trade-in", isService: true },
        { id: 904, name: "Business", slug: "business", isService: true },
      ];
      return [...data, ...serviceCategories];
    },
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
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Explore Pavillion Hub</h2>
          <Link href="/products" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            View all products
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories?.map((category: any) => {
            const imageUrl = categoryImages[category.slug.toLowerCase()];
            const href = category.isService ? `/services/${category.slug}` : `/products?category=${category.slug}`;
            return (
              <Link key={category.id} href={href}>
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
                  
                  {category.isService && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                        SERVICE
                      </span>
                    </div>
                  )}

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
