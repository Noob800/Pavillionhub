import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Filter, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function ProductsPage() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const categoryParam = searchParams.get('category') || '';
  const brandParam = searchParams.get('brand') || '';
  const minPriceParam = searchParams.get('minPrice') || '0';
  const maxPriceParam = searchParams.get('maxPrice') || '5000';
  const sortByParam = searchParams.get('sortBy') || 'newest';
  const qParam = searchParams.get('q') || '';

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: () => apiFetch('/categories'),
  });

  const { data: productsData, isLoading } = useQuery<{ products: Product[], total: number }>({
    queryKey: ['products', categoryParam, brandParam, minPriceParam, maxPriceParam, sortByParam, qParam],
    queryFn: () => {
      const params = new URLSearchParams();
      if (categoryParam) params.append('category', categoryParam);
      if (brandParam) params.append('brand', brandParam);
      if (minPriceParam) params.append('minPrice', minPriceParam);
      if (maxPriceParam) params.append('maxPrice', maxPriceParam);
      if (sortByParam) params.append('sortBy', sortByParam);
      if (qParam) params.append('q', qParam);
      return apiFetch(`/products?${params.toString()}`);
    },
  });

  const updateFilters = (updates: Record<string, string>) => {
    const newParams = new URLSearchParams(window.location.search);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    setLocation(`/products?${newParams.toString()}`);
  };

  const clearFilters = () => {
    setLocation('/products');
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold mb-4">Categories</h3>
        <div className="space-y-2">
          {categories?.map((cat) => (
            <div key={cat.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${cat.id}`} 
                checked={categoryParam === cat.slug}
                onCheckedChange={(checked) => {
                  updateFilters({ category: checked ? cat.slug : '' });
                }}
              />
              <Label htmlFor={`cat-${cat.id}`} className="text-sm font-medium leading-none cursor-pointer">
                {cat.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-bold mb-4">Price Range</h3>
        <div className="space-y-4">
          <Slider
            defaultValue={[parseInt(minPriceParam), parseInt(maxPriceParam)]}
            max={5000}
            step={100}
            onValueCommit={(vals) => {
              updateFilters({ minPrice: vals[0].toString(), maxPrice: vals[1].toString() });
            }}
          />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">${minPriceParam}</span>
            <span className="text-sm text-muted-foreground">${maxPriceParam}</span>
          </div>
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={clearFilters}>
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0">
          <FilterSidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-grow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">
                {qParam ? `Search results for "${qParam}"` : 'All Products'}
              </h1>
              <p className="text-muted-foreground">
                Showing {productsData?.products?.length || 0} products
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <FilterSidebar />
                  </div>
                </SheetContent>
              </Sheet>

              <Select 
                value={sortByParam} 
                onValueChange={(val) => updateFilters({ sortBy: val })}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-zinc-800 animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <ProductGrid products={productsData?.products || []} />
          )}
        </main>
      </div>
    </div>
  );
}
