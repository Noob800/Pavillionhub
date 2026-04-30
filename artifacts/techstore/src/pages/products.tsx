import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { useSearch } from 'wouter/use-browser-location';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { AISearchBar } from '@/components/ai/AISearchBar';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Filter, X, ChevronRight, ChevronDown,
  Wrench, Zap, ArrowLeftRight, Building2,
  Laptop, Monitor, Headphones, Cpu, LayoutGrid,
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { formatKES } from '@/lib/currency';
import { cn } from '@/lib/utils';

interface Category {
  id: number;
  name: string;
  slug: string;
}

const CATEGORY_ITEMS = [
  { slug: '',            name: 'All Products', icon: LayoutGrid },
  { slug: 'laptops',     name: 'Laptops',      icon: Laptop },
  { slug: 'desktops',    name: 'Desktops',     icon: Monitor },
  { slug: 'accessories', name: 'Accessories',  icon: Headphones },
  { slug: 'components',  name: 'Components',   icon: Cpu },
];

const BRANDS = ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Samsung'] as const;

/* ── Collapsible section wrapper — must be at module level ── */
function FilterSection({
  title,
  defaultOpen = true,
  badge,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  badge?: string | number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="border-b border-zinc-100 pb-4">
      <CollapsibleTrigger className="flex w-full items-center justify-between py-3 text-left group">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-900">{title}</span>
          {badge != null && badge !== '' && (
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown className={cn(
          "h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:text-zinc-700",
          open && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden">
        <div className="pt-2">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

/* ── Filter sidebar props ── */
interface FilterSidebarProps {
  categoryParam: string;
  brandParam: string;
  minPriceParam: string;
  maxPriceParam: string;
  inStockParam: boolean;
  activeFilters: { key: string; label: string }[];
  updateFilters: (updates: Record<string, string>) => void;
  clearFilters: () => void;
}

/* ── Filter sidebar — module-level component so hooks are stable ── */
function FilterSidebar({
  categoryParam,
  brandParam,
  minPriceParam,
  maxPriceParam,
  inStockParam,
  activeFilters,
  updateFilters,
  clearFilters,
}: FilterSidebarProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between pb-3 mb-1">
        <h2 className="text-sm font-extrabold tracking-tight text-zinc-900 flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-blue-600" />
          Filters
        </h2>
        {activeFilters.length > 0 && (
          <button
            onClick={clearFilters}
            className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Category" defaultOpen>
        <div className="space-y-0.5">
          {CATEGORY_ITEMS.map((cat) => {
            const Icon = cat.icon;
            const active = categoryParam === cat.slug;
            return (
              <button
                key={cat.slug || 'all'}
                onClick={() => updateFilters({ category: cat.slug })}
                className={cn(
                  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors text-left",
                  active ? "bg-blue-50 text-blue-700 font-semibold" : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5 flex-shrink-0", active ? "text-blue-600" : "text-zinc-400")} />
                {cat.name}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Brand" defaultOpen badge={brandParam ? 1 : undefined}>
        <div className="space-y-1">
          {BRANDS.map((brand) => {
            const active = brandParam === brand;
            return (
              <label key={brand} className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-pointer hover:bg-zinc-50 transition-colors">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={active}
                  onCheckedChange={(checked) => updateFilters({ brand: checked ? brand : '' })}
                  className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
                <Label
                  htmlFor={`brand-${brand}`}
                  className={cn("text-[13px] font-medium cursor-pointer flex-1", active ? "text-zinc-900 font-semibold" : "text-zinc-700")}
                >
                  {brand}
                </Label>
              </label>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Price (KES)" defaultOpen>
        <div className="px-2 pt-3 pb-1">
          <Slider
            value={[parseInt(minPriceParam), parseInt(maxPriceParam)]}
            max={500000}
            step={1000}
            minStepsBetweenThumbs={1}
            onValueCommit={(vals) => {
              updateFilters({
                minPrice: vals[0] > 0 ? vals[0].toString() : '',
                maxPrice: vals[1] < 500000 ? vals[1].toString() : '',
              });
            }}
            className="py-3"
          />
          <div className="flex items-center justify-between mt-2 text-[12px]">
            <div className="bg-zinc-50 border border-zinc-200 rounded-md px-2 py-1 font-semibold text-zinc-900">
              {formatKES(parseInt(minPriceParam))}
            </div>
            <div className="text-zinc-300">—</div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-md px-2 py-1 font-semibold text-zinc-900">
              {formatKES(parseInt(maxPriceParam))}
            </div>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Availability" defaultOpen badge={inStockParam ? 1 : undefined}>
        <label className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-pointer hover:bg-zinc-50 transition-colors">
          <Checkbox
            id="instock"
            checked={inStockParam}
            onCheckedChange={(checked) => updateFilters({ inStock: checked ? '1' : '' })}
            className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
          />
          <Label htmlFor="instock" className={cn("text-[13px] font-medium cursor-pointer flex-1", inStockParam ? "text-zinc-900 font-semibold" : "text-zinc-700")}>
            In stock only
          </Label>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </label>
      </FilterSection>

      <FilterSection title="Services" defaultOpen={false}>
        <div className="space-y-0.5">
          {[
            { href: '/services/repairs',  icon: Wrench,         label: 'Laptop Repair' },
            { href: '/services/upgrades', icon: Zap,            label: 'SSD/RAM Upgrades' },
            { href: '/services/trade-in', icon: ArrowLeftRight, label: 'Trade-In' },
            { href: '/services/business', icon: Building2,      label: 'Business Orders' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
              >
                <Icon className="h-3.5 w-3.5 text-zinc-400" />
                {s.label}
              </Link>
            );
          })}
        </div>
      </FilterSection>
    </div>
  );
}

export default function ProductsPage() {
  const [, setLocation] = useLocation();
  // Subscribe reactively to query string — useLocation only fires on pathname changes,
  // so without this the page wouldn't re-render when filters change /products?...
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);

  const categoryParam = searchParams.get('category') || '';
  const brandParam    = searchParams.get('brand') || '';
  const minPriceParam = searchParams.get('minPrice') || '0';
  const maxPriceParam = searchParams.get('maxPrice') || '500000';
  const sortByParam   = searchParams.get('sortBy') || 'newest';
  const qParam        = searchParams.get('q') || '';
  const inStockParam  = searchParams.get('inStock') === '1';

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: () => apiFetch('/categories'),
  });

  const { data: productsData, isLoading } = useQuery<{ products: Product[], total: number }>({
    queryKey: ['products', categoryParam, brandParam, minPriceParam, maxPriceParam, sortByParam, qParam, inStockParam],
    queryFn: () => {
      const params = new URLSearchParams();
      if (categoryParam) params.append('category', categoryParam);
      if (brandParam)    params.append('brand', brandParam);
      if (minPriceParam) params.append('minPrice', minPriceParam);
      if (maxPriceParam) params.append('maxPrice', maxPriceParam);
      if (sortByParam)   params.append('sortBy', sortByParam);
      if (qParam)        params.append('q', qParam);
      if (inStockParam)  params.append('inStock', 'true');
      return apiFetch(`/products?${params.toString()}`);
    },
  });

  const updateFilters = (updates: Record<string, string>) => {
    const newParams = new URLSearchParams(searchString);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
      else newParams.delete(key);
    });
    const qs = newParams.toString();
    setLocation(qs ? `/products?${qs}` : '/products');
  };

  const removeFilter = (key: string) => updateFilters({ [key]: '' });
  const clearFilters = () => setLocation('/products');

  const activeFilters = [
    categoryParam && { key: 'category', label: categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1) },
    brandParam    && { key: 'brand',    label: brandParam },
    qParam        && { key: 'q',        label: `"${qParam}"` },
    minPriceParam !== '0'      && { key: 'minPrice', label: `Min ${formatKES(parseInt(minPriceParam))}` },
    maxPriceParam !== '500000' && { key: 'maxPrice', label: `Max ${formatKES(parseInt(maxPriceParam))}` },
    inStockParam && { key: 'inStock', label: 'In stock only' },
  ].filter(Boolean) as { key: string; label: string }[];

  const currentCategoryName = categories?.find(c => c.slug === categoryParam)?.name
    || CATEGORY_ITEMS.find(c => c.slug === categoryParam)?.name
    || 'All Products';

  const sidebarProps: FilterSidebarProps = {
    categoryParam, brandParam, minPriceParam, maxPriceParam,
    inStockParam, activeFilters, updateFilters, clearFilters,
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 pt-5 pb-3">
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-2">
          <Link href="/" className="hover:text-zinc-900 transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-900 font-medium capitalize">{currentCategoryName}</span>
        </nav>
        <div className="flex items-end justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 capitalize leading-tight truncate">
            {qParam ? `Results for "${qParam}"` : currentCategoryName}
          </h1>
          {productsData?.products && (
            <p className="flex-shrink-0 text-[12px] text-zinc-500 font-medium pb-1">
              <span className="font-extrabold text-zinc-900">{productsData.products.length}</span> products
            </p>
          )}
        </div>
      </div>

      <div className="sticky top-[66px] z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="container mx-auto px-4 py-3">
          <div className="max-w-2xl w-full">
            <AISearchBar
              placeholder={categoryParam ? `Search ${currentCategoryName}, compare specs, find deals…` : "Describe what you need or search products…"}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="hidden md:block w-[260px] shrink-0 sticky top-[120px] h-[calc(100vh-140px)] overflow-y-auto bg-white pr-2 -mr-2">
            <div className="rounded-xl border border-zinc-100 bg-white p-4">
              <FilterSidebar {...sidebarProps} />
            </div>
          </aside>

          <main className="flex-grow min-w-0">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex flex-wrap gap-2 items-center">
                  {activeFilters.length > 0 && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mr-1">Active:</span>
                  )}
                  {activeFilters.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => removeFilter(filter.key)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-[12px] font-semibold text-blue-700 hover:bg-blue-100 transition-colors group"
                    >
                      {filter.label}
                      <X className="h-3 w-3 text-blue-400 group-hover:text-blue-600" />
                    </button>
                  ))}
                  {activeFilters.length > 1 && (
                    <button onClick={clearFilters} className="text-[11px] font-semibold text-zinc-500 hover:text-red-500 underline underline-offset-2">
                      Clear all
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="md:hidden border-zinc-200">
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                        {activeFilters.length > 0 && (
                          <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                            {activeFilters.length}
                          </span>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[320px] overflow-y-auto">
                      <SheetHeader className="text-left border-b pb-4">
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-4">
                        <FilterSidebar {...sidebarProps} />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 hidden sm:inline">Sort By</span>
                    <Select value={sortByParam} onValueChange={(val) => updateFilters({ sortBy: val })}>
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
            ) : productsData?.products && productsData.products.length > 0 ? (
              <>
                <ProductGrid products={productsData.products} />
                <div className="mt-12 flex items-center justify-center gap-2">
                  <Button variant="outline" size="sm" className="border-zinc-200" disabled>Previous</Button>
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:text-white">1</Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-blue-600 hover:text-blue-600">2</Button>
                  <Button variant="outline" size="sm" className="border-zinc-200 hover:border-blue-600 hover:text-blue-600">Next</Button>
                </div>
              </>
            ) : (
              <div className="border border-dashed border-zinc-200 rounded-2xl py-20 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-50 mb-4">
                  <Filter className="h-5 w-5 text-zinc-400" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">No products match your filters</h3>
                <p className="text-sm text-zinc-500 mb-4">Try removing a filter or broadening your price range.</p>
                <Button onClick={clearFilters} variant="outline" className="border-zinc-200">Clear all filters</Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
