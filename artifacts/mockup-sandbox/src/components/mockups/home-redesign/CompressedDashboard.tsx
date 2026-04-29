import './_group.css';
import React, { useState } from 'react';
import { Truck, Wrench, ShieldCheck, RefreshCw, MessageCircle, Sparkles, ArrowRight, Search, ShoppingCart, Heart, User, ChevronDown, Star, Laptop, Monitor, Smartphone, Headphones, Cpu, Keyboard, Zap, Box } from 'lucide-react';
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

function CompactNavbar() {
  return (
    <header className="bg-[#0F1F36] text-white border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2">
          <PavillionMark size={28} />
          <span className="text-[14px] font-extrabold tracking-tight">Pavillion Hub</span>
        </a>
        
        <div className="flex-1 max-w-xl hidden md:flex items-center bg-white/10 border border-white/10 rounded-md h-8 px-3 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all">
          <Search className="h-3.5 w-3.5 text-blue-300" />
          <input className="bg-transparent outline-none text-[12px] px-2 flex-1 placeholder:text-blue-200/60" placeholder="Search products, brands, categories..." />
          <div className="flex items-center gap-1 text-[10px] text-blue-200/60 bg-white/5 px-1.5 py-0.5 rounded">
            <span>⌘</span><span>K</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <nav className="hidden lg:flex items-center gap-4 text-[12px] font-medium mr-2">
            <a href="#" className="hover:text-blue-300 transition">Support</a>
            <a href="#" className="hover:text-blue-300 transition">Track Order</a>
          </nav>
          <div className="w-px h-4 bg-white/20 hidden lg:block mx-1"></div>
          <button className="p-1.5 rounded-md hover:bg-white/10 text-blue-100 transition"><Heart className="h-4 w-4" /></button>
          <button className="p-1.5 rounded-md hover:bg-white/10 text-blue-100 transition"><User className="h-4 w-4" /></button>
          <button className="flex items-center gap-1.5 px-2 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-md text-[12px] font-bold transition">
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>KES 0</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroCommandCenter() {
  const heroProduct = MOCK_PRODUCTS[0];

  return (
    <section className="bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-[1600px] mx-auto px-4 py-6 md:py-8 h-[calc(100vh-56px)] min-h-[600px] max-h-[800px] flex flex-col">
        <div className="flex flex-col lg:flex-row gap-6 h-full">
          {/* Left Column: Command & Search */}
          <div className="flex-1 lg:w-[60%] flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-1.5 bg-blue-100/50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-200/50 text-[11px] font-bold tracking-wide uppercase self-start">
              <Sparkles className="h-3 w-3" />
              Nairobi's Premier Tech Hub
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-zinc-900 tracking-tight leading-[1.05] mb-4">
              Find exactly what <br />you need. <span className="text-blue-600">Instantly.</span>
            </h1>
            
            <p className="text-zinc-500 text-sm md:text-base max-w-md mb-8 leading-relaxed">
              The smartest way to buy tech in Kenya. AI-powered search, real-time inventory, and guaranteed warranties.
            </p>

            <div className="bg-white p-2 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-zinc-200/60 mb-4 max-w-xl">
              <div className="relative flex items-center h-14">
                <div className="pl-4 pr-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                </div>
                <input 
                  type="text" 
                  placeholder="Ask Mr.P: 'Best laptop for video editing under 150K'"
                  className="flex-1 bg-transparent border-none outline-none text-[15px] font-medium placeholder:text-zinc-400"
                />
                <button className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl px-5 h-10 mr-2 text-[13px] font-bold shadow-sm transition-colors">
                  Search
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 max-w-xl mb-10">
              {QUICK_CHIPS.map(chip => (
                <button key={chip} className="px-3 py-1.5 bg-white border border-zinc-200 rounded-md text-[11px] font-semibold text-zinc-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm">
                  {chip}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-xl mt-auto">
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0"><Box className="h-4 w-4" /></div>
                <div>
                  <div className="text-[15px] font-extrabold text-zinc-900">12,000+</div>
                  <div className="text-[11px] font-medium text-zinc-500">Products in Stock</div>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0"><Zap className="h-4 w-4" /></div>
                <div>
                  <div className="text-[15px] font-extrabold text-zinc-900">Same-Day</div>
                  <div className="text-[11px] font-medium text-zinc-500">Avg 4.5hr Repairs</div>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0"><RefreshCw className="h-4 w-4" /></div>
                <div>
                  <div className="text-[15px] font-extrabold text-zinc-900">1,200+</div>
                  <div className="text-[11px] font-medium text-zinc-500">Trade-Ins this month</div>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-zinc-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0"><Star className="h-4 w-4" /></div>
                <div>
                  <div className="text-[15px] font-extrabold text-zinc-900">4.9★</div>
                  <div className="text-[11px] font-medium text-zinc-500">from 3,400 reviews</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Spotlight */}
          <div className="flex-1 lg:w-[40%] flex flex-col justify-center h-full">
            <div className="h-full max-h-[600px] bg-white rounded-3xl border border-zinc-200 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col group cursor-pointer relative">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="bg-zinc-900 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md">Spotlight</span>
                {heroProduct.isSale && <span className="bg-red-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md">Save {formatKES(heroProduct.compareAt! - heroProduct.price)}</span>}
              </div>
              
              <div className="flex-1 bg-zinc-100/50 p-8 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
                <img src={heroProduct.image} alt={heroProduct.name} className="w-full h-full object-contain max-w-[80%] mix-blend-multiply transition-transform duration-700 group-hover:scale-105 relative z-10" />
              </div>
              
              <div className="p-6 md:p-8 bg-white flex flex-col gap-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">{heroProduct.brand}</p>
                <h3 className="text-2xl font-extrabold text-zinc-900 leading-tight">{heroProduct.name}</h3>
                
                <div className="flex gap-2 flex-wrap mb-2">
                  {heroProduct.specs.map(([label, value]) => (
                    <div key={label} className="bg-zinc-100 px-2 py-1 rounded text-[11px] text-zinc-600 font-medium">
                      <span className="text-zinc-400 mr-1">{label}</span>{value}
                    </div>
                  ))}
                </div>

                <div className="flex items-end justify-between mt-2 pt-4 border-t border-zinc-100">
                  <div>
                    <div className="text-3xl font-extrabold text-zinc-900 tracking-tight">{formatKES(heroProduct.price)}</div>
                    {heroProduct.compareAt && <div className="text-sm text-zinc-400 line-through font-medium mt-0.5">{formatKES(heroProduct.compareAt)}</div>}
                  </div>
                  <button className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center gap-2">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustPills() {
  return (
    <div className="border-b border-zinc-200 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center gap-3 overflow-x-auto scrollbar-hide">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 whitespace-nowrap mr-2">Why Pavillion</span>
        {TRUST_ITEMS.map((item, i) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS];
          return (
            <div key={i} className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full px-3 py-1.5 shrink-0">
              <Icon className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-[11px] font-bold text-zinc-700">{item.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuickActionsStrip() {
  const actions = [
    { title: "Device Repairs", sub: "Book diagnostic", icon: Wrench, color: "bg-blue-50 text-blue-600", border: "border-blue-100" },
    { title: "Trade-In", sub: "Get instant quote", icon: RefreshCw, color: "bg-purple-50 text-purple-600", border: "border-purple-100" },
    { title: "Upgrades", sub: "RAM & Storage", icon: Cpu, color: "bg-emerald-50 text-emerald-600", border: "border-emerald-100" },
    { title: "Business B2B", sub: "Bulk orders", icon: Truck, color: "bg-amber-50 text-amber-600", border: "border-amber-100" },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((act, i) => {
          const Icon = act.icon;
          return (
            <a key={i} href="#" className={`flex items-center gap-4 p-4 rounded-2xl border ${act.border} bg-white hover:shadow-md transition-shadow group`}>
              <div className={`p-3 rounded-xl ${act.color} transition-transform group-hover:scale-110`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-zinc-900">{act.title}</h4>
                <p className="text-[11px] font-medium text-zinc-500">{act.sub}</p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function CategoryIcon(name: string) {
  switch(name) {
    case 'Laptops': return <Laptop className="h-4 w-4" />;
    case 'Desktops': return <Monitor className="h-4 w-4" />;
    case 'Phones': return <Smartphone className="h-4 w-4" />;
    case 'Audio': return <Headphones className="h-4 w-4" />;
    case 'Components': return <Cpu className="h-4 w-4" />;
    case 'Accessories': return <Keyboard className="h-4 w-4" />;
    case 'Repairs': return <Wrench className="h-4 w-4" />;
    case 'Trade-In': return <RefreshCw className="h-4 w-4" />;
    default: return <Box className="h-4 w-4" />;
  }
}

function TabbedBrowser() {
  const tabs = ["Featured", "New Arrivals", "Bestsellers", "Deals"];
  
  return (
    <section className="pb-20 max-w-[1600px] mx-auto px-4">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Sticky Left Rail: Categories */}
        <aside className="w-full md:w-56 shrink-0 md:sticky top-20">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-4 px-2">Categories</h3>
          <nav className="flex flex-col gap-1">
            <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-blue-50 text-blue-700 font-bold text-[13px]">
              <div className="flex items-center gap-3">
                <Box className="h-4 w-4" /> All Products
              </div>
              <span className="text-[10px] bg-blue-100 px-1.5 py-0.5 rounded">12k</span>
            </a>
            {MOCK_CATEGORIES.map(cat => (
              <a key={cat.name} href="#" className="flex items-center justify-between px-3 py-2.5 rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 font-semibold text-[13px] transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="text-zinc-400 group-hover:text-zinc-600">{CategoryIcon(cat.name)}</div>
                  {cat.name}
                </div>
                {cat.isService && <span className="text-[9px] uppercase tracking-wider font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Service</span>}
              </a>
            ))}
          </nav>
        </aside>

        {/* Right Side: Tabbed Grid */}
        <div className="flex-1 min-w-0">
          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-zinc-200 mb-6 overflow-x-auto scrollbar-hide">
            {tabs.map((tab, i) => (
              <button 
                key={tab} 
                className={`pb-3 text-[14px] font-bold whitespace-nowrap border-b-2 transition-colors ${i === 0 ? 'border-blue-600 text-blue-600' : 'border-transparent text-zinc-500 hover:text-zinc-900'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {MOCK_PRODUCTS.map(p => (
              <div key={p.id} className="group bg-white rounded-xl border border-zinc-200 overflow-hidden flex flex-col h-full hover:border-blue-300 hover:shadow-lg transition-all duration-200">
                <div className="relative aspect-square bg-zinc-50 p-4 flex items-center justify-center">
                  <img src={p.image} alt={p.name} className="object-contain w-full h-full mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                  {p.isSale && <span className="absolute top-3 left-3 bg-red-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded">Sale</span>}
                  {p.isNew && <span className="absolute top-3 right-3 bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded">New</span>}
                </div>
                <div className="p-4 flex flex-col flex-1 border-t border-zinc-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">{p.brand}</p>
                  <h4 className="text-[13px] font-bold text-zinc-900 leading-snug line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">{p.name}</h4>
                  <div className="mt-auto flex items-end justify-between pt-2">
                    <div>
                      <div className="text-[15px] font-extrabold text-zinc-900">{formatKES(p.price)}</div>
                      {p.compareAt && <div className="text-[11px] text-zinc-400 line-through">{formatKES(p.compareAt)}</div>}
                    </div>
                    <button className="w-8 h-8 rounded-lg bg-zinc-100 hover:bg-blue-600 hover:text-white text-zinc-600 flex items-center justify-center transition-colors">
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="inline-flex items-center gap-2 text-[13px] font-bold text-zinc-900 hover:text-blue-600 bg-white border border-zinc-200 px-6 py-2.5 rounded-full shadow-sm hover:border-blue-200 transition-all">
              Load More Products <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

function FloatingAssistant() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Tooltip */}
      <div className="bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-zinc-200 max-w-[280px] pointer-events-auto transform origin-bottom-right transition-all animate-in slide-in-from-bottom-4 fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-[12px] font-bold text-zinc-900">Mr.P AI</span>
        </div>
        <p className="text-[13px] text-zinc-600 leading-snug font-medium mb-3">
          Hi! Looking for a specific laptop or need a repair quote? I can help.
        </p>
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold py-1.5 rounded-lg transition-colors">
            Find a product
          </button>
          <button className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-[11px] font-bold py-1.5 rounded-lg transition-colors">
            Book repair
          </button>
        </div>
      </div>
      
      {/* Dock Icon */}
      <button className="w-14 h-14 rounded-full bg-zinc-900 hover:bg-blue-600 text-white shadow-lg flex items-center justify-center pointer-events-auto transition-colors group relative">
        <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20 group-hover:opacity-40" />
        <MessageCircle className="h-6 w-6 relative z-10" />
      </button>
    </div>
  );
}

function CompactFooter() {
  return (
    <footer className="bg-white border-t border-zinc-200 py-10">
      <div className="max-w-[1600px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <PavillionMark size={28} />
          <div>
            <div className="text-[13px] font-extrabold text-zinc-900">Pavillion Hub</div>
            <div className="text-[11px] text-zinc-500 font-medium">Westlands, Nairobi</div>
          </div>
        </div>
        
        <div className="flex gap-6 text-[12px] font-semibold text-zinc-500">
          <a href="#" className="hover:text-zinc-900">Terms of Service</a>
          <a href="#" className="hover:text-zinc-900">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-900">Return Policy</a>
          <a href="#" className="hover:text-zinc-900">Contact Us</a>
        </div>
        
        <div className="text-[11px] font-medium text-zinc-400">
          © 2026 Pavillion Hub Ltd.
        </div>
      </div>
    </footer>
  );
}

export function CompressedDashboard() {
  return (
    <div data-pavillion-root className="min-h-screen flex flex-col bg-zinc-50">
      <CompactNavbar />
      <HeroCommandCenter />
      <TrustPills />
      <QuickActionsStrip />
      <TabbedBrowser />
      <CompactFooter />
      <FloatingAssistant />
    </div>
  );
}
