import React from 'react';
import { ProductCard, Product } from './ProductCard';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: Product[];
  className?: string;
  columns?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  className,
  columns = { default: 1, sm: 2, md: 3, lg: 4 },
}) => {
  if (!products.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-muted-foreground mb-2 italic">No products found</div>
      </div>
    );
  }

  const gridCols = cn(
    "grid gap-6",
    `grid-cols-${columns.default || 1}`,
    columns.sm && `sm:grid-cols-${columns.sm}`,
    columns.md && `md:grid-cols-${columns.md}`,
    columns.lg && `lg:grid-cols-${columns.lg}`,
    columns.xl && `xl:grid-cols-${columns.xl}`,
    className
  );

  // Note: Since Tailwind needs static class names for purging, 
  // we'll use a more standard responsive grid if these classes aren't in index.css
  return (
    <div className={cn(
      "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6",
      className
    )}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
