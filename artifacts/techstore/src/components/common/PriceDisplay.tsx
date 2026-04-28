import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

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
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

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
      <span className={cn("font-semibold", sizeClasses[size])}>
        {formatPrice(price)}
      </span>
      {compareAtPrice && compareAtPrice > price && (
        <>
          <span className="text-muted-foreground line-through text-sm">
            {formatPrice(compareAtPrice)}
          </span>
          <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none px-1.5 py-0 text-[10px] font-bold">
            {discount}% OFF
          </Badge>
        </>
      )}
    </div>
  );
};
