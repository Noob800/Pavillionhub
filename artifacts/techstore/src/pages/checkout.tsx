import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { apiFetch } from '@/lib/api';
import { getSessionId, useCartStore } from '@/lib/cart-store';
import { useToast } from '@/hooks/use-toast';
import { formatKES, usdToKes } from '@/lib/currency';
import { cn } from '@/lib/utils';
import {
  ShoppingCart, ChevronLeft, Truck, ShieldCheck, Smartphone,
  Banknote, MessageCircle, Lock, ChevronDown, ChevronUp,
  CheckCircle2, Loader2, MapPin, User, Mail, Phone,
} from 'lucide-react';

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

const NAIROBI_AREAS = [
  'Westlands', 'CBD', 'Kilimani', 'Lavington', 'Karen', 'Runda', 'Kileleshwa',
  'Parklands', 'Hurlingham', 'Upper Hill', 'Ngong Road', 'South B', 'South C',
  'Embakasi', 'Donholm', 'Ruaka', 'Kiambu Road', 'Thika Road', 'Mombasa Road',
  'Eastleigh', 'Langata', 'Other Nairobi',
];

const COUNTIES = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu', 'Machakos', 'Kajiado',
  'Uasin Gishu', 'Nyeri', 'Meru', 'Kakamega', 'Bungoma', 'Other',
];

type PayMethod = 'mpesa' | 'cod' | 'whatsapp';

function isValidKenyanMobile(raw: string): boolean {
  const d = raw.replace(/\D/g, '');
  return /^254[71]\d{8}$/.test(d) || /^0[71]\d{8}$/.test(d) || /^[71]\d{8}$/.test(d);
}

function normalizePhone(raw: string): string {
  const d = raw.replace(/\D/g, '');
  if (/^254[71]\d{8}$/.test(d)) return d;
  if (/^0[71]\d{8}$/.test(d)) return '254' + d.slice(1);
  if (/^[71]\d{8}$/.test(d)) return '254' + d;
  return raw;
}

const FREE_DELIVERY_KES = 50_000;
const NAIROBI_DELIVERY_KES = 300;
const COUNTY_DELIVERY_KES = 800;

export default function CheckoutPage() {
  const sessionId = getSessionId();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { resetSession } = useCartStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [county, setCounty] = useState('Nairobi');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [payMethod, setPayMethod] = useState<PayMethod>('mpesa');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const { data: cart, isLoading } = useQuery<Cart>({
    queryKey: ['cart', sessionId],
    queryFn: () => apiFetch(`/cart/${sessionId}`),
  });

  const subtotalKes = usdToKes(cart?.subtotal ?? 0);
  const deliveryKes = useMemo(() => {
    if (!cart || cart.items.length === 0) return 0;
    if (subtotalKes >= FREE_DELIVERY_KES && county === 'Nairobi') return 0;
    return county === 'Nairobi' ? NAIROBI_DELIVERY_KES : COUNTY_DELIVERY_KES;
  }, [cart, subtotalKes, county]);
  const totalKes = subtotalKes + deliveryKes;

  // Validation
  const phoneValid = isValidKenyanMobile(phone);
  const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); // optional but if filled must be valid
  const nameValid = name.trim().length >= 2;
  const areaValid = county !== 'Nairobi' || !!area;
  const addressValid = address.trim().length >= 3;
  const formValid = phoneValid && emailValid && nameValid && areaValid && addressValid;

  const createOrder = useMutation({
    mutationFn: (orderData: any) =>
      apiFetch<{ id: number; orderNumber: string }>('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      }),
    onSuccess: (data) => {
      toast({ title: 'Order placed!', description: `Order #${data.orderNumber}` });
      resetSession();
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      setLocation(`/order-confirmation/${data.id}`);
    },
    onError: (err: Error) => {
      toast({ title: 'Could not place order', description: err.message, variant: 'destructive' });
    },
  });

  const sendWhatsApp = () => {
    if (!cart) return;
    const lines = cart.items.map(
      (it) => `• ${it.quantity}× ${it.productName} — ${formatKES(usdToKes(it.subtotal))}`
    );
    const msg = encodeURIComponent(
      `Hi Pavillion Hub! I'd like to checkout via WhatsApp:\n\n${lines.join('\n')}\n\nSubtotal: ${formatKES(subtotalKes)}\nDelivery: ${deliveryKes === 0 ? 'FREE' : formatKES(deliveryKes)}\nTotal: ${formatKES(totalKes)}\n\nMy details:\nName: ${name || '(please ask)'}\nPhone: ${phone || '(please ask)'}\nDelivery: ${[area, county].filter(Boolean).join(', ') || '(please ask)'}\nAddress: ${address || '(please ask)'}`
    );
    window.open(`https://wa.me/254700123456?text=${msg}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    if (createOrder.isPending) return; // hard guard against double-submit
    if (!cart || cart.items.length === 0) return;

    // WhatsApp is a "talk to a human" path — it just opens chat with whatever info is filled.
    if (payMethod === 'whatsapp') {
      sendWhatsApp();
      return;
    }

    setTouched({ name: true, phone: true, email: true, area: true, address: true });
    if (!formValid) {
      toast({ title: 'Please complete required fields', variant: 'destructive' });
      return;
    }
    const fullAddress = [address, area, county, 'Kenya'].filter(Boolean).join(', ');
    createOrder.mutate({
      sessionId,
      customerName: name.trim(),
      customerEmail: email.trim() || `${normalizePhone(phone)}@pavillionhub.local`,
      customerPhone: normalizePhone(phone),
      shippingAddress: fullAddress,
      paymentMethod: payMethod,
      notes: notes.trim() || undefined,
      items: cart.items.map((it) => ({
        productId: it.productId,
        quantity: it.quantity,
        price: it.price,
      })),
      // Server stores total = subtotal - discount + shippingCost; we send delivery
      // in the same USD-denominated unit the API uses for prices.
      shippingCost: deliveryKes / 130,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-zinc-100 p-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-zinc-50 rounded-full mb-4">
            <ShoppingCart className="h-6 w-6 text-zinc-300" />
          </div>
          <h1 className="text-xl font-extrabold text-zinc-900 mb-1">Your cart is empty</h1>
          <p className="text-sm text-zinc-500 mb-6">Add a few items before checking out.</p>
          <Link href="/products">
            <button className="bg-zinc-900 hover:bg-zinc-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-colors">
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Top progress bar */}
      <div className="bg-white border-b border-zinc-100 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/cart" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-zinc-600 hover:text-zinc-900">
            <ChevronLeft className="h-3.5 w-3.5" /> Back to cart
          </Link>
          <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-500">
            <Lock className="h-3 w-3 text-emerald-600" />
            <span className="hidden sm:inline">SECURE CHECKOUT</span>
          </div>
        </div>
      </div>

      {/* Mobile sticky summary toggle */}
      <button
        type="button"
        onClick={() => setSummaryOpen(!summaryOpen)}
        aria-expanded={summaryOpen}
        aria-controls="mobile-order-summary"
        className="lg:hidden w-full bg-zinc-900 text-white px-4 py-3 flex items-center justify-between sticky top-[49px] z-20 border-b border-zinc-800"
      >
        <span className="flex items-center gap-2 text-[13px] font-bold">
          {summaryOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {summaryOpen ? 'Hide order summary' : 'Show order summary'}
        </span>
        <span className="text-[15px] font-extrabold">{formatKES(totalKes)}</span>
      </button>

      {summaryOpen && (
        <div id="mobile-order-summary" className="lg:hidden bg-white border-b border-zinc-100 p-4">
          <OrderSummary cart={cart} subtotalKes={subtotalKes} deliveryKes={deliveryKes} totalKes={totalKes} />
        </div>
      )}

      <div className="container mx-auto px-4 py-6 lg:py-10">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <header>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-zinc-900 leading-tight">
                Checkout<span className="text-blue-600">.</span>
              </h1>
              <p className="text-[13px] text-zinc-500 mt-1">A few details and you're done. We'll confirm via WhatsApp or call.</p>
            </header>

            {/* CONTACT */}
            <section className="bg-white rounded-2xl border border-zinc-100 p-5 lg:p-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-4">
                1 · Contact
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  icon={User}
                  label="Full name"
                  required
                  value={name}
                  onChange={setName}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  error={touched.name && !nameValid ? 'Enter your full name' : ''}
                  placeholder="Jane Wanjiku"
                  autoComplete="name"
                />
                <Field
                  icon={Phone}
                  label="Phone (M-Pesa)"
                  required
                  value={phone}
                  onChange={setPhone}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  error={touched.phone && !phoneValid ? 'Use 0712345678 or +254712345678' : ''}
                  placeholder="0712 345 678"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="mt-3">
                <Field
                  icon={Mail}
                  label="Email (optional, for receipt)"
                  value={email}
                  onChange={setEmail}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  error={touched.email && !emailValid ? 'Invalid email' : ''}
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                />
              </div>
            </section>

            {/* DELIVERY */}
            <section className="bg-white rounded-2xl border border-zinc-100 p-5 lg:p-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-4 flex items-center gap-2">
                2 · Delivery
                {subtotalKes >= FREE_DELIVERY_KES && county === 'Nairobi' && (
                  <span className="ml-1 inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    <Truck className="h-3 w-3" /> FREE — Nairobi
                  </span>
                )}
              </h2>

              <div className="grid sm:grid-cols-2 gap-3">
                <SelectField
                  icon={MapPin}
                  label="County"
                  value={county}
                  onChange={(v) => { setCounty(v); if (v !== 'Nairobi') setArea(''); }}
                  options={COUNTIES}
                />
                {county === 'Nairobi' ? (
                  <SelectField
                    icon={MapPin}
                    label="Area / Estate"
                    required
                    value={area}
                    onChange={setArea}
                    options={['', ...NAIROBI_AREAS]}
                    placeholder="Select area"
                    error={touched.area && !areaValid ? 'Pick your area' : ''}
                    onBlur={() => setTouched((t) => ({ ...t, area: true }))}
                  />
                ) : (
                  <Field
                    icon={MapPin}
                    label="Town / Suburb"
                    value={area}
                    onChange={setArea}
                    placeholder="Town"
                  />
                )}
              </div>

              <div className="mt-3">
                <Field
                  icon={MapPin}
                  label="Building, street, landmarks"
                  required
                  value={address}
                  onChange={setAddress}
                  onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                  error={touched.address && !addressValid ? 'Add a delivery address' : ''}
                  placeholder="Sarit Centre, Westlands Rd, near gate B"
                />
              </div>

              <div className="mt-3">
                <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5 block">
                  Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Anything we should know? E.g. preferred delivery time"
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-[13px] text-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition resize-none"
                />
              </div>
            </section>

            {/* PAYMENT */}
            <section className="bg-white rounded-2xl border border-zinc-100 p-5 lg:p-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-4">
                3 · Payment
              </h2>
              <div className="space-y-2.5">
                <PayOption
                  active={payMethod === 'mpesa'}
                  onClick={() => setPayMethod('mpesa')}
                  icon={<MpesaBadge />}
                  title="M-Pesa"
                  desc="Get an STK push to your phone — pay in seconds"
                  badge="MOST POPULAR"
                />
                <PayOption
                  active={payMethod === 'cod'}
                  onClick={() => setPayMethod('cod')}
                  icon={<div className="bg-amber-100 text-amber-700 rounded-lg p-2"><Banknote className="h-4 w-4" /></div>}
                  title="Cash on Delivery"
                  desc="Pay our rider in cash when your order arrives"
                />
                <PayOption
                  active={payMethod === 'whatsapp'}
                  onClick={() => setPayMethod('whatsapp')}
                  icon={<div className="bg-[#25D366]/15 text-[#1a8e4a] rounded-lg p-2"><MessageCircle className="h-4 w-4" /></div>}
                  title="Order via WhatsApp"
                  desc="Talk to a human — perfect for bulk or business orders"
                />
              </div>
            </section>

            {/* TRUST + SUBMIT (mobile shows here) */}
            <div className="lg:hidden">
              <SubmitButton
                payMethod={payMethod}
                totalKes={totalKes}
                pending={createOrder.isPending}
              />
              <TrustRow />
            </div>
          </form>

          {/* Sticky desktop summary */}
          <aside className="hidden lg:block">
            <div className="sticky top-[80px] space-y-4">
              <div className="bg-white rounded-2xl border border-zinc-100 p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-4">
                  Order Summary
                </h3>
                <OrderSummary cart={cart} subtotalKes={subtotalKes} deliveryKes={deliveryKes} totalKes={totalKes} />
              </div>

              <SubmitButton
                payMethod={payMethod}
                totalKes={totalKes}
                pending={createOrder.isPending}
                onClick={handleSubmit}
              />

              <TrustRow />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ─── Subcomponents ────────────────────────────────────────────── */

let _fieldId = 0;
function useFieldId(prefix: string) {
  const [id] = useState(() => `${prefix}-${++_fieldId}`);
  return id;
}

function Field({
  icon: Icon, label, required, value, onChange, onBlur, error, placeholder,
  type = 'text', inputMode, autoComplete,
}: {
  icon: any; label: string; required?: boolean; value: string;
  onChange: (v: string) => void; onBlur?: () => void; error?: string;
  placeholder?: string; type?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
  autoComplete?: string;
}) {
  const id = useFieldId('field');
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5 flex items-center gap-1">
        {label}{required && <span className="text-blue-600" aria-hidden="true">*</span>}
      </label>
      <div className={cn(
        "relative flex items-center rounded-lg border bg-white transition",
        error ? "border-red-300 ring-2 ring-red-50" : "border-zinc-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
      )}>
        <Icon className="h-3.5 w-3.5 text-zinc-400 ml-3 flex-shrink-0" aria-hidden="true" />
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="flex-1 bg-transparent border-0 px-3 py-2.5 text-[13.5px] text-zinc-900 placeholder:text-zinc-400 outline-none"
        />
      </div>
      {error && <p id={errorId} className="mt-1 text-[11px] text-red-600 font-medium">{error}</p>}
    </div>
  );
}

function SelectField({
  icon: Icon, label, required, value, onChange, options, placeholder, error, onBlur,
}: {
  icon: any; label: string; required?: boolean; value: string;
  onChange: (v: string) => void; options: string[]; placeholder?: string;
  error?: string; onBlur?: () => void;
}) {
  const id = useFieldId('select');
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5 flex items-center gap-1">
        {label}{required && <span className="text-blue-600" aria-hidden="true">*</span>}
      </label>
      <div className={cn(
        "relative flex items-center rounded-lg border bg-white transition",
        error ? "border-red-300 ring-2 ring-red-50" : "border-zinc-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
      )}>
        <Icon className="h-3.5 w-3.5 text-zinc-400 ml-3 flex-shrink-0" aria-hidden="true" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="flex-1 bg-transparent border-0 px-3 py-2.5 text-[13.5px] text-zinc-900 outline-none cursor-pointer appearance-none"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.filter(Boolean).map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown className="h-3.5 w-3.5 text-zinc-400 mr-3 flex-shrink-0 pointer-events-none" aria-hidden="true" />
      </div>
      {error && <p id={errorId} className="mt-1 text-[11px] text-red-600 font-medium">{error}</p>}
    </div>
  );
}

function PayOption({
  active, onClick, icon, title, desc, badge,
}: {
  active: boolean; onClick: () => void; icon: React.ReactNode;
  title: string; desc: string; badge?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all",
        active
          ? "border-zinc-900 bg-zinc-50 shadow-sm"
          : "border-zinc-100 hover:border-zinc-200 bg-white"
      )}
    >
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[14px] font-bold text-zinc-900">{title}</span>
          {badge && (
            <span className="text-[9px] font-bold uppercase tracking-wider bg-blue-600 text-white px-1.5 py-0.5 rounded">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[12px] text-zinc-500 mt-0.5 leading-snug">{desc}</p>
      </div>
      <div className={cn(
        "w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center mt-0.5 transition-colors",
        active ? "border-zinc-900 bg-zinc-900" : "border-zinc-300"
      )}>
        {active && <CheckCircle2 className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
      </div>
    </button>
  );
}

function MpesaBadge() {
  return (
    <div className="bg-emerald-600 text-white rounded-lg w-9 h-9 flex items-center justify-center">
      <Smartphone className="h-4 w-4" />
    </div>
  );
}

function OrderSummary({
  cart, subtotalKes, deliveryKes, totalKes,
}: {
  cart: Cart; subtotalKes: number; deliveryKes: number; totalKes: number;
}) {
  return (
    <div className="space-y-4">
      <ul className="divide-y divide-zinc-100 -mx-2">
        {cart.items.map((it) => (
          <li key={it.id} className="flex gap-3 px-2 py-3">
            <div className="relative w-12 h-12 rounded-lg bg-zinc-50 flex-shrink-0 overflow-hidden border border-zinc-100">
              <img
                src={it.productImageUrl || 'https://placehold.co/100x100/f4f4f5/a1a1aa?text=—'}
                alt={it.productName}
                className="w-full h-full object-contain p-1"
              />
              <span className="absolute -top-1 -right-1 bg-zinc-900 text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                {it.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-zinc-900 leading-snug line-clamp-2">{it.productName}</p>
              <p className="text-[10.5px] text-zinc-400">{formatKES(usdToKes(it.price))} each</p>
            </div>
            <span className="text-[12.5px] font-bold text-zinc-900 whitespace-nowrap">
              {formatKES(usdToKes(it.subtotal))}
            </span>
          </li>
        ))}
      </ul>

      <div className="space-y-1.5 text-[12.5px] pt-2 border-t border-zinc-100">
        <Row label="Subtotal" value={formatKES(subtotalKes)} />
        <Row
          label="Delivery"
          value={deliveryKes === 0
            ? <span className="text-emerald-600 font-bold">FREE</span>
            : formatKES(deliveryKes)}
        />
      </div>

      <div className="flex items-baseline justify-between pt-3 border-t border-zinc-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Total</span>
        <span className="text-[22px] font-extrabold text-zinc-900">{formatKES(totalKes)}</span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-900 font-semibold">{value}</span>
    </div>
  );
}

function SubmitButton({
  payMethod, totalKes, pending, onClick,
}: {
  payMethod: PayMethod; totalKes: number; pending: boolean;
  onClick?: (e: React.MouseEvent) => void;
}) {
  const labels: Record<PayMethod, { txt: string; cls: string; icon: React.ReactNode }> = {
    mpesa: {
      txt: `Pay ${formatKES(totalKes)} with M-Pesa`,
      cls: 'bg-emerald-600 hover:bg-emerald-700',
      icon: <Smartphone className="h-4 w-4" />,
    },
    cod: {
      txt: `Place order — ${formatKES(totalKes)}`,
      cls: 'bg-zinc-900 hover:bg-zinc-700',
      icon: <Banknote className="h-4 w-4" />,
    },
    whatsapp: {
      txt: 'Continue on WhatsApp',
      cls: 'bg-[#25D366] hover:bg-[#1ebe5d]',
      icon: <MessageCircle className="h-4 w-4" strokeWidth={2.5} />,
    },
  };
  const cfg = labels[payMethod];
  return (
    <button
      type={onClick ? "button" : "submit"}
      onClick={onClick}
      disabled={pending}
      className={cn(
        "w-full text-white rounded-full py-3.5 font-bold text-[14px] flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm",
        cfg.cls
      )}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <>
          {cfg.icon}
          {cfg.txt}
        </>
      )}
    </button>
  );
}

function TrustRow() {
  return (
    <div className="flex items-center justify-center gap-4 text-[10.5px] text-zinc-500 font-medium pt-2">
      <span className="inline-flex items-center gap-1">
        <ShieldCheck className="h-3 w-3 text-emerald-600" /> 12-month warranty
      </span>
      <span className="inline-flex items-center gap-1">
        <Lock className="h-3 w-3 text-emerald-600" /> Secure payment
      </span>
      <span className="inline-flex items-center gap-1">
        <Truck className="h-3 w-3 text-emerald-600" /> Same-day Nairobi
      </span>
    </div>
  );
}
