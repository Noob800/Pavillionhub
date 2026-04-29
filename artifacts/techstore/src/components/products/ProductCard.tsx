import React from 'react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { cn } from '@/lib/utils';

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice: number | null;
  brand: string;
  sku: string;
  categoryId: number;
  categoryName: string | null;
  imageUrl: string | null;
  imageUrls: string[];
  specs: string | null;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  stockQty: number;
  averageRating: number | null;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

interface ProductCardProps {
  product: Product;
  className?: string;
}

interface Spec {
  label: string;
  value: string;
}

const getKeySpecs = (specsJson: string | null): Spec[] => {
  if (!specsJson) return [];
  try {
    const specs = JSON.parse(specsJson);
    const priorityMap: Record<string, string> = {
      'processor': 'CPU', 'cpu': 'CPU', 'ram': 'RAM', 'memory': 'RAM',
      'storage': 'SSD', 'ssd': 'SSD', 'display': 'Display', 'screen': 'Display',
      'gpu': 'GPU', 'graphics': 'GPU',
    };
    const results: Spec[] = [];
    for (const [k, v] of Object.entries(specs)) {
      const lk = k.toLowerCase();
      const label = Object.entries(priorityMap).find(([p]) => lk.includes(p))?.[1];
      if (label && !results.find(r => r.label === label)) {
        results.push({ label, value: String(v) });
      }
      if (results.length >= 3) break;
    }
    return results;
  } catch { return []; }
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const isOutOfStock = product.stockQty <= 0;
  const hasSale = product.compareAtPrice && product.compareAtPrice > product.price;
  const keySpecs = getKeySpecs(product.specs);

  return (
    <div className={cn(
      "bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-zinc-300 transition-all group flex flex-col h-full",
      className
    )}>
      {/* Image Area */}
      <Link href={`/products/${product.id}`}>
        <div className={cn(
          "relative aspect-square bg-zinc-50 overflow-hidden p-6 flex items-center justify-center cursor-pointer",
          isOutOfStock && "grayscale"
        )}>
          <img
            src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
            alt={product.name}
            className="object-contain w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {hasSale && (
              <Badge className="bg-red-500 hover:bg-red-500 text-white text-[10px] font-bold border-none px-1.5 py-0.5 h-auto rounded">
                SALE
              </Badge>
            )}
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white text-[10px] font-bold border-none px-1.5 py-0.5 h-auto rounded">
                NEW
              </Badge>
            )}
          </div>

          {/* Out of Stock Overlay */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
              <span className="text-zinc-900 font-bold text-sm tracking-wider uppercase">Sold Out</span>
            </div>
          )}
        </div>
      </Link>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-grow gap-2">
        <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-medium">
          {product.brand}
        </div>
        
        <Link href={`/products/${product.id}`}>
          <h3 className="text-base font-semibold text-zinc-900 line-clamp-2 hover:text-emerald-700 transition-colors cursor-pointer min-h-[52px]">
            {product.name}
          </h3>
        </Link>

        {/* Specs Section */}
        {keySpecs.length > 0 && (
          <div className="flex flex-col gap-0.5">
            {keySpecs.map((spec, i) => (
              <div key={i} className="flex gap-1 text-xs">
                <span className="text-zinc-500 font-medium w-10 flex-shrink-0">{spec.label}:</span>
                <span className="text-zinc-700 line-clamp-1">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Section */}
        <div className="mt-auto pt-2">
          <PriceDisplay
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="lg"
            className="flex-wrap items-baseline gap-x-2 gap-y-0"
          />
          
          <div className="flex flex-col gap-3 mt-3">
            {!isOutOfStock && (
              <div className="flex items-center text-emerald-700 text-[11px] font-medium">
                <span className="mr-1">✓</span> 1yr Warranty
              </div>
            )}
            
            <AddToCartButton
              productId={product.id}
              className={cn(
                "w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm h-10 rounded-lg transition-colors",
                isOutOfStock && "bg-zinc-200 text-zinc-500 hover:bg-zinc-200 cursor-not-allowed"
              )}
              label={isOutOfStock ? "Out of Stock" : "Add to Cart"}
              disabled={isOutOfStock}
              showIcon={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
