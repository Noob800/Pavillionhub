import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearch } from 'wouter/use-browser-location';
import { apiFetch } from '@/lib/api';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Product } from '@/components/products/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Search, FilterX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

interface SearchResponse {
  products: Product[];
  total: number;
  suggestions: string[];
}

export default function SearchPage() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const query = params.get('q') || '';

  const { data, isLoading } = useQuery<SearchResponse>({
    queryKey: ['search', query],
    queryFn: () => apiFetch(`/search?q=${encodeURIComponent(query)}`),
    enabled: query.length > 0,
  });

  if (!query) {
    return (
      <div className="container py-24 text-center">
        <Search size={48} className="mx-auto mb-6 text-muted-foreground/20" />
        <h1 className="text-2xl font-bold mb-4">Search Products</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Enter a search term to find products, brands, or categories.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-8">
        <h1 className="text-3xl font-bold">
          Search Results for "{query}"
        </h1>
        {data && (
          <span className="text-muted-foreground">
            {data.total} products found
          </span>
        )}
      </div>

      {data?.suggestions && data.suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-sm font-medium mr-2 self-center">Related:</span>
          {data.suggestions.map((suggestion) => (
            <Link key={suggestion} href={`/search?q=${encodeURIComponent(suggestion)}`}>
              <Badge variant="secondary" className="cursor-pointer hover:bg-accent hover:text-white transition-colors">
                {suggestion}
              </Badge>
            </Link>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : data?.products && data.products.length > 0 ? (
        <ProductGrid products={data.products} />
      ) : (
        <div className="py-24 text-center border rounded-lg bg-muted/30">
          <FilterX size={48} className="mx-auto mb-4 text-muted-foreground/20" />
          <h2 className="text-xl font-semibold mb-2">No results found</h2>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search or browse our categories.
          </p>
          <Link href="/products">
            <Button>View All Products</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
