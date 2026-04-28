import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Filter, X, ChevronRight } from 'lucide-react';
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

  const removeFilter = (key: string) => {
    updateFilters({ [key]: '' });
  };

  const clearFilters = () => {
    setLocation('/products');
  };

  const activeFilters = [
    { key: 'category', value: categoryParam, label: `Category: ${categoryParam}` },
    { key: 'brand', value: brandParam, label: `Brand: ${brandParam}` },
    { key: 'minPrice', value: minPriceParam !== '0' ? minPriceParam : '', label: `Min Price: $${minPriceParam}` },
    { key: 'maxPrice', value: maxPriceParam !== '5000' ? maxPriceParam : '', label: `Max Price: $${maxPriceParam}` },
    { key: 'q', value: qParam, label: `Search: ${qParam}` },
  ].filter(f => f.value);

  const FilterSidebar = () => (
    <div className="space-y-8 py-4">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Categories</h3>
        <div className="space-y-3">
          {categories?.map((cat) => (
            <div key={cat.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${cat.id}`} 
                checked={categoryParam === cat.slug}
                onCheckedChange={(checked) => {
                  updateFilters({ category: checked ? cat.slug : '' });
                }}
              />
              <Label htmlFor={`cat-${cat.id}`} className="text-sm font-medium leading-none cursor-pointer hover:text-emerald-600 transition-colors">
                {cat.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Price Range</h3>
        <div className="space-y-6 px-2">
          <Slider
            defaultValue={[parseInt(minPriceParam), parseInt(maxPriceParam)]}
            max={5000}
            step={100}
            onValueCommit={(vals) => {
              updateFilters({ minPrice: vals[0].toString(), maxPrice: vals[1].toString() });
            }}
            className="py-4"
          />
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-zinc-400 font-bold">Min</span>
              <span className="text-sm font-semibold">${minPriceParam}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] uppercase text-zinc-400 font-bold">Max</span>
              <span className="text-sm font-semibold">${maxPriceParam}</span>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      {activeFilters.length > 0 && (
        <Button variant="ghost" className="w-full text-zinc-500 hover:text-red-500 h-8 text-xs font-bold uppercase tracking-wider" onClick={clearFilters}>
          Clear All Filters
        </Button>
      )}
    </div>
  );

  const currentCategoryName = categories?.find(c => c.slug === categoryParam)?.name || 'All Products';

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-zinc-50 border-b border-zinc-200 py-8">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Link href="/" className="hover:text-emerald-600">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-zinc-900 font-medium">{currentCategoryName}</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 mb-2">
                {qParam ? `Search: "${qParam}"` : currentCategoryName}
              </h1>
              <p className="text-sm text-zinc-500">
                Found {productsData?.products?.length || 0} products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-[240px] shrink-0 sticky top-[73px] h-[calc(100vh-100px)] overflow-y-auto pr-4">
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {activeFilters.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => removeFilter(filter.key)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-zinc-200 rounded-full text-xs font-medium hover:border-emerald-500 hover:text-emerald-600 transition-colors group"
                    >
                      {filter.label}
                      <X className="h-3 w-3 text-zinc-400 group-hover:text-emerald-600" />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="md:hidden border-zinc-200">
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px]">
                      <SheetHeader className="text-left border-b pb-4">
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-4">
                        <FilterSidebar />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 hidden sm:inline">Sort By</span>
                    <Select 
                      value={sortByParam} 
                      onValueChange={(val) => updateFilters({ sortBy: val })}
                    >
                      <SelectTrigger className="w-[160px] h-9 border-zinc-200 text-sm">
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
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="aspect-[3/4] bg-zinc-100 animate-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <>
                <ProductGrid products={productsData?.products || []} />
                
                {/* Pagination */}
                <div className="mt-12 flex items-center justify-center gap-2">
                  <Button variant="outline" size="sm" className="border-zinc-200" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 hover:text-white">
                    1
                  </Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-emerald-600 hover:text-emerald-600">
                    2
                  </Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-emerald-600 hover:text-emerald-600">
                    Next
                  </Button>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
