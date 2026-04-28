import React from 'react';
import { Link } from 'wouter';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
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
    <Card className={cn("group overflow-hidden bg-card border-card-border hover:border-accent/50 transition-all flex flex-col h-full", className)}>
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted cursor-pointer">
          <img
            src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-blue-600 hover:bg-blue-600 border-none text-[10px] font-bold">
                NEW
              </Badge>
            )}
            {hasSale && (
              <Badge className="bg-emerald-600 hover:bg-emerald-600 border-none text-[10px] font-bold">
                SALE
              </Badge>
            )}
            {product.isFeatured && (
              <Badge className="bg-amber-500 hover:bg-amber-500 border-none text-[10px] font-bold text-black">
                FEATURED
              </Badge>
            )}
          </div>
          {!isOutOfStock && product.stockQty <= 5 && (
            <Badge variant="outline" className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm text-amber-500 border-amber-500/20 text-[10px] font-bold">
              LOW STOCK
            </Badge>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
              <Badge variant="destructive" className="font-bold">
                OUT OF STOCK
              </Badge>
            </div>
          )}
        </div>
      </Link>

      <CardContent className="p-4 flex-grow flex flex-col gap-1">
        <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
          {product.brand}
        </div>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-accent transition-colors cursor-pointer">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-auto">
          <StarRating rating={product.averageRating || 0} size={14} />
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>
        <PriceDisplay
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          className="mt-2"
        />
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <AddToCartButton
          productId={product.id}
          className="w-full"
          disabled={isOutOfStock}
        />
      </CardFooter>
    </Card>
  );
};
