import React from 'react';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const categories = [
  { id: 1, name: 'Laptops', icon: '💻', slug: 'laptops', color: 'from-blue-500/10 to-blue-500/5' },
  { id: 2, name: 'Smartphones', icon: '📱', slug: 'smartphones', color: 'from-emerald-500/10 to-emerald-500/5' },
  { id: 3, name: 'Accessories', icon: '🎧', slug: 'accessories', color: 'from-purple-500/10 to-purple-500/5' },
  { id: 4, name: 'Gaming', icon: '🎮', slug: 'gaming', color: 'from-red-500/10 to-red-500/5' },
  { id: 5, name: 'Cameras', icon: '📷', slug: 'cameras', color: 'from-amber-500/10 to-amber-500/5' },
  { id: 6, name: 'Smart Home', icon: '🏠', slug: 'smart-home', color: 'from-cyan-500/10 to-cyan-500/5' },
];

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Browse Categories</h2>
          <Link href="/products" className="text-sm font-medium text-emerald-500 hover:text-emerald-400 transition-colors">
            View All Categories
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.slug}`}>
              <Card className={cn(
                "group cursor-pointer overflow-hidden border-none bg-gradient-to-br transition-all hover:scale-105 active:scale-95",
                category.color
              )}>
                <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-3">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </span>
                  <span className="font-semibold text-sm">
                    {category.name}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
