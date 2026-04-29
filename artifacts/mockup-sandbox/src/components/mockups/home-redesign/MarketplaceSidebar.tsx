import './_group.css';
import { 
  Truck, Wrench, ShieldCheck, RefreshCw, MessageCircle, 
  Sparkles, ArrowRight, Search, ShoppingCart, Heart, User, 
  ChevronRight, Laptop, Monitor, Smartphone, Headphones, 
  Cpu, Keyboard, ArrowLeftRight, Briefcase, Zap, Info, Star
} from 'lucide-react';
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

function Sidebar() {
  const catIcons = [Laptop, Monitor, Smartphone, Headphones, Cpu, Keyboard, Wrench, ArrowLeftRight];
  
  return (
    <aside className="w-[260px] bg-white border-r border-zinc-200 flex-shrink-0 flex flex-col h-screen sticky top-0 overflow-y-auto scrollbar-hide">
      <div className="p-5 border-b border-zinc-100 sticky top-0 bg-white z-10">
        <a href="#" className="flex items-center gap-3">
          <PavillionMark size={32} />
          <div className="leading-tight">
            <p className="text-[16px] font-extrabold tracking-tight text-zinc-900">Pavillion Hub</p>
            <p className="text-[11px] text-zinc-500 font-medium">Nairobi · Westlands</p>
          </div>
        </a>
      </div>

      <div className="flex-1 py-5 flex flex-col gap-6">
        <div className="px-5">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-3">Categories</h3>
          <nav className="flex flex-col gap-0.5">
            {MOCK_CATEGORIES.map((cat, i) => {
              const Icon = catIcons[i] || ChevronRight;
              return (
                <a key={cat.name} href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-zinc-700 hover:text-blue-600 transition-colors group">
                  <Icon className="h-4 w-4 text-zinc-400 group-hover:text-blue-600" />
                  <span className="text-[13px] font-semibold">{cat.name}</span>
                  {cat.isService && (
                    <span className="ml-auto bg-blue-100 text-blue-700 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm">Service</span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="px-5">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-3">Quick Services</h3>
          <nav className="flex flex-col gap-0.5">
            {[
              { name: "Repairs", icon: Wrench },
              { name: "Trade-In", icon: ArrowLeftRight },
              { name: "Upgrades", icon: Zap },
              { name: "Business", icon: Briefcase },
            ].map(svc => (
              <a key={svc.name} href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-zinc-700 hover:text-blue-600 transition-colors group">
                <svc.icon className="h-4 w-4 text-zinc-400 group-hover:text-blue-600" />
                <span className="text-[13px] font-semibold">{svc.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-5 bg-zinc-50 border-t border-zinc-100 mt-auto">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-4">Why Pavillion</h3>
        <div className="flex flex-col gap-3.5">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <div key={index} className="flex items-start gap-3">
                <Icon className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div className="leading-tight">
                  <p className="text-[12px] font-bold text-zinc-900">{item.title}</p>
                  <p className="text-[11px] text-zinc-500">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="bg-white border-b border-zinc-200 h-16 flex items-center px-6 sticky top-0 z-20 gap-6">
      <div className="flex-1 max-w-2xl relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-zinc-400" />
        </div>
        <input 
          type="text" 
          placeholder="Search thousands of products..." 
          className="w-full bg-zinc-100 border-none outline-none rounded-full h-10 pl-10 pr-24 text-[13px] font-medium placeholder:text-zinc-500 focus:ring-2 focus:ring-blue-500/20"
        />
        <div className="absolute inset-y-0 right-1 flex items-center">
          <button className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-full h-8 px-3 text-[11px] font-bold flex items-center gap-1.5 transition-colors">
            <Sparkles className="h-3 w-3" /> Ask Mr.P
          </button>
        </div>
      </div>
      
      <div className="flex-1" />

      <div className="flex items-center gap-4">
        <a href="#" className="hidden md:flex items-center gap-2 bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 px-3 py-1.5 rounded-full transition-colors">
          <MessageCircle className="h-4 w-4" />
          <span className="text-[12px] font-bold">WhatsApp Us</span>
        </a>
        <div className="h-6 w-px bg-zinc-200" />
        <button className="p-2 text-zinc-600 hover:text-blue-600 transition-colors"><User className="h-5 w-5" /></button>
        <button className="p-2 text-zinc-600 hover:text-blue-600 transition-colors"><Heart className="h-5 w-5" /></button>
        <button className="p-2 text-zinc-600 hover:text-blue-600 transition-colors relative">
          <ShoppingCart className="h-5 w-5" />
          <span className="absolute top-1 right-0.5 bg-blue-600 text-white text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white box-content">3</span>
        </button>
      </div>
    </header>
  );
}

function ProductCard({ p }: { p: typeof MOCK_PRODUCTS[number] }) {
  return (
    <div className="group bg-white rounded-xl border border-zinc-200 overflow-hidden flex flex-col h-full hover:border-blue-400 hover:shadow-lg transition-all duration-200">
      <div className="relative aspect-square bg-white p-4 flex items-center justify-center">
        <img src={p.image} alt={p.name} className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
        {p.isSale && (
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-sm">SALE</span>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-grow px-3 pb-3 border-t border-zinc-100">
        <div className="pt-2 mb-1 flex items-center justify-between">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">{p.brand}</p>
          <div className="flex items-center gap-0.5 text-amber-400">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-[10px] font-bold text-zinc-600">{p.rating}</span>
          </div>
        </div>
        <h3 className="text-[13px] font-semibold text-zinc-900 leading-snug line-clamp-2 hover:text-blue-600 cursor-pointer mb-2 h-9">{p.name}</h3>
        
        <div className="mt-auto flex flex-col gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-extrabold text-zinc-900">{formatKES(p.price)}</span>
            </div>
            {p.compareAt ? (
              <span className="text-[11px] text-zinc-400 line-through">{formatKES(p.compareAt)}</span>
            ) : (
              <span className="text-[11px] text-transparent select-none">No discount</span>
            )}
          </div>
          <button className="w-full font-bold text-[12px] h-8 rounded-lg bg-zinc-100 hover:bg-blue-600 hover:text-white text-zinc-900 transition-colors flex items-center justify-center gap-1.5">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductGrid({ title, products }: { title: string; products: typeof MOCK_PRODUCTS }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
        <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">{title}</h2>
        <div className="flex items-center gap-2">
          {["All", "Laptops", "Phones", "Audio"].map((tab, i) => (
            <button key={tab} className={`text-[12px] font-bold px-3 py-1.5 rounded-full transition-colors ${i === 0 ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}

export function MarketplaceSidebar() {
  return (
    <div data-pavillion-root className="min-h-screen flex bg-zinc-50 text-zinc-900 selection:bg-blue-200">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <TopBar />
        
        <div className="p-6 md:p-8 flex flex-col gap-10">
          
          {/* Top Quick Links & Search Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold text-zinc-500 mr-2 flex items-center gap-1"><Sparkles className="h-3 w-3" /> AI Suggestions:</span>
            {QUICK_CHIPS.map((chip) => (
              <button key={chip} className="px-3 py-1 bg-white border border-zinc-200 hover:border-blue-400 rounded-full text-[11px] font-bold text-zinc-600 transition-colors shadow-sm">
                {chip}
              </button>
            ))}
          </div>

          {/* Compact Hero Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-950 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-center min-h-[220px]">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 w-2/3">
                <span className="inline-block bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-2 py-1 rounded mb-3">Featured</span>
                <h2 className="text-2xl font-extrabold mb-2 leading-tight">MacBook Pro M3</h2>
                <p className="text-zinc-400 text-[13px] mb-4">Unbelievable performance. Genuine Apple stock.</p>
                <p className="text-xl font-bold mb-4">From KES 489,000</p>
                <button className="bg-white text-black font-bold text-[12px] px-5 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 w-fit">
                  Shop Now <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80" alt="MacBook" className="absolute right-[-20%] top-1/2 -translate-y-1/2 w-[70%] object-contain drop-shadow-2xl" />
            </div>
            
            <div className="bg-blue-600 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-center min-h-[220px]">
              <div className="relative z-10">
                <span className="inline-block bg-white/20 backdrop-blur text-white text-[10px] font-extrabold uppercase tracking-widest px-2 py-1 rounded mb-3">Service Center</span>
                <h2 className="text-2xl font-extrabold mb-2 leading-tight">Same-Day Repairs</h2>
                <p className="text-blue-100 text-[13px] mb-4 max-w-[200px]">Expert technicians. Genuine parts. Walk-ins welcome.</p>
                <button className="bg-white text-blue-600 font-bold text-[12px] px-5 py-2.5 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2 w-fit">
                  Book a Repair <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <Wrench className="absolute right-8 top-1/2 -translate-y-1/2 w-32 h-32 text-blue-500 opacity-50" />
            </div>
          </div>

          {/* Brand Strip */}
          <div className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 shrink-0">Official Partners</span>
            <div className="h-4 w-px bg-zinc-200 shrink-0" />
            <div className="flex items-center justify-around flex-1 min-w-[600px] opacity-60 grayscale font-bold text-xl text-zinc-800 tracking-tighter">
              <span>APPLE</span>
              <span>SAMSUNG</span>
              <span>DELL</span>
              <span>LENOVO</span>
              <span>HP</span>
              <span>ASUS</span>
              <span>SONY</span>
            </div>
          </div>

          {/* Product Grids */}
          <ProductGrid title="Featured Products" products={MOCK_PRODUCTS.slice(0, 5)} />
          
          <ProductGrid title="New Arrivals" products={[...MOCK_PRODUCTS.slice(4,8), MOCK_PRODUCTS[0]]} />

          {/* Utility AI Banner */}
          <div className="bg-white border border-blue-200 rounded-2xl p-6 flex items-center gap-6 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-blue-50 to-transparent pointer-events-none" />
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-extrabold text-zinc-900 mb-1">Not sure what to buy?</h3>
              <p className="text-[13px] text-zinc-600">Tell Mr.P your budget and use case — get a personal shortlist instantly.</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[13px] px-6 py-3 rounded-xl transition-colors shrink-0 z-10 shadow-sm shadow-blue-200">
              Chat with Mr.P
            </button>
          </div>

          {/* Featured Full Banner (Narrower inside main column) */}
          <div className="bg-zinc-900 rounded-2xl overflow-hidden relative min-h-[300px] flex items-center p-10">
            <div className="relative z-10 max-w-md text-white">
              <h2 className="text-3xl font-extrabold mb-3">Premium Tech. <br />Expert Service.</h2>
              <p className="text-zinc-400 text-sm mb-6">We are your complete technology destination in Westlands. Shop online or visit our store.</p>
              <button className="bg-white text-black font-bold text-[13px] px-6 py-3 rounded-xl hover:bg-zinc-200 transition-colors inline-flex items-center gap-2">
                Browse All Categories <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-r from-zinc-900 to-transparent z-0" />
            <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80" alt="Store" className="absolute right-0 top-0 bottom-0 w-1/2 object-cover" />
          </div>

          <ProductGrid title="Bestsellers" products={[MOCK_PRODUCTS[1], MOCK_PRODUCTS[2], MOCK_PRODUCTS[5], MOCK_PRODUCTS[6], MOCK_PRODUCTS[7]]} />
          
        </div>

        {/* Compressed Footer */}
        <footer className="bg-white border-t border-zinc-200 mt-auto">
          <div className="px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2 mb-3">
                  <PavillionMark size={24} />
                  <span className="font-extrabold tracking-tight text-zinc-900">Pavillion Hub</span>
                </div>
                <p className="text-[12px] text-zinc-500 mb-4">Kenya's premier tech marketplace. Westlands, Nairobi.</p>
                <div className="flex gap-2">
                  <span className="bg-zinc-100 text-zinc-600 text-[10px] font-bold px-2 py-1 rounded">SSL Secure</span>
                  <span className="bg-zinc-100 text-zinc-600 text-[10px] font-bold px-2 py-1 rounded">Verified</span>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-900 mb-3">Shop</p>
                <ul className="space-y-1.5 text-[12px] text-zinc-500">
                  <li><a href="#" className="hover:text-blue-600">Laptops & PCs</a></li>
                  <li><a href="#" className="hover:text-blue-600">Smartphones</a></li>
                  <li><a href="#" className="hover:text-blue-600">Audio</a></li>
                  <li><a href="#" className="hover:text-blue-600">Accessories</a></li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-900 mb-3">Services</p>
                <ul className="space-y-1.5 text-[12px] text-zinc-500">
                  <li><a href="#" className="hover:text-blue-600">Repair Center</a></li>
                  <li><a href="#" className="hover:text-blue-600">Trade-In Program</a></li>
                  <li><a href="#" className="hover:text-blue-600">Corporate Sales</a></li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-900 mb-3">Contact</p>
                <ul className="space-y-1.5 text-[12px] text-zinc-500">
                  <li>WhatsApp: 0700 123 456</li>
                  <li>hello@pavillionhub.co.ke</li>
                  <li>Mon-Sat: 9AM - 6PM</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-zinc-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-400">
              <p>© 2026 Pavillion Hub Ltd. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-zinc-600">Terms of Service</a>
                <a href="#" className="hover:text-zinc-600">Privacy Policy</a>
                <a href="#" className="hover:text-zinc-600">Return Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
