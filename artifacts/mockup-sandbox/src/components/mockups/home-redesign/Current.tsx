import './_group.css';
import { Truck, Wrench, ShieldCheck, RefreshCw, MessageCircle, Sparkles, ArrowRight, Search, ShoppingCart, Heart, User, ChevronDown, Star } from 'lucide-react';
import { LOGO, MOCK_PRODUCTS, MOCK_CATEGORIES, TRUST_ITEMS, QUICK_CHIPS, formatKES } from './_mockData';

const ICONS = { Truck, Wrench, ShieldCheck, RefreshCw, MessageCircle } as const;

function PavillionMark({ size = 32 }: { size?: number }) {
  return (
    <img
      src={LOGO}
      alt="Pavillion Hub"
      width={size}
      height={size}
      style={{ borderRadius: '22%', display: 'block' }}
    />
  );
}

function Navbar() {
  return (
    <header className="bg-[#0F1F36] text-white">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center gap-6">
        <a href="#" className="flex items-center gap-2.5">
          <PavillionMark size={34} />
          <div className="leading-tight">
            <p className="text-[15px] font-extrabold tracking-tight">Pavillion Hub</p>
            <p className="text-[10px] text-blue-200 -mt-0.5">Nairobi · Westlands</p>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-1 ml-4 text-[13px] font-medium">
          {["Shop","Laptops","Phones","Audio","Components","Services","Support"].map(l => (
            <a key={l} href="#" className="px-3 py-1.5 rounded-full hover:bg-white/10 transition">{l}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:flex items-center bg-white/10 rounded-full pl-3.5 pr-1 py-1 w-72">
            <Search className="h-3.5 w-3.5 text-blue-200" />
            <input className="bg-transparent outline-none text-[13px] px-2 flex-1 placeholder:text-blue-200/70" placeholder="Search 12,000+ products..." />
            <button className="bg-blue-600 hover:bg-blue-500 rounded-full h-7 px-3 text-[11px] font-bold flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Mr.P
            </button>
          </div>
          <button className="p-2 rounded-full hover:bg-white/10"><Heart className="h-4 w-4" /></button>
          <button className="p-2 rounded-full hover:bg-white/10 relative">
            <ShoppingCart className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 bg-blue-600 text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center">3</span>
          </button>
          <button className="p-2 rounded-full hover:bg-white/10"><User className="h-4 w-4" /></button>
        </div>
      </div>
    </header>
  );
}

function HeroSearch() {
  return (
    <>
      <section
        className="relative bg-white py-16 md:py-20 overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle, #e4e4e7 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none" />
        <div className="max-w-[1400px] relative z-10 mx-auto px-6 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 bg-zinc-100 border border-zinc-200 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[12px] font-bold text-zinc-600 tracking-wide">
              AI-Powered Search · Genuine Stock · Kenya's Best Prices
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-zinc-900 tracking-tight leading-[1.08] mb-4 max-w-3xl">
            Find Your Perfect<br />
            <span className="text-blue-600">Tech in Nairobi</span>
          </h1>
          <p className="text-zinc-500 text-base md:text-lg mb-10 max-w-xl leading-relaxed">
            Search products, book repairs, get a quote, trade in — all in one place.
          </p>
          <div className="w-full max-w-2xl">
            <form onSubmit={(e) => e.preventDefault()}
              className="flex items-center bg-white border-2 border-zinc-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100 rounded-full overflow-hidden shadow-lg transition-all duration-200 h-14">
              <input
                type="text"
                placeholder="Best laptop under 80K, screen repair, MacBook Pro…"
                className="flex-1 bg-transparent border-none outline-none px-5 text-[15px] text-zinc-900 placeholder:text-zinc-400 font-medium"
              />
              <button type="submit" className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white font-bold text-[13px] rounded-full h-10 px-5 mr-2 transition-all duration-150 flex-shrink-0">
                <Sparkles className="h-3.5 w-3.5" /> Ask AI
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              {QUICK_CHIPS.map((chip) => (
                <button key={chip} className="px-3.5 py-1.5 bg-white border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 rounded-full text-[12px] font-medium text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm">
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="bg-zinc-900 text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <a href="#" className="flex items-center justify-center gap-3 py-3.5 group">
            <span className="text-[13px] font-semibold tracking-wide">↺ Trade in your device — get instant value</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </>
  );
}

function TrustBar() {
  return (
    <section className="bg-white border-b border-zinc-100">
      <div className="max-w-[1400px] mx-auto px-6 py-5">
        <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <div key={index} className="flex items-center gap-3 shrink-0">
                <div className="bg-blue-50 rounded-xl p-2.5">
                  <Icon className="h-4 w-4 text-blue-600" />
                </div>
                <div className="leading-tight">
                  <p className="text-[13px] font-bold text-zinc-900 whitespace-nowrap">{item.title}</p>
                  <p className="text-[11px] text-zinc-500 whitespace-nowrap">{item.sub}</p>
                </div>
                {index < TRUST_ITEMS.length - 1 && <div className="hidden lg:block h-8 w-px bg-zinc-100 ml-4" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-1">Browse</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">Explore Pavillion Hub</h2>
          </div>
          <a href="#" className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all products <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
          {MOCK_CATEGORIES.map((cat) => (
            <a key={cat.name} href="#" className="group relative rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 block aspect-[3/4]">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              {cat.isService && (
                <div className="absolute top-2.5 right-2.5 z-10">
                  <span className="bg-blue-600/90 backdrop-blur-sm text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md">Service</span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-3.5 z-10">
                <span className="text-white font-bold text-[14px] leading-tight drop-shadow-md">{cat.name}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: typeof MOCK_PRODUCTS[number] }) {
  return (
    <div className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col h-full shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] hover:border-zinc-300 transition-all duration-300">
      <div className="relative aspect-square bg-zinc-50 overflow-hidden p-5 flex items-center justify-center">
        <img src={p.image} alt={p.name} className="object-contain w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
        {p.isSale && (
          <div className="absolute top-2.5 left-2.5">
            <span className="bg-red-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md">SALE</span>
          </div>
        )}
        {p.isNew && (
          <div className="absolute top-2.5 right-2.5">
            <span className="bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md">NEW</span>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-grow px-4 pt-3 pb-4 gap-2">
        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-400">{p.brand}</p>
        <h3 className="text-[14px] font-bold text-zinc-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer min-h-[40px]">{p.name}</h3>
        {p.specs.length > 0 && (
          <div className="rounded-lg bg-zinc-50 px-3 py-2 flex flex-col gap-1">
            {p.specs.slice(0, 3).map(([label, value], i) => (
              <div key={i} className="flex items-baseline gap-1.5 text-[11px] leading-snug">
                <span className="text-zinc-400 font-bold uppercase tracking-wider w-8 flex-shrink-0">{label}</span>
                <span className="text-zinc-700 font-medium line-clamp-1">{value}</span>
              </div>
            ))}
          </div>
        )}
        <div className="mt-auto pt-1 flex flex-col gap-2.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-[18px] font-extrabold text-zinc-900">{formatKES(p.price)}</span>
            {p.compareAt && <span className="text-[12px] text-zinc-400 line-through">{formatKES(p.compareAt)}</span>}
          </div>
          <div className="flex items-center gap-1 text-emerald-700 text-[11px] font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> 1-Year Warranty Included
          </div>
          <div className="flex items-center gap-2">
            <button className="flex-shrink-0 w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center transition-all duration-150 shadow-sm">
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <button className="flex-1 font-semibold text-[13px] h-10 rounded-full bg-zinc-900 hover:bg-zinc-700 text-white shadow-sm transition-all duration-200 flex items-center justify-center gap-1.5">
              <ShoppingCart className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductSection({ title, eyebrow, products, bg = "bg-white" }: { title: string; eyebrow: string; products: typeof MOCK_PRODUCTS; bg?: string }) {
  return (
    <section className={`py-14 ${bg}`}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-1">{eyebrow}</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">{title}</h2>
          </div>
          <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-700">View all →</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {products.slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function FeaturedBanner() {
  return (
    <section className="py-12 bg-zinc-950 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pavillion Hub. <br />Nairobi's Choice for Premium Tech.</h2>
            <p className="text-zinc-400 mb-8 max-w-md">From the latest MacBook Pro to professional repair services. We are your complete technology destination in Westlands.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-6 rounded-md font-semibold inline-flex items-center gap-2">
              Browse All Products <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex justify-end">
            <div className="relative w-full max-w-lg aspect-video rounded-xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80" alt="MacBook Pro" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AIRecommendWidget() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-10 text-white relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Mr.P · AI Concierge</span>
              </div>
              <h3 className="text-3xl font-extrabold mb-3 leading-tight">Not sure what to buy?</h3>
              <p className="text-blue-100 mb-6 max-w-md">Tell Mr.P your budget and use case — get a personal shortlist in seconds. Built for Kenyan buyers.</p>
              <button className="bg-white text-blue-700 hover:bg-blue-50 h-11 px-6 rounded-full font-bold text-sm inline-flex items-center gap-2">
                Chat with Mr.P <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="hidden md:flex flex-col gap-3 w-72">
              {["I need a laptop for video editing under 250K","Best phone for photography in Kenya","Build me a 4K gaming PC"].map((q,i) => (
                <div key={i} className="bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-3 text-[13px] font-medium hover:bg-white/25 cursor-pointer transition">{q}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0F1F36] text-white pt-12 pb-6">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <PavillionMark size={32} />
              <span className="font-extrabold tracking-tight">Pavillion Hub</span>
            </div>
            <p className="text-[13px] text-blue-200/80 max-w-xs leading-relaxed">Kenya's premier tech destination. Genuine products, real warranties, expert service in Westlands, Nairobi.</p>
          </div>
          {[
            ["Shop",["Laptops","Phones","Audio","Components","Accessories"]],
            ["Services",["Repairs","Trade-In","Upgrades","Business"]],
            ["Help",["Contact","WhatsApp","FAQs","Returns"]],
          ].map(([title, items]) => (
            <div key={title as string}>
              <p className="text-[12px] font-bold uppercase tracking-wider mb-3">{title as string}</p>
              <ul className="space-y-2">
                {(items as string[]).map(i => <li key={i}><a href="#" className="text-[13px] text-blue-200/80 hover:text-white">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-blue-200/60">
          <p>© 2026 Pavillion Hub Ltd · Westlands, Nairobi</p>
          <p>WhatsApp 0700 123 456 · hello@pavillionhub.co.ke</p>
        </div>
      </div>
    </footer>
  );
}

export function Current() {
  return (
    <div data-pavillion-root className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSearch />
      <TrustBar />
      <CategoryGrid />
      <ProductSection title="Featured Products" eyebrow="Hand-Picked" products={MOCK_PRODUCTS.slice(0,4)} bg="bg-zinc-50" />
      <FeaturedBanner />
      <ProductSection title="New Arrivals" eyebrow="Just In" products={MOCK_PRODUCTS.slice(4,8)} bg="bg-white" />
      <AIRecommendWidget />
      <ProductSection title="Bestsellers" eyebrow="Most Popular" products={[MOCK_PRODUCTS[0], MOCK_PRODUCTS[3], MOCK_PRODUCTS[5], MOCK_PRODUCTS[7]]} bg="bg-zinc-50" />
      <Footer />
    </div>
  );
}
