import React, { useState } from 'react';
import { ShoppingCart, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { getSessionId, useCartStore } from '@/lib/cart-store';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AddToCartButtonProps {
  productId: number;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showIcon?: boolean;
  label?: string;
  disabled?: boolean;
}

export const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  productId,
  variant = 'default',
  size = 'default',
  className,
  showIcon = true,
  label = 'Add to Cart',
  disabled,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const setCount = useCartStore((state) => state.setCount);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsLoading(true);
    try {
      const sessionId = getSessionId();
      await apiFetch('/cart/items', {
        method: 'POST',
        body: JSON.stringify({
          sessionId,
          productId,
          quantity: 1,
        }),
      });

      // Update cart count from server
      const cart: any = await apiFetch(`/cart?sessionId=${sessionId}`);
      const totalCount = cart.items.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCount(totalCount);

      setIsSuccess(true);
      toast({
        title: "Added to cart",
        description: "The product has been added to your cart.",
      });
      
      setTimeout(() => setIsSuccess(false), 2000);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add product to cart.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("relative transition-all", isSuccess && "bg-emerald-600 hover:bg-emerald-600", className)}
      onClick={handleAddToCart}
      disabled={isLoading || disabled}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isSuccess ? (
        <Check className="h-4 w-4" />
      ) : (
        <>
          {showIcon && <ShoppingCart className={cn("h-4 w-4", label && "mr-2")} />}
          {label}
        </>
      )}
    </Button>
  );
};
