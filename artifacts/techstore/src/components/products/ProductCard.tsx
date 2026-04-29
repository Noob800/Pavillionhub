import React from 'react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { AddToCartButton } from '@/components/common/AddToCartButton';
import { ShieldCheck } from 'lucide-react';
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

const PRIORITY_MAP: Record<string, string> = {
  processor: 'CPU', cpu: 'CPU',
  ram: 'RAM', memory: 'RAM',
  storage: 'SSD', ssd: 'SSD',
  gpu: 'GPU', graphics: 'GPU',
  display: 'Display', screen: 'Display',
};

const getKeySpecs = (specsJson: string | null): Spec[] => {
  if (!specsJson) return [];
  try {
    const specs = JSON.parse(specsJson);
    const results: Spec[] = [];
    for (const [k, v] of Object.entries(specs)) {
      const lk = k.toLowerCase();
      const label = Object.entries(PRIORITY_MAP).find(([p]) => lk.includes(p))?.[1];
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
      "group bg-white rounded-2xl border border-zinc-150 overflow-hidden flex flex-col h-full",
      "shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)]",
      "hover:border-zinc-300 transition-all duration-300",
      className
    )}>

      {/* ── Image ─────────────────────────────── */}
      <Link href={`/products/${product.id}`} className="block">
        <div className={cn(
          "relative aspect-square bg-zinc-50 overflow-hidden p-5 flex items-center justify-center",
          isOutOfStock && "opacity-60"
        )}>
          <img
            src={product.imageUrl || 'https://placehold.co/400x400/f4f4f5/a1a1aa?text=No+Image'}
            alt={product.name}
            className="object-contain w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {/* Sale badge — top-left */}
          {hasSale && (
            <div className="absolute top-2.5 left-2.5">
              <span className="bg-red-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md">
                SALE
              </span>
            </div>
          )}

          {/* New badge — top-right */}
          {product.isNew && !hasSale && (
            <div className="absolute top-2.5 right-2.5">
              <span className="bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md">
                NEW
              </span>
            </div>
          )}
          {product.isNew && hasSale && (
            <div className="absolute top-2.5 right-2.5">
              <span className="bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md">
                NEW
              </span>
            </div>
          )}

          {/* Sold out overlay */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center">
              <span className="text-zinc-500 font-bold text-xs tracking-widest uppercase bg-white/80 px-3 py-1.5 rounded-full border border-zinc-200">
                Sold Out
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* ── Content ──────────────────────────── */}
      <div className="flex flex-col flex-grow px-4 pt-3 pb-4 gap-2">

        {/* Brand */}
        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-400">
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/products/${product.id}`}>
          <h3 className="text-[14px] font-bold text-zinc-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer min-h-[40px]">
            {product.name}
          </h3>
        </Link>

        {/* Spec rows — Saruk style, refined */}
        {keySpecs.length > 0 && (
          <div className="rounded-lg bg-zinc-50 px-3 py-2 flex flex-col gap-1">
            {keySpecs.map((spec, i) => (
              <div key={i} className="flex items-baseline gap-1.5 text-[11px] leading-snug">
                <span className="text-zinc-400 font-bold uppercase tracking-wider w-8 flex-shrink-0">{spec.label}</span>
                <span className="text-zinc-700 font-medium line-clamp-1">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Bottom section */}
        <div className="mt-auto pt-1 flex flex-col gap-2.5">

          {/* Price */}
          <PriceDisplay
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="lg"
            className="flex-wrap items-baseline gap-x-2 gap-y-0"
          />

          {/* Warranty trust signal */}
          {!isOutOfStock && (
            <div className="flex items-center gap-1 text-emerald-700 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
              1-Year Warranty Included
            </div>
          )}

          {/* Add to Cart */}
          <AddToCartButton
            productId={product.id}
            className={cn(
              "w-full font-semibold text-[13px] h-10 rounded-xl transition-all duration-200",
              isOutOfStock
                ? "bg-zinc-100 text-zinc-400 hover:bg-zinc-100 cursor-not-allowed border border-zinc-200"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md"
            )}
            label={isOutOfStock ? "Out of Stock" : "Add to Cart"}
            disabled={isOutOfStock}
            showIcon={false}
          />
        </div>
      </div>
    </div>
  );
};
