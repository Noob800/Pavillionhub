import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Search, ShoppingCart, Trash2, Plus, Minus,
  CreditCard, Banknote, CheckCircle2, Package,
  Smartphone, X, User, MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type PaymentMethod = "cash" | "mpesa" | "card";

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  sku?: string;
}

function formatKES(v: number) { return `KES ${v.toLocaleString()}`; }

export default function PosPage() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [mpesaRef, setMpesaRef] = useState("");
  const [cashTendered, setCashTendered] = useState("");
  const [whatsappNote, setWhatsappNote] = useState("");
  const [saleComplete, setSaleComplete] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["pos", "products", search],
    queryFn: () => apiFetch<any>(`/pos/products?q=${encodeURIComponent(search)}`),
    enabled: search.length > 0 || !search,
  });

  const completeSaleMutation = useMutation({
    mutationFn: (data: any) => apiFetch("/pos/sale", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: (data) => {
      setSaleComplete(data);
      setCart([]);
      setCustomerName("");
      setCustomerPhone("");
      setMpesaRef("");
      setCashTendered("");
      setWhatsappNote("");
      queryClient.invalidateQueries({ queryKey: ["admin", "stats"] });
    },
    onError: () => toast.error("Sale failed — check your connection"),
  });

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id);
      if (existing) return prev.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { productId: product.id, name: product.name, price: parseFloat(product.price), quantity: 1, sku: product.sku }];
    });
  };

  const updateQty = (productId: number, delta: number) => {
    setCart(prev => prev
      .map(i => i.productId === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i)
      .filter(i => i.quantity > 0)
    );
  };

  const removeFromCart = (productId: number) => setCart(prev => prev.filter(i => i.productId !== productId));

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cashChange = paymentMethod === "cash" && cashTendered ? parseFloat(cashTendered) - subtotal : 0;

  const canComplete =
    cart.length > 0 &&
    (paymentMethod !== "mpesa" || mpesaRef.trim().length >= 5) &&
    (paymentMethod !== "cash" || (cashTendered && parseFloat(cashTendered) >= subtotal));

  const handleComplete = () => {
    completeSaleMutation.mutate({
      items: cart.map(i => ({ productId: i.productId, quantity: i.quantity, unitPrice: i.price })),
      paymentMethod,
      mpesaRef: paymentMethod === "mpesa" ? mpesaRef : undefined,
      cashTendered: paymentMethod === "cash" ? parseFloat(cashTendered) : undefined,
      customerName: customerName || "Walk-in",
      customerPhone: customerPhone || undefined,
      whatsappNote: whatsappNote || undefined,
      total: subtotal,
    });
  };

  if (saleComplete) {
    return (
      <AdminLayout>
        <div className="h-full flex items-center justify-center p-8">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-lg p-10 max-w-md w-full text-center space-y-5">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 mx-auto">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-zinc-900">Sale Complete!</h2>
              <p className="text-zinc-500 text-sm mt-1">Transaction recorded successfully</p>
            </div>
            <div className="bg-zinc-50 rounded-xl p-5 text-left space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Amount</span>
                <span className="font-extrabold text-zinc-900">{formatKES(saleComplete.total ?? subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Payment</span>
                <span className="font-semibold text-zinc-900 capitalize">{paymentMethod === "mpesa" ? "M-Pesa" : paymentMethod}</span>
              </div>
              {paymentMethod === "mpesa" && mpesaRef && (
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">M-Pesa Ref</span>
                  <span className="font-mono font-bold text-green-700">{mpesaRef}</span>
                </div>
              )}
              {paymentMethod === "cash" && cashChange > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Change</span>
                  <span className="font-extrabold text-emerald-600">{formatKES(cashChange)}</span>
                </div>
              )}
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setSaleComplete(null)}>
              New Sale
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex h-[calc(100vh-60px)] lg:h-screen overflow-hidden">

        {/* Left — product search */}
        <div className="flex flex-col flex-1 min-w-0 border-r border-zinc-200 bg-white">
          <div className="p-4 border-b border-zinc-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Search products by name or SKU…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10 h-11 text-base border-zinc-200"
                autoFocus
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {isLoading ? Array(8).fill(0).map((_, i) => (
                <div key={i} className="aspect-square bg-zinc-100 animate-pulse rounded-xl" />
              )) : (productsData?.products ?? []).map((product: any) => {
                const inCart = cart.find(i => i.productId === product.id);
                return (
                  <button
                    key={product.id}
                    onClick={() => addToCart(product)}
                    className={cn(
                      "flex flex-col gap-2 p-3 rounded-xl border text-left transition-all hover:shadow-md",
                      inCart ? "border-blue-300 bg-blue-50" : "border-zinc-200 bg-white hover:border-blue-200"
                    )}
                  >
                    <div className="aspect-square bg-zinc-100 rounded-lg overflow-hidden">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><Package className="h-6 w-6 text-zinc-300" /></div>
                      )}
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-zinc-900 line-clamp-2 leading-tight">{product.name}</p>
                      <p className="text-[13px] font-extrabold text-blue-600 mt-1">{formatKES(parseFloat(product.price))}</p>
                      {product.stockQuantity <= 3 && (
                        <p className="text-[10px] text-orange-600 font-semibold mt-0.5">Only {product.stockQuantity} left</p>
                      )}
                      {inCart && (
                        <p className="text-[10px] text-blue-600 font-bold mt-0.5">× {inCart.quantity} in cart</p>
                      )}
                    </div>
                  </button>
                );
              })}
              {!isLoading && (productsData?.products ?? []).length === 0 && search && (
                <div className="col-span-full text-center py-12 text-zinc-400 text-sm">No products found for "{search}"</div>
              )}
              {!isLoading && !search && (
                <div className="col-span-full text-center py-8 text-zinc-400 text-sm">
                  <Search className="h-8 w-8 mx-auto mb-2 text-zinc-200" />
                  Start typing to search products
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right — cart & payment */}
        <div className="w-[340px] lg:w-[380px] flex-shrink-0 flex flex-col bg-zinc-950 text-white">

          {/* Cart header */}
          <div className="flex items-center gap-2 px-5 py-4 border-b border-zinc-800">
            <ShoppingCart className="h-5 w-5 text-blue-400" />
            <h2 className="font-bold text-white">Current Sale</h2>
            <span className="ml-auto text-[12px] text-zinc-400">{cart.length} item{cart.length !== 1 ? "s" : ""}</span>
          </div>

          {/* Cart items */}
          <ScrollArea className="flex-1">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-zinc-600 text-sm gap-2">
                <ShoppingCart className="h-8 w-8 text-zinc-700" />
                Cart is empty
              </div>
            ) : (
              <div className="p-4 space-y-2">
                {cart.map(item => (
                  <div key={item.productId} className="flex items-center gap-3 bg-zinc-900 rounded-lg p-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-white truncate">{item.name}</p>
                      <p className="text-[12px] text-blue-400 font-bold">{formatKES(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button onClick={() => updateQty(item.productId, -1)} className="h-6 w-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-[13px] font-bold text-white">{item.quantity}</span>
                      <button onClick={() => updateQty(item.productId, 1)} className="h-6 w-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300">
                        <Plus className="h-3 w-3" />
                      </button>
                      <button onClick={() => removeFromCart(item.productId)} className="h-6 w-6 rounded bg-red-900/50 hover:bg-red-900 flex items-center justify-center ml-1">
                        <X className="h-3 w-3 text-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {/* Total */}
          <div className="border-t border-zinc-800 px-5 py-3">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 text-sm">Subtotal</span>
              <span className="text-2xl font-extrabold text-white">{formatKES(subtotal)}</span>
            </div>
          </div>

          {/* Customer info */}
          <div className="border-t border-zinc-800 px-5 py-3 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5"><User className="h-3 w-3" /> Customer (optional)</p>
            <div className="grid grid-cols-2 gap-2">
              <Input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Name" className="h-8 text-[13px] bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600" />
              <Input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder="07XX XXX XXX" className="h-8 text-[13px] bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600" />
            </div>
          </div>

          {/* Payment method */}
          <div className="border-t border-zinc-800 px-5 py-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Payment Method</p>
            <div className="grid grid-cols-3 gap-2">
              {([
                { key: "cash",  label: "Cash",   icon: Banknote,   color: "text-emerald-400" },
                { key: "mpesa", label: "M-Pesa", icon: Smartphone, color: "text-green-400" },
                { key: "card",  label: "Card",   icon: CreditCard, color: "text-blue-400" },
              ] as const).map(({ key, label, icon: Icon, color }) => (
                <button
                  key={key}
                  onClick={() => setPaymentMethod(key)}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 rounded-lg border text-[12px] font-semibold transition-all",
                    paymentMethod === key
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500"
                  )}
                >
                  <Icon className={cn("h-4 w-4", paymentMethod === key ? "text-white" : color)} />
                  {label}
                </button>
              ))}
            </div>

            {/* M-Pesa ref */}
            {paymentMethod === "mpesa" && (
              <div className="mt-3 space-y-1">
                <Label className="text-[11px] text-zinc-400">M-Pesa Reference *</Label>
                <Input
                  value={mpesaRef}
                  onChange={e => setMpesaRef(e.target.value.toUpperCase())}
                  placeholder="QHE7XXXXXXX"
                  className="font-mono h-9 bg-zinc-900 border-zinc-700 text-green-400 placeholder:text-zinc-600 text-[13px]"
                />
                <p className="text-[11px] text-zinc-600">Enter the M-Pesa confirmation code</p>
              </div>
            )}

            {/* Cash change calculator */}
            {paymentMethod === "cash" && (
              <div className="mt-3 space-y-1">
                <Label className="text-[11px] text-zinc-400">Cash Tendered (KES) *</Label>
                <Input
                  type="number"
                  value={cashTendered}
                  onChange={e => setCashTendered(e.target.value)}
                  placeholder={subtotal.toString()}
                  className="h-9 bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600 text-[13px]"
                />
                {cashTendered && parseFloat(cashTendered) >= subtotal && (
                  <div className="flex items-center justify-between bg-emerald-900/30 border border-emerald-800 rounded-lg px-3 py-2 mt-2">
                    <span className="text-[12px] text-emerald-400">Change to give:</span>
                    <span className="font-extrabold text-emerald-400">{formatKES(cashChange)}</span>
                  </div>
                )}
                {cashTendered && parseFloat(cashTendered) < subtotal && (
                  <div className="flex items-center justify-between bg-red-900/30 border border-red-800 rounded-lg px-3 py-2 mt-2">
                    <span className="text-[12px] text-red-400">Still needed:</span>
                    <span className="font-extrabold text-red-400">{formatKES(subtotal - parseFloat(cashTendered))}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* WhatsApp note */}
          <div className="border-t border-zinc-800 px-5 py-3">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5 mb-2">
              <MessageCircle className="h-3 w-3" /> WhatsApp Note (optional)
            </Label>
            <Input
              value={whatsappNote}
              onChange={e => setWhatsappNote(e.target.value)}
              placeholder="e.g. delivery to Westlands, gift wrap…"
              className="h-8 text-[12px] bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-600"
            />
          </div>

          {/* Complete sale button */}
          <div className="border-t border-zinc-800 p-4">
            <Button
              className="w-full h-12 text-base font-extrabold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              disabled={!canComplete || completeSaleMutation.isPending || cart.length === 0}
              onClick={handleComplete}
            >
              {completeSaleMutation.isPending ? "Processing…" : `Complete Sale · ${formatKES(subtotal)}`}
            </Button>
            {!canComplete && cart.length > 0 && paymentMethod === "mpesa" && !mpesaRef && (
              <p className="text-[11px] text-center text-orange-400 mt-2">Enter M-Pesa reference to continue</p>
            )}
            {!canComplete && cart.length > 0 && paymentMethod === "cash" && (!cashTendered || parseFloat(cashTendered) < subtotal) && (
              <p className="text-[11px] text-center text-orange-400 mt-2">Enter cash amount ≥ {formatKES(subtotal)}</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
