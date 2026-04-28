import React from 'react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/common/StarRating';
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

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const isOutOfStock = product.stockQty <= 0;
  const hasSale = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className={cn(
      "group relative flex flex-col h-full bg-white border border-zinc-200 rounded-xl overflow-hidden transition-all hover:shadow-lg hover:border-zinc-300",
      className
    )}>
      {/* Image Area */}
      <Link href={`/products/${product.id}`}>
        <div className={cn(
          "relative aspect-[4/3] bg-zinc-100 overflow-hidden p-4 flex items-center justify-center cursor-pointer",
          isOutOfStock && "grayscale"
        )}>
          <img
            src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
            alt={product.name}
            className="object-contain w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {hasSale && (
              <Badge className="bg-red-500 hover:bg-red-500 text-white text-[10px] font-bold border-none px-1.5 py-0.5 h-auto">
                SALE
              </Badge>
            )}
          </div>
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white text-[10px] font-bold border-none px-1.5 py-0.5 h-auto">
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

          {/* Quick Add to Cart Button Overlay */}
          {!isOutOfStock && (
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
              <AddToCartButton
                productId={product.id}
                className="w-full rounded-none bg-white/90 backdrop-blur-md text-emerald-600 hover:bg-white hover:text-emerald-700 border-t border-zinc-200 font-bold py-3 text-xs"
                variant="ghost"
                label="Add to Cart"
              />
            </div>
          )}
        </div>
      </Link>

      {/* Content Area */}
      <div className="p-4 pb-5 flex flex-col flex-grow">
        <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium mb-1">
          {product.brand}
        </div>
        
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-zinc-900 line-clamp-2 mb-2 group-hover:text-emerald-600 transition-colors cursor-pointer min-h-[40px]">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mb-3">
          <StarRating rating={product.averageRating || 0} size={12} />
          <span className="text-[10px] text-zinc-400 font-medium">({product.reviewCount})</span>
        </div>

        <div className="mt-auto">
          <PriceDisplay
            price={product.price}
            compareAtPrice={product.compareAtPrice}
          />
        </div>
      </div>
    </div>
  );
};
