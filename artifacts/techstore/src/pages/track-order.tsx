import { useState } from "react";
import { Link } from "wouter";
import { Phone, Search, Package, Clock, CheckCircle2, Truck, AlertCircle, MessageCircle, ArrowRight } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatKES } from "@/lib/currency";
import { SEOHead } from "@/components/seo/SEOHead";
import { cn } from "@/lib/utils";

interface TrackedOrder {
  orderNumber: string;
  customerName: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string | null;
  total: number;
  items: { name: string; quantity: number; price: number }[];
  createdAt: string;
  updatedAt: string;
}

const STATUS_FLOW = [
  { key: "pending", label: "Order placed", icon: Clock },
  { key: "awaiting_payment", label: "Awaiting payment", icon: AlertCircle },
  { key: "confirmed", label: "Payment confirmed", icon: CheckCircle2 },
  { key: "processing", label: "Processing", icon: Package },
  { key: "shipped", label: "Out for delivery", icon: Truck },
  { key: "completed", label: "Delivered", icon: CheckCircle2 },
];

const STATUS_INDEX: Record<string, number> = {
  pending: 0,
  awaiting_payment: 1,
  confirmed: 2,
  processing: 3,
  shipped: 4,
  delivered: 5,
  completed: 5,
  cancelled: -1,
  refunded: -1,
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-KE", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-zinc-100 text-zinc-700",
    awaiting_payment: "bg-amber-50 text-amber-700",
    confirmed: "bg-emerald-50 text-emerald-700",
    processing: "bg-blue-50 text-blue-700",
    shipped: "bg-blue-50 text-blue-700",
    delivered: "bg-emerald-50 text-emerald-700",
    completed: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-red-50 text-red-700",
  };
  const cls = map[status] || "bg-zinc-100 text-zinc-700";
  return (
    <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", cls)}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

function OrderTimeline({ status }: { status: string }) {
  const currentIdx = STATUS_INDEX[status] ?? 0;
  if (currentIdx < 0) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-lg p-3 text-[12px] font-semibold text-red-700">
        Order {status}
      </div>
    );
  }

  return (
    <ol className="relative ml-2">
      {STATUS_FLOW.map((step, i) => {
        const Icon = step.icon;
        const isDone = i <= currentIdx;
        const isCurrent = i === currentIdx;
        return (
          <li key={step.key} className="flex gap-3 pb-3 last:pb-0">
            <div className="flex flex-col items-center">
              <div className={cn(
                "h-7 w-7 rounded-full flex items-center justify-center border-2 transition-colors flex-shrink-0",
                isDone ? "bg-blue-600 border-blue-600" : "bg-white border-zinc-200",
              )}>
                <Icon className={cn("h-3.5 w-3.5", isDone ? "text-white" : "text-zinc-300")} strokeWidth={2.5} />
              </div>
              {i < STATUS_FLOW.length - 1 && (
                <div className={cn("w-[2px] flex-1 mt-1", i < currentIdx ? "bg-blue-600" : "bg-zinc-100")} />
              )}
            </div>
            <div className="pt-0.5 pb-1">
              <p className={cn(
                "text-[12px] leading-tight",
                isDone ? "font-bold text-zinc-900" : "font-semibold text-zinc-400",
                isCurrent && "text-blue-700",
              )}>
                {step.label}
              </p>
              {isCurrent && <p className="text-[10px] text-zinc-500 mt-0.5">In progress</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function TrackOrderPage() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [orders, setOrders] = useState<TrackedOrder[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = phone.trim();
    const digits = trimmed.replace(/\D/g, "");
    const isValid =
      /^254[71]\d{8}$/.test(digits) ||
      /^0[71]\d{8}$/.test(digits) ||
      /^[71]\d{8}$/.test(digits);

    if (!isValid) {
      setError("Enter a valid Kenyan mobile number (e.g. 0712345678)");
      return;
    }

    setLoading(true);
    setError(null);
    setOrders(null);
    setSubmitted(trimmed);
    try {
      const res = await apiFetch<{ orders: TrackedOrder[] }>(
        `/orders/track?phone=${encodeURIComponent(trimmed)}`
      );
      setOrders(res.orders);
    } catch (err: any) {
      setError(err?.message || "Could not fetch orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-50 min-h-screen">
      <SEOHead
        title="Track Your Order — Pavillion Hub"
        description="Track any Pavillion Hub order using just your phone number. No login required. Real-time order status, payment confirmation, and delivery updates."
        canonical="/track-order"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Track Order", url: "/track-order" },
        ]}
      />

      {/* Hero */}
      <div className="bg-zinc-950 text-white">
        <div className="container mx-auto px-4 py-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest text-blue-300 mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            No login required
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.05]">
            Track your order
            <span className="text-blue-400">.</span>
          </h1>
          <p className="mt-4 text-zinc-400 text-[15px] leading-relaxed max-w-xl">
            Just enter the phone number you used at checkout. We'll show every order tied to that number, with live status and payment updates.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="container mx-auto px-4 -mt-8 max-w-3xl">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-5 md:p-6"
        >
          <label htmlFor="phone" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
            Phone number
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1 relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0712345678"
                className="w-full pl-10 pr-4 py-3 border border-zinc-200 rounded-full text-[14px] font-semibold text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-zinc-900 hover:bg-zinc-700 disabled:bg-zinc-400 text-white rounded-full px-6 py-3 font-bold text-[13px] transition-colors flex items-center justify-center gap-2"
            >
              {loading ? "Searching…" : <>Track <Search className="h-3.5 w-3.5" /></>}
            </button>
          </div>
          <p className="text-[11px] text-zinc-400 mt-2 ml-1">
            Format: 0712345678, 254712345678, or +254712345678
          </p>
        </form>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-[13px] text-red-700 font-semibold flex items-center gap-2">
            <AlertCircle className="h-4 w-4" /> {error}
          </div>
        )}

        {orders && orders.length === 0 && submitted && (
          <div className="bg-white rounded-2xl border border-zinc-100 p-8 text-center">
            <div className="inline-flex items-center justify-center bg-zinc-50 rounded-full p-4 mb-3">
              <Search className="h-6 w-6 text-zinc-300" />
            </div>
            <p className="text-[15px] font-bold text-zinc-900">No orders found</p>
            <p className="text-[12.5px] text-zinc-500 mt-1.5 mb-5">
              We couldn't find any orders for <span className="font-semibold text-zinc-700">{submitted}</span>.
              Double-check the number or contact us.
            </p>
            <div className="flex items-center justify-center gap-2">
              <a
                href={`https://wa.me/254700123456?text=${encodeURIComponent("Hi, I need help tracking an order. My phone is " + submitted)}`}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[12.5px] font-bold transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Support
              </a>
              <Link href="/products">
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-[12.5px] font-bold transition-colors">
                  Browse products <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Link>
            </div>
          </div>
        )}

        {orders && orders.length > 0 && (
          <div className="space-y-4">
            <p className="text-[12px] font-semibold text-zinc-500 px-1">
              Found <span className="text-zinc-900 font-bold">{orders.length}</span>{" "}
              order{orders.length === 1 ? "" : "s"} for {submitted}
            </p>

            {orders.map((o) => (
              <article key={o.orderNumber} className="bg-white rounded-2xl border border-zinc-100 overflow-hidden">
                {/* Header */}
                <header className="px-5 py-4 border-b border-zinc-100 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Order</p>
                    <p className="text-[15px] font-extrabold text-zinc-900 leading-tight mt-0.5">{o.orderNumber}</p>
                    <p className="text-[11px] text-zinc-500 mt-1">Placed {formatDate(o.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={o.status} />
                  </div>
                </header>

                {/* Body */}
                <div className="grid md:grid-cols-2 gap-5 p-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Status</p>
                    <OrderTimeline status={o.status} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Items</p>
                    <ul className="space-y-1.5 text-[12.5px] text-zinc-700">
                      {o.items.map((it, i) => (
                        <li key={i} className="flex justify-between gap-3">
                          <span className="flex-1 leading-snug">
                            <span className="font-bold text-zinc-900">{it.quantity}×</span> {it.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Total</p>
                        <p className="text-[16px] font-extrabold text-zinc-900 mt-0.5">{formatKES(o.total)}</p>
                      </div>
                      {o.paymentMethod && (
                        <div className="text-right">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Payment</p>
                          <p className="text-[12px] font-bold text-zinc-700 mt-0.5 capitalize">
                            {o.paymentMethod.replace(/_/g, " ")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* CTA strip */}
                <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
                  <p className="text-[11px] text-zinc-500">
                    Last updated <span className="font-semibold text-zinc-700">{formatDate(o.updatedAt)}</span>
                  </p>
                  <a
                    href={`https://wa.me/254700123456?text=${encodeURIComponent("Hi, an update on my order " + o.orderNumber + " please")}`}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    <MessageCircle className="h-3 w-3" /> Ask about this order
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Empty state - first visit */}
        {!orders && !loading && !error && (
          <div className="grid md:grid-cols-3 gap-3 mt-2">
            {[
              { title: "Live status", desc: "From order placed to delivered" },
              { title: "Payment receipts", desc: "M-Pesa transactions confirmed" },
              { title: "WhatsApp updates", desc: "Talk to us in one tap" },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl border border-zinc-100 p-5">
                <p className="text-[13px] font-bold text-zinc-900">{card.title}</p>
                <p className="text-[11.5px] text-zinc-500 mt-1 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
