import { useState, createContext, useContext, useCallback, useEffect, ReactNode } from "react";
import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ShoppingCart, X, Minus, Plus, Trash2, MessageCircle, ArrowRight, Package } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { apiFetch } from "@/lib/api";
import { getSessionId, useCartStore } from "@/lib/cart-store";
import { formatKES, usdToKes } from "@/lib/currency";
import { cn } from "@/lib/utils";

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImageUrl: string | null;
  price: number;
  quantity: number;
  subtotal: number;
}

interface Cart {
  sessionId: string;
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}

const CartDrawerContext = createContext<{ open: boolean; setOpen: (v: boolean) => void }>({
  open: false,
  setOpen: () => {},
});

export function CartDrawerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <CartDrawerContext.Provider value={{ open, setOpen }}>
      {children}
      <CartDrawer />
    </CartDrawerContext.Provider>
  );
}

export const useCartDrawer = () => {
  const ctx = useContext(CartDrawerContext);
  return {
    open: ctx.open,
    openDrawer: useCallback(() => ctx.setOpen(true), [ctx]),
    closeDrawer: useCallback(() => ctx.setOpen(false), [ctx]),
  };
};

const FREE_DELIVERY_USD_THRESHOLD = 385; // ≈ KES 50,000 at 130x

function CartDrawer() {
  const { open, closeDrawer } = useCartDrawer();
  const sessionId = getSessionId();
  const { setCount } = useCartStore();
  const qc = useQueryClient();

  const { data: cart, isLoading } = useQuery<Cart>({
    queryKey: ["cart", sessionId],
    queryFn: () => apiFetch(`/cart/${sessionId}`),
    enabled: open,
  });

  const updateQty = useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: number; quantity: number }) =>
      apiFetch(`/cart/${sessionId}/items/${itemId}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart", sessionId] }),
  });

  const removeItem = useMutation({
    mutationFn: (itemId: number) =>
      apiFetch(`/cart/${sessionId}/items/${itemId}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart", sessionId] }),
  });

  const items = cart?.items ?? [];
  const itemCount = cart?.itemCount ?? items.reduce((acc, it) => acc + it.quantity, 0);
  const subtotalUsd = cart?.subtotal ?? 0;
  const subtotalKes = usdToKes(subtotalUsd);
  const qualifiesFreeDelivery = subtotalUsd >= FREE_DELIVERY_USD_THRESHOLD;

  // Sync count when drawer data loads (effect, not during render)
  useEffect(() => {
    if (cart) setCount(itemCount);
  }, [cart, itemCount, setCount]);

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;
    const lines = items.map(
      (it) => `• ${it.quantity}× ${it.productName} — ${formatKES(usdToKes(it.subtotal))}`
    );
    const msg = encodeURIComponent(
      `Hi Pavillion Hub! I'd like to order via WhatsApp:\n\n${lines.join("\n")}\n\nSubtotal: ${formatKES(subtotalKes)}\n\nMy details:\nName:\nPhone:\nDelivery location:`
    );
    window.open(`https://wa.me/254700123456?text=${msg}`, "_blank");
  };

  return (
    <Sheet open={open} onOpenChange={(v) => !v && closeDrawer()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[440px] p-0 flex flex-col gap-0 bg-white"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="bg-zinc-900 rounded-full p-2">
              <ShoppingCart className="h-3.5 w-3.5 text-white" />
            </div>
            <SheetTitle className="text-[15px] font-bold text-zinc-900 leading-none p-0">
              Your Cart
              {itemCount > 0 && (
                <span className="ml-2 text-[11px] font-semibold text-zinc-500">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              )}
            </SheetTitle>
          </div>
          <button
            onClick={closeDrawer}
            className="rounded-full p-1.5 hover:bg-zinc-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="h-4 w-4 text-zinc-600" />
          </button>
        </div>

        {/* Free-delivery progress */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-blue-50 border-b border-blue-100 flex-shrink-0">
            {qualifiesFreeDelivery ? (
              <p className="text-[12px] font-bold text-blue-700 flex items-center gap-1.5">
                <span className="text-base">🎉</span> You qualify for free Nairobi delivery!
              </p>
            ) : (
              <>
                <p className="text-[11px] font-semibold text-zinc-700 mb-1.5">
                  Spend{" "}
                  <span className="text-blue-700 font-bold">
                    {formatKES(usdToKes(FREE_DELIVERY_USD_THRESHOLD) - subtotalKes)}
                  </span>{" "}
                  more for free Nairobi delivery
                </p>
                <div className="h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotalUsd / FREE_DELIVERY_USD_THRESHOLD) * 100)}%` }}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-zinc-400 text-sm">
              Loading…
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-4">
              <div className="bg-zinc-50 rounded-full p-5">
                <ShoppingCart className="h-7 w-7 text-zinc-300" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[15px] font-bold text-zinc-900">Your cart is empty</p>
                <p className="text-[12px] text-zinc-500 mt-1">Add some tech to get started</p>
              </div>
              <Link href="/products" onClick={closeDrawer}>
                <button className="mt-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-700 text-white rounded-full text-[12px] font-bold transition-colors">
                  Browse Products
                </button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {items.map((it) => {
                const lineKes = usdToKes(it.subtotal);
                const unitKes = usdToKes(it.price);
                return (
                  <li key={it.id} className="flex gap-3 p-4">
                    <Link href={`/products/${it.productId}`} onClick={closeDrawer}>
                      <div className="w-16 h-16 rounded-lg bg-zinc-50 flex-shrink-0 overflow-hidden border border-zinc-100">
                        <img
                          src={it.productImageUrl || "https://placehold.co/100x100/f4f4f5/a1a1aa?text=—"}
                          alt={it.productName}
                          className="w-full h-full object-contain p-1.5"
                        />
                      </div>
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col">
                      <Link href={`/products/${it.productId}`} onClick={closeDrawer}>
                        <p className="text-[12.5px] font-semibold text-zinc-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer">
                          {it.productName}
                        </p>
                      </Link>
                      <p className="text-[10.5px] text-zinc-400 mt-0.5">{formatKES(unitKes)} each</p>

                      <div className="mt-auto pt-2 flex items-center justify-between">
                        {/* Qty */}
                        <div className="flex items-center border border-zinc-200 rounded-full overflow-hidden">
                          <button
                            onClick={() => updateQty.mutate({ itemId: it.id, quantity: Math.max(1, it.quantity - 1) })}
                            disabled={it.quantity <= 1 || updateQty.isPending}
                            className="px-2 py-1 hover:bg-zinc-50 disabled:opacity-30 transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3 w-3 text-zinc-700" />
                          </button>
                          <span className="px-2.5 text-[12px] font-bold text-zinc-900 min-w-[24px] text-center">
                            {it.quantity}
                          </span>
                          <button
                            onClick={() => updateQty.mutate({ itemId: it.id, quantity: it.quantity + 1 })}
                            disabled={updateQty.isPending}
                            className="px-2 py-1 hover:bg-zinc-50 disabled:opacity-30 transition-colors"
                            aria-label="Increase"
                          >
                            <Plus className="h-3 w-3 text-zinc-700" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[12.5px] font-bold text-zinc-900">
                            {formatKES(lineKes)}
                          </span>
                          <button
                            onClick={() => removeItem.mutate(it.id)}
                            disabled={removeItem.isPending}
                            className="p-1 hover:text-red-600 text-zinc-300 transition-colors"
                            aria-label="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer — checkout actions */}
        {items.length > 0 && (
          <div className="border-t border-zinc-100 bg-white flex-shrink-0">
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-zinc-100">
              <span className="text-[12px] font-semibold text-zinc-500 uppercase tracking-wider">Subtotal</span>
              <span className="text-[18px] font-extrabold text-zinc-900">{formatKES(subtotalKes)}</span>
            </div>

            <div className="px-5 pt-3 pb-2 space-y-2">
              {/* Primary: Checkout */}
              <Link href="/checkout" onClick={closeDrawer}>
                <button className="w-full bg-zinc-900 hover:bg-zinc-700 text-white rounded-full py-3 font-bold text-[13px] transition-colors flex items-center justify-center gap-2 group">
                  Checkout
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </Link>

              {/* Secondary: WhatsApp */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full py-3 font-bold text-[13px] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                Order via WhatsApp
              </button>
            </div>

            <div className="px-5 pb-3 flex items-center justify-between text-[11px]">
              <Link href="/track-order" onClick={closeDrawer}>
                <span className="text-zinc-500 hover:text-zinc-900 font-semibold inline-flex items-center gap-1 cursor-pointer">
                  <Package className="h-3 w-3" /> Track an order
                </span>
              </Link>
              <button
                onClick={closeDrawer}
                className="text-zinc-500 hover:text-zinc-900 font-semibold"
              >
                Continue shopping
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function CartButton({ className }: { className?: string }) {
  const { openDrawer } = useCartDrawer();
  const count = useCartStore((s) => s.count);
  return (
    <button
      onClick={openDrawer}
      className={cn(
        "flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white transition-colors rounded-full px-4 py-2 h-9 font-semibold text-[13px]",
        className
      )}
      aria-label="Open cart"
    >
      <ShoppingCart className="h-4 w-4" />
      <span className="hidden sm:inline">Cart</span>
      {count > 0 && (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </button>
  );
}
