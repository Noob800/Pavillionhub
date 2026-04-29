import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { AISearchBar } from '@/components/ai/AISearchBar';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Filter, X, ChevronRight, Wrench, Zap, ArrowLeftRight, Building2, Sparkles } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { formatKES } from '@/lib/currency';
import { cn } from '@/lib/utils';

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
  const maxPriceParam = searchParams.get('maxPrice') || '500000';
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
    { key: 'minPrice', value: minPriceParam !== '0' ? minPriceParam : '', label: `Min: KES ${minPriceParam}` },
    { key: 'maxPrice', value: maxPriceParam !== '500000' ? maxPriceParam : '', label: `Max: KES ${maxPriceParam}` },
    { key: 'q', value: qParam, label: `Search: ${qParam}` },
  ].filter(f => f.value);

  const FilterSidebar = () => (
    <div className="space-y-8 py-4">
      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">Browse by Category</h3>
        <div className="space-y-1">
          <Link 
            href="/products" 
            className={cn(
              "flex items-center text-sm px-3 py-2 rounded-lg -mx-3 transition-colors hover:text-blue-600 hover:bg-blue-50",
              !categoryParam ? "bg-blue-50 text-blue-600 font-semibold" : "text-zinc-700"
            )}
          >
            All Products
          </Link>
          {['Laptops', 'Desktops', 'Accessories', 'Components'].map((cat) => (
            <Link 
              key={cat}
              href={`/products?category=${cat.toLowerCase()}`}
              className={cn(
                "flex items-center text-sm px-3 py-2 rounded-lg -mx-3 transition-colors hover:text-blue-600 hover:bg-blue-50",
                categoryParam === cat.toLowerCase() ? "bg-blue-50 text-blue-600 font-semibold" : "text-zinc-700"
              )}
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">Services</h3>
        <div className="space-y-1">
          <Link href="/services/repairs" className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg -mx-3 transition-colors">
            <Wrench className="h-4 w-4" />
            Laptop Repair
          </Link>
          <Link href="/services/upgrades" className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg -mx-3 transition-colors">
            <Zap className="h-4 w-4" />
            Upgrades
          </Link>
          <Link href="/services/trade-in" className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg -mx-3 transition-colors">
            <ArrowLeftRight className="h-4 w-4" />
            Trade-In
          </Link>
          <Link href="/services/business" className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg -mx-3 transition-colors">
            <Building2 className="h-4 w-4" />
            Business Orders
          </Link>
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">Shop by Brand</h3>
        <div className="space-y-3">
          {['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Samsung'].map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox 
                id={`brand-${brand}`} 
                checked={brandParam === brand}
                onCheckedChange={(checked) => {
                  updateFilters({ brand: checked ? brand : '' });
                }}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm font-medium leading-none cursor-pointer hover:text-blue-600 transition-colors">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">Price Range (KES)</h3>
        <div className="space-y-6 px-2">
          <Slider
            defaultValue={[parseInt(minPriceParam), parseInt(maxPriceParam)]}
            max={500000}
            step={1000}
            onValueCommit={(vals) => {
              updateFilters({ minPrice: vals[0].toString(), maxPrice: vals[1].toString() });
            }}
            className="py-4"
          />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-zinc-900">
              {formatKES(parseInt(minPriceParam))} — {formatKES(parseInt(maxPriceParam))}
            </span>
          </div>
        </div>
      </div>

      <Separator className="bg-zinc-100" />

      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">Condition</h3>
        <div className="space-y-3">
          {['New', 'Refurbished', 'Open Box'].map((cond) => (
            <div key={cond} className="flex items-center space-x-2">
              <Checkbox id={`cond-${cond}`} />
              <Label htmlFor={`cond-${cond}`} className="text-sm font-medium leading-none cursor-pointer hover:text-blue-600 transition-colors">
                {cond}
              </Label>
            </div>
          ))}
        </div>
      </div>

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
      {/* ── Intro section (collapses on scroll) ─────────── */}
      <div className="bg-zinc-950">
        <div className="container mx-auto px-4 pt-4 pb-3 md:pt-5 md:pb-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-2.5">
            <Link href="/" className="hover:text-zinc-300 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-zinc-300 font-medium capitalize">{currentCategoryName}</span>
          </nav>

          {/* Title + eyebrow + count — compact single row */}
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-1 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" />
                AI-Powered Discovery
              </p>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white capitalize leading-tight truncate">
                {qParam ? `Results for "${qParam}"` : currentCategoryName}
              </h1>
            </div>
            {productsData?.products && (
              <div className="flex-shrink-0 bg-zinc-800/80 border border-zinc-700 rounded-lg px-3 py-1.5 text-center">
                <p className="text-lg md:text-xl font-extrabold text-white leading-none">{productsData.products.length}</p>
                <p className="text-[9px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">Products</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Sticky controls bar (search + chips) ──────── */}
        <div className="sticky top-[66px] z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 shadow-lg shadow-black/40">
          <div className="container mx-auto px-4 py-2.5 md:py-3 flex flex-col gap-2.5">
            {/* AI Search */}
            <div className="max-w-2xl w-full">
              <AISearchBar
                placeholder={categoryParam
                  ? `Search ${currentCategoryName}, compare specs, find deals…`
                  : "Describe what you need or search products…"}
              />
            </div>

            {/* Quick category chips */}
            <div className="flex flex-nowrap md:flex-wrap gap-1.5 overflow-x-auto scrollbar-none -mx-1 px-1">
              {[
                { label: "All Products", href: "/products", active: !categoryParam },
                { label: "Laptops", href: "/products?category=laptops", active: categoryParam === "laptops" },
                { label: "Desktops", href: "/products?category=desktops", active: categoryParam === "desktops" },
                { label: "Accessories", href: "/products?category=accessories", active: categoryParam === "accessories" },
                { label: "Components", href: "/products?category=components", active: categoryParam === "components" },
                { label: "🔥 Deals", href: "/deals", active: false },
              ].map((chip) => (
                <Link key={chip.label} href={chip.href}>
                  <span className={cn(
                    "inline-flex items-center whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer",
                    chip.active
                      ? "bg-blue-600 text-white"
                      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white border border-zinc-700"
                  )}>
                    {chip.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 shrink-0 sticky top-[100px] h-[calc(100vh-120px)] overflow-y-auto bg-white border-r border-zinc-200 pr-6">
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
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs font-medium text-blue-700 hover:bg-blue-100 transition-colors group"
                    >
                      {filter.label}
                      <X className="h-3 w-3 text-blue-400 group-hover:text-blue-600" />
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
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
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
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:text-white">
                    1
                  </Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-blue-600 hover:text-blue-600">
                    2
                  </Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-blue-600 hover:text-blue-600">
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
