import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'wouter';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { getSessionId, useCartStore } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { PriceDisplay } from '@/components/common/PriceDisplay';

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productPrice: number;
  productImageUrl: string | null;
  quantity: number;
}

interface Cart {
  id: number;
  sessionId: string;
  items: CartItem[];
  subtotal: number;
  total: number;
}

export default function CartPage() {
  const sessionId = getSessionId();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState<{ amount: number; code: string } | null>(null);
  const { setCount } = useCartStore();

  const { data: cart, isLoading } = useQuery<Cart>({
    queryKey: ['cart', sessionId],
    queryFn: () => apiFetch(`/cart/${sessionId}`),
  });

  React.useEffect(() => {
    if (cart) {
      const totalCount = cart.items.reduce((acc: number, item: CartItem) => acc + item.quantity, 0);
      setCount(totalCount);
    }
  }, [cart, setCount]);

  const updateQuantityMutation = useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: number; quantity: number }) =>
      apiFetch(`/cart/${sessionId}/items/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify({ quantity }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', sessionId] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: (itemId: number) =>
      apiFetch(`/cart/${sessionId}/items/${itemId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', sessionId] });
      toast({ title: 'Item removed from cart' });
    },
  });

  const validatePromoMutation = useMutation({
    mutationFn: (code: string) =>
      apiFetch<{ valid: boolean; discountAmount?: number; message?: string }>(`/promotions/validate`, {
        method: 'POST',
        body: JSON.stringify({ code, cartTotal: cart?.subtotal || 0 }),
      }),
    onSuccess: (data) => {
      if (data.valid && data.discountAmount !== undefined) {
        setDiscount({ amount: data.discountAmount, code: promoCode });
        toast({ title: 'Promo code applied!' });
      } else {
        toast({ title: 'Invalid promo code', variant: 'destructive', description: data.message });
      }
    },
  });

  const handleUpdateQuantity = (itemId: number, currentQty: number, delta: number) => {
    const newQty = currentQty + delta;
    if (newQty < 1) return;
    updateQuantityMutation.mutate({ itemId, quantity: newQty });
  };

  const handleRemoveItem = (itemId: number) => {
    removeItemMutation.mutate(itemId);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode) return;
    validatePromoMutation.mutate(promoCode);
  };

  if (isLoading) {
    return (
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
          <div className="space-y-4">
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container py-24 flex flex-col items-center justify-center text-center">
        <div className="bg-muted p-6 rounded-full mb-6">
          <ShoppingBag size={48} className="text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet. Explore our products and find something you love!
        </p>
        <Link href="/products">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  const finalTotal = (cart?.subtotal || 0) - (discount?.amount || 0);

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            {cart.items.map((item) => (
              <Card key={item.id} className="overflow-hidden border-card-border bg-card">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex gap-4 sm:gap-6">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-muted rounded-md overflow-hidden flex-shrink-0">
                      <img 
                        src={item.productImageUrl || 'https://via.placeholder.com/150'} 
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link href={`/products/${item.productId}`}>
                            <h3 className="font-semibold text-lg hover:text-accent transition-colors cursor-pointer">
                              {item.productName}
                            </h3>
                          </Link>
                          <PriceDisplay price={item.productPrice} size="sm" className="mt-1" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => handleRemoveItem(item.id)}
                          disabled={removeItemMutation.isPending}
                        >
                          <Trash2 size={18} />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-end mt-4">
                        <div className="flex items-center border rounded-md">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                            disabled={item.quantity <= 1 || updateQuantityMutation.isPending}
                          >
                            <Minus size={14} />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                            disabled={updateQuantityMutation.isPending}
                          >
                            <Plus size={14} />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total</p>
                          <PriceDisplay price={item.productPrice * item.quantity} />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-between items-center">
            <Link href="/products">
              <Button variant="outline" className="gap-2">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="space-y-6">
          <Card className="border-card-border bg-card">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span><PriceDisplay price={cart.subtotal} /></span>
                </div>
                
                {discount && (
                  <div className="flex justify-between text-emerald-500">
                    <span className="flex items-center gap-1">
                      <Tag size={14} />
                      Discount ({discount.code})
                    </span>
                    <span>-<PriceDisplay price={discount.amount} /></span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-emerald-500 font-medium uppercase text-xs">Calculated at checkout</span>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between items-baseline">
                  <span className="text-lg font-bold">Total</span>
                  <PriceDisplay price={finalTotal} size="lg" />
                </div>
              </div>
              
              <div className="mt-8 space-y-4">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <Input 
                    placeholder="Promo code" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    variant="secondary"
                    disabled={validatePromoMutation.isPending || !promoCode}
                  >
                    Apply
                  </Button>
                </form>
                
                <Link href="/checkout">
                  <Button className="w-full h-12 text-lg gap-2 mt-4">
                    Checkout <ArrowRight size={18} />
                  </Button>
                </Link>
                
                <p className="text-center text-xs text-muted-foreground">
                  Taxes calculated at checkout
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
