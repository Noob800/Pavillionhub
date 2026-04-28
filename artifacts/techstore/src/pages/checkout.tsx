import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { apiFetch } from '@/lib/api';
import { getSessionId, useCartStore } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { ShoppingBag, ChevronLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productPrice: number;
  productImageUrl: string | null;
  quantity: number;
}

interface Cart {
  items: CartItem[];
  subtotal: number;
  total: number;
}

export default function CheckoutPage() {
  const sessionId = getSessionId();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { resetSession } = useCartStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Nigeria',
  });

  const { data: cart, isLoading } = useQuery<Cart>({
    queryKey: ['cart', sessionId],
    queryFn: () => apiFetch(`/cart?sessionId=${sessionId}`),
  });

  const createOrderMutation = useMutation({
    mutationFn: (orderData: any) =>
      apiFetch<{ id: number }>(`/orders`, {
        method: 'POST',
        body: JSON.stringify(orderData),
      }),
    onSuccess: (data) => {
      toast({ title: 'Order placed successfully!' });
      resetSession();
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      setLocation(`/order-confirmation/${data.id}`);
    },
    onError: (error: Error) => {
      toast({ 
        title: 'Error placing order', 
        description: error.message,
        variant: 'destructive' 
      });
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart || cart.items.length === 0) return;

    const orderData = {
      sessionId,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      shippingAddress: `${formData.address}, ${formData.city}, ${formData.postalCode}, ${formData.country}`,
      items: cart.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.productPrice
      })),
      total: cart.subtotal, // Simplifying total for checkout
    };

    createOrderMutation.mutate(orderData);
  };

  if (isLoading) {
    return <div className="container py-12 text-center">Loading checkout...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/cart">
          <Button variant="ghost" size="sm" className="gap-2">
            <ChevronLeft size={16} /> Back to Cart
          </Button>
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Truck size={20} className="text-accent" /> Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" required value={formData.name} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" required value={formData.address} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" required value={formData.city} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input id="postalCode" name="postalCode" required value={formData.postalCode} onChange={handleInputChange} />
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <CreditCard size={20} className="text-accent" /> Payment Method
              </h2>
              <div className="p-4 border rounded-md bg-muted/30">
                <p className="text-sm">Payment will be handled upon delivery or via secured gateway (not implemented in this mockup).</p>
              </div>
            </section>

            <Button type="submit" className="w-full h-12 text-lg" disabled={createOrderMutation.isPending}>
              {createOrderMutation.isPending ? 'Placing Order...' : 'Place Order'}
            </Button>
          </form>
        </div>

        <div>
          <Card className="border-card-border bg-card sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag size={20} /> Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="max-h-[400px] overflow-auto pr-2 space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                      <img src={item.productImageUrl || ''} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-sm font-medium line-clamp-1">{item.productName}</h4>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <PriceDisplay price={item.productPrice * item.quantity} size="sm" />
                  </div>
                ))}
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <PriceDisplay price={cart.subtotal} size="sm" />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-emerald-500 text-sm font-medium">FREE</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between items-baseline font-bold">
                  <span>Total</span>
                  <PriceDisplay price={cart.subtotal} size="lg" />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-md mt-6 flex gap-3">
                <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Your data is protected. By placing an order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
