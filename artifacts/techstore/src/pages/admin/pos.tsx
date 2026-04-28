import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Banknote, 
  CheckCircle2,
  Package
} from "lucide-react";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export default function PosPage() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("card");
  const [customerName, setCustomerName] = useState("");
  const queryClient = useQueryClient();

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["pos", "products", search],
    queryFn: () => apiFetch<any>(`/pos/products?q=${search}`),
  });

  const completeSaleMutation = useMutation({
    mutationFn: (data: any) => apiFetch("/pos/sale", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => {
      toast.success("Sale completed successfully");
      setCart([]);
      setCustomerName("");
      queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
    },
  });

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }
    completeSaleMutation.mutate({
      items: cart.map(({ productId, quantity }) => ({ productId, quantity })),
      paymentMethod,
      customerName: customerName || undefined,
    });
  };

  return (
    <AdminLayout>
      <div className="flex h-[calc(100vh-120px)] gap-6">
        {/* Product Selection */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products by name or SKU..."
              className="pl-10 h-12 text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <ScrollArea className="flex-1 pr-4">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {isLoading ? (
                Array.from({ length: 12 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="aspect-square bg-muted" />
                    <CardContent className="p-3">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-4 bg-muted rounded w-1/4" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                productsData?.map((product: any) => (
                  <Card 
                    key={product.id} 
                    className="cursor-pointer hover:border-primary transition-colors overflow-hidden group"
                    onClick={() => addToCart(product)}
                  >
                    <div className="aspect-square bg-muted relative">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt="" className="object-cover w-full h-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <Package className="h-12 w-12" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Plus className="h-10 w-10 text-primary" />
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <h4 className="font-medium text-sm line-clamp-2 h-10">{product.name}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-bold text-secondary">${product.price}</span>
                        <Badge variant="outline" className="text-[10px]">{product.stockQty} in stock</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Cart & Checkout */}
        <div className="w-[400px] flex flex-col gap-4">
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader className="bg-muted/50 pb-4">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" /> Current Sale
                </CardTitle>
                <Badge variant="secondary">{cart.reduce((s, i) => s + i.quantity, 0)} items</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-[calc(100vh-500px)] px-6">
                <div className="py-4 space-y-4">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex justify-between gap-4">
                      <div className="flex-1">
                        <h5 className="text-sm font-medium line-clamp-1">{item.name}</h5>
                        <p className="text-xs text-muted-foreground">${item.price} x {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.productId, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.productId, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 text-destructive"
                          onClick={() => updateQuantity(item.productId, -item.quantity)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {cart.length === 0 && (
                    <div className="py-12 text-center text-muted-foreground">
                      <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-20" />
                      <p>Cart is empty. Click on products to add them.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            
            <div className="p-6 bg-muted/30 border-t space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer (Optional)</label>
                <Input 
                  placeholder="Customer Name" 
                  value={customerName} 
                  onChange={(e) => setCustomerName(e.target.value)} 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant={paymentMethod === 'card' ? 'default' : 'outline'} 
                    className="gap-2"
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard className="h-4 w-4" /> Card
                  </Button>
                  <Button 
                    variant={paymentMethod === 'cash' ? 'default' : 'outline'} 
                    className="gap-2"
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <Banknote className="h-4 w-4" /> Cash
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-secondary">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button 
                className="w-full h-12 text-lg font-bold gap-2" 
                size="lg"
                disabled={cart.length === 0 || completeSaleMutation.isPending}
                onClick={handleCheckout}
              >
                <CheckCircle2 className="h-5 w-5" /> Complete Sale
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
