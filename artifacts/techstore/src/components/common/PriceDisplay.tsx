import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

import { formatKES, usdToKes } from '@/lib/currency';

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number | null;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  compareAtPrice,
  className,
  size = 'md',
}) => {
  const priceInKES = usdToKes(price);
  const compareAtPriceInKES = compareAtPrice ? usdToKes(compareAtPrice) : null;

  const discount = compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl font-bold',
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn("font-bold text-zinc-900", sizeClasses[size])}>
        {formatKES(priceInKES)}
      </span>
      {compareAtPriceInKES && compareAtPriceInKES > priceInKES && (
        <>
          <span className="text-zinc-400 line-through text-sm">
            {formatKES(compareAtPriceInKES)}
          </span>
          <span className="bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-tight">
            -{discount}%
          </span>
        </>
      )}
    </div>
  );
};
