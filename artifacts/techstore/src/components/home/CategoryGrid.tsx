import React from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  slug: string;
  isService?: boolean;
}

const categoryMeta: Record<string, { image: string; label: string }> = {
  laptops: {
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85",
    label: "Laptops",
  },
  desktops: {
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=85",
    label: "Desktops",
  },
  accessories: {
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=85",
    label: "Accessories",
  },
  components: {
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=85",
    label: "Components",
  },
  repairs: {
    image: "https://images.unsplash.com/photo-1580191947416-62d35a55e71d?w=600&q=85",
    label: "Repairs",
  },
  upgrades: {
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=85",
    label: "Upgrades",
  },
  "trade-in": {
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=85",
    label: "Trade-In",
  },
  business: {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=85",
    label: "Business",
  },
};

function CategoryCard({ category, href }: { category: Category; href: string }) {
  const meta = categoryMeta[category.slug.toLowerCase()];
  if (!meta) return null;

  return (
    <Link href={href}>
      <div className="group relative rounded-2xl overflow-hidden cursor-pointer bg-zinc-900">
        {/* Portrait aspect on desktop, landscape on mobile */}
        <div className="aspect-[4/3] sm:aspect-[3/4] lg:aspect-[3/4]">
          <img
            src={meta.image}
            alt={meta.label}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {/* Rich bottom-to-top gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Service pill — top-right */}
          {category.isService && (
            <div className="absolute top-2.5 right-2.5 z-10">
              <span className="bg-blue-600/90 backdrop-blur-sm text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md">
                Service
              </span>
            </div>
          )}

          {/* Bottom label */}
          <div className="absolute bottom-0 left-0 right-0 p-3.5 z-10 flex items-end justify-between">
            <span className="text-white font-bold text-[15px] leading-tight drop-shadow-md">
              {meta.label}
            </span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/15 backdrop-blur-sm rounded-full p-1.5">
              <ArrowRight className="h-3.5 w-3.5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export const CategoryGrid: React.FC = () => {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      const data = await apiFetch('/categories') as Category[];
      const serviceCategories: Category[] = [
        { id: 901, name: "Repairs", slug: "repairs", isService: true },
        { id: 902, name: "Upgrades", slug: "upgrades", isService: true },
        { id: 903, name: "Trade-In", slug: "trade-in", isService: true },
        { id: 904, name: "Business", slug: "business", isService: true },
      ];
      return [...data, ...serviceCategories];
    },
  });

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4">

        {/* Section header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-1">Browse</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">Explore Pavillion Hub</h2>
          </div>
          <Link href="/products" className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            View all products
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {categories?.map((category) => {
              const href = category.isService
                ? `/services/${category.slug}`
                : `/products?category=${category.slug}`;
              return (
                <CategoryCard key={category.id} category={category} href={href} />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
