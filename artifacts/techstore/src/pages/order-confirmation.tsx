import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRoute, Link } from 'wouter';
import { CheckCircle2, Package, Truck, Calendar, ShoppingBag, ArrowRight } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { Skeleton } from '@/components/ui/skeleton';

interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  productImageUrl: string | null;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  status: string;
  paymentStatus: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: string;
}

export default function OrderConfirmationPage() {
  const [, params] = useRoute('/order-confirmation/:orderId');
  const orderId = params?.orderId;

  const { data: order, isLoading, error } = useQuery<Order>({
    queryKey: ['order', orderId],
    queryFn: () => apiFetch(`/orders/${orderId}`),
    enabled: !!orderId,
  });

  if (isLoading) {
    return (
      <div className="container py-24 flex flex-col items-center">
        <Skeleton className="h-12 w-12 rounded-full mb-4" />
        <Skeleton className="h-8 w-64 mb-8" />
        <div className="w-full max-w-2xl space-y-4">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-2xl font-bold text-destructive mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-8">We couldn't find the details for order #{orderId}.</p>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-full mb-4">
          <CheckCircle2 className="text-emerald-500" size={32} />
        </div>
        <h1 className="text-4xl font-bold mb-2">Thank you for your order!</h1>
        <p className="text-muted-foreground text-lg">
          Your order #{order.id} has been placed successfully and is being processed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card className="border-card-border bg-card">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 bg-accent/10 rounded-md">
              <Calendar className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Order Date</p>
              <p className="font-semibold">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-card-border bg-card">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 bg-accent/10 rounded-md">
              <Package className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <p className="font-semibold uppercase text-xs px-2 py-0.5 bg-accent/20 text-accent rounded-full inline-block mt-1">
                {order.status}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 bg-accent/10 rounded-md">
              <Truck className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Delivery</p>
              <p className="font-semibold">3-5 Business Days</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-card-border bg-card">
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-12 h-12 bg-muted rounded overflow-hidden shrink-0">
                  <img src={item.productImageUrl || ''} alt={item.productName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-medium line-clamp-1">{item.productName}</h4>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <PriceDisplay price={item.price * item.quantity} size="sm" />
              </div>
            ))}
            <Separator />
            <div className="flex justify-between items-baseline pt-2">
              <span className="font-bold">Total Paid</span>
              <PriceDisplay price={order.total} size="lg" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader>
            <CardTitle>Shipping Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Customer</p>
              <p className="font-medium">{order.customerName}</p>
              <p className="text-sm">{order.customerEmail}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Shipping Address</p>
              <p className="text-sm leading-relaxed">{order.shippingAddress}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Payment Status</p>
              <p className="text-sm font-medium uppercase text-emerald-500">{order.paymentStatus}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/products">
          <Button variant="outline" className="gap-2">
            Continue Shopping
          </Button>
        </Link>
        <Link href="/">
          <Button className="gap-2">
            Back to Home <ArrowRight size={18} />
          </Button>
        </Link>
      </div>
    </div>
  );
}
