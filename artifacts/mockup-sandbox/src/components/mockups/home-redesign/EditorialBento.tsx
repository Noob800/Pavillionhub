import './_group.css';
import { Truck, Wrench, ShieldCheck, RefreshCw, MessageCircle, Sparkles, ArrowRight, Search, ShoppingCart, Heart, User, ChevronRight, Star, ChevronLeft } from 'lucide-react';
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
    <header className="bg-[#0F1F36] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <a href="#" className="flex items-center gap-3">
          <PavillionMark size={36} />
          <div className="leading-tight hidden sm:block">
            <p className="text-[16px] font-extrabold tracking-tight">Pavillion Hub</p>
            <p className="text-[10px] text-blue-300 font-medium">Nairobi · Westlands</p>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-2 text-[14px] font-semibold">
          {["Shop", "Laptops", "Phones", "Audio", "Components", "Services", "Support"].map(l => (
            <a key={l} href="#" className="px-4 py-2 rounded-full hover:bg-white/10 transition-colors">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full h-10 px-4 text-[13px] font-semibold">
            <Search className="h-4 w-4 text-blue-200" />
            <span className="text-white/80">Search...</span>
          </button>
          <div className="flex items-center gap-1 border-l border-white/20 pl-3">
            <button className="p-2.5 rounded-full hover:bg-white/10 transition-colors"><Heart className="h-5 w-5" /></button>
            <button className="p-2.5 rounded-full hover:bg-white/10 transition-colors"><User className="h-5 w-5" /></button>
            <button className="p-2.5 rounded-full hover:bg-white/10 transition-colors relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute top-1 right-1 bg-blue-500 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-[#0F1F36]">3</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function BentoHero() {
  return (
    <section className="bg-zinc-50 pt-8 pb-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          
          {/* Main Search Hero (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-zinc-200 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-[12px] font-bold tracking-wide uppercase mb-6 border border-blue-100">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Discovery
              </div>
              
              <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 tracking-tight leading-[1.05] mb-6">
                Curated Tech.<br />
                <span className="text-blue-600">Nairobi's Best.</span>
              </h1>
              
              <p className="text-lg text-zinc-500 mb-8 max-w-xl font-medium leading-relaxed">
                Find exactly what you need with our AI concierge. Genuine stock, instant quotes, expert repairs.
              </p>
              
              <form onSubmit={(e) => e.preventDefault()} className="relative max-w-2xl group">
                <div className="absolute inset-0 bg-blue-600/5 rounded-full blur-xl transition-all group-focus-within:bg-blue-600/10" />
                <div className="relative flex items-center bg-white border-2 border-zinc-200 focus-within:border-blue-500 rounded-full h-16 shadow-sm overflow-hidden transition-all">
                  <div className="pl-6 pr-3 text-zinc-400">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="E.g. MacBook Pro M3 for video editing..."
                    className="flex-1 bg-transparent outline-none text-[16px] text-zinc-900 placeholder:text-zinc-400 font-medium h-full"
                  />
                  <button className="bg-zinc-900 hover:bg-black text-white h-12 px-6 rounded-full font-bold text-[14px] mx-2 flex items-center gap-2 transition-transform active:scale-95">
                    <Sparkles className="h-4 w-4" /> Ask Mr.P
                  </button>
                </div>
              </form>
              
              <div className="flex flex-wrap gap-2 mt-6">
                <span className="text-[12px] font-bold text-zinc-400 uppercase tracking-widest py-1.5 mr-2">Trending</span>
                {QUICK_CHIPS.slice(0,4).map(chip => (
                  <button key={chip} className="text-[13px] font-semibold text-zinc-600 bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 rounded-lg transition-colors">
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Signals Bento (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* Trade-in Promo Card */}
            <a href="#" className="bg-zinc-900 text-white rounded-[2rem] p-6 flex flex-col justify-between group overflow-hidden relative shadow-lg">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-500">
                <RefreshCw className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest mb-4">
                  Value Exchange
                </div>
                <h3 className="text-2xl font-bold leading-tight mb-2">Trade in &<br/>Upgrade Today</h3>
                <p className="text-zinc-400 text-sm font-medium">Get instant credit for your old devices.</p>
              </div>
              <div className="relative z-10 mt-6 flex justify-between items-end">
                <span className="text-[13px] font-bold border-b border-white/30 pb-0.5 group-hover:border-white transition-colors">Calculate Value</span>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>

            {/* Smaller Trust Tiles */}
            <div className="grid grid-cols-2 gap-4 h-full">
              {TRUST_ITEMS.slice(0,4).map((item, i) => {
                const Icon = ICONS[item.icon as keyof typeof ICONS];
                return (
                  <div key={i} className="bg-white border border-zinc-200 rounded-[1.5rem] p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${
                      item.icon === 'ShieldCheck' ? 'bg-emerald-50 text-emerald-600' :
                      item.icon === 'MessageCircle' ? 'bg-green-50 text-[#25D366]' :
                      'bg-blue-50 text-blue-600'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-zinc-900 leading-tight mb-1">{item.title}</h4>
                      <p className="text-[11px] font-medium text-zinc-500 leading-snug">{item.sub}</p>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryRail() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 mb-8 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-2">Departments</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">Explore by Category</h2>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 text-zinc-600"><ChevronLeft className="w-5 h-5" /></button>
          <button className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 text-zinc-600"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>
      
      <div className="w-full pl-6 md:pl-[calc(50vw-700px+1.5rem)]">
        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pr-6">
          {MOCK_CATEGORIES.map((cat, i) => (
            <a key={cat.name} href="#" className="snap-start shrink-0 w-[280px] md:w-[320px] group relative block">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-4 bg-zinc-100">
                <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                
                {cat.isService && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur text-zinc-900 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">Service</span>
                  </div>
                )}
                
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-zinc-900">Explore Collection</span>
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 px-2">{cat.name}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p, featured = false }: { p: typeof MOCK_PRODUCTS[number], featured?: boolean }) {
  if (featured) {
    return (
      <div className="group bg-zinc-50 rounded-[2rem] overflow-hidden flex flex-col h-full border border-zinc-200 hover:border-blue-200 transition-colors relative">
        <div className="absolute top-6 left-6 z-10 flex gap-2">
          <span className="bg-zinc-900 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full">Editor's Pick</span>
          {p.isSale && <span className="bg-red-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full">Sale</span>}
        </div>
        
        <div className="relative aspect-square md:aspect-[4/3] p-12 flex items-center justify-center bg-white mix-blend-multiply">
          <img src={p.image} alt={p.name} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
        </div>
        
        <div className="p-8 flex flex-col flex-grow bg-white border-t border-zinc-100">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-zinc-400 mb-2">{p.brand}</p>
          <h3 className="text-2xl font-bold text-zinc-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors">{p.name}</h3>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {p.specs.map(([label, value], i) => (
              <div key={i} className="bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2">
                <p className="text-[10px] font-bold uppercase text-zinc-400 mb-0.5">{label}</p>
                <p className="text-[13px] font-semibold text-zinc-900">{value}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-auto flex items-end justify-between">
            <div>
              {p.compareAt && <p className="text-[14px] font-medium text-zinc-400 line-through mb-1">{formatKES(p.compareAt)}</p>}
              <p className="text-3xl font-extrabold text-zinc-900">{formatKES(p.price)}</p>
            </div>
            <button className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 flex items-center justify-center transition-transform hover:scale-105">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col h-full hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-square bg-zinc-50 overflow-hidden p-6 flex items-center justify-center">
        <img src={p.image} alt={p.name} className="object-contain w-full h-full mix-blend-multiply transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {p.isSale && <span className="bg-red-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">SALE</span>}
          {p.isNew && <span className="bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">NEW</span>}
        </div>
        <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80 text-zinc-400 hover:text-red-500 hover:bg-white backdrop-blur shadow-sm opacity-0 group-hover:opacity-100 transition-all -translate-y-2 group-hover:translate-y-0">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400 mb-1.5">{p.brand}</p>
        <h3 className="text-[15px] font-bold text-zinc-900 leading-snug mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">{p.name}</h3>
        
        {p.specs.length > 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
            {p.specs.slice(0,2).map(([_, value], i) => (
              <span key={i} className="text-[12px] font-medium text-zinc-500 flex items-center gap-1.5 before:content-[''] before:block before:w-1 before:h-1 before:bg-zinc-300 before:rounded-full first:before:hidden">{value}</span>
            ))}
          </div>
        )}
        
        <div className="mt-auto pt-4 border-t border-zinc-100 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[16px] font-extrabold text-zinc-900">{formatKES(p.price)}</span>
            </div>
            {p.compareAt && <span className="text-[11px] font-medium text-zinc-400 line-through">{formatKES(p.compareAt)}</span>}
          </div>
          <button className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white flex items-center justify-center transition-colors">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AsymmetricFeatured() {
  const heroProduct = MOCK_PRODUCTS[0];
  const gridProducts = MOCK_PRODUCTS.slice(1, 5);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-2">Curated Selection</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">Featured in Store</h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-[14px] font-bold text-zinc-900 hover:text-blue-600 border-b-2 border-zinc-900 hover:border-blue-600 pb-1 transition-colors">
            Shop all featured items <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 lg:col-span-6">
            <ProductCard p={heroProduct} featured />
          </div>
          <div className="md:col-span-5 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {gridProducts.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewArrivalsStrip() {
  return (
    <section className="py-20 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Vertical Title Column */}
          <div className="lg:w-64 flex-shrink-0 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Fresh Drops</p>
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Just<br/>Landed
              </h2>
              <p className="text-zinc-400 text-sm font-medium mb-8 max-w-xs">
                The absolute latest hardware to hit Nairobi. Limited stock available.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button className="w-12 h-12 rounded-full border border-zinc-800 hover:bg-zinc-800 flex items-center justify-center transition-colors"><ChevronLeft className="w-5 h-5" /></button>
              <button className="w-12 h-12 rounded-full border border-zinc-800 hover:bg-zinc-800 flex items-center justify-center transition-colors"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
          
          {/* Horizontal Scroller */}
          <div className="flex-1 w-full relative">
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />
            <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8">
              {MOCK_PRODUCTS.slice(4).concat(MOCK_PRODUCTS.slice(0,2)).map((p, i) => (
                <div key={i} className="snap-start shrink-0 w-[240px]">
                  <div className="group bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-zinc-600 overflow-hidden transition-all flex flex-col h-full">
                    <div className="aspect-[4/5] bg-zinc-800 p-6 relative flex items-center justify-center">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain mix-blend-screen opacity-90 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-3 right-3 bg-blue-600 text-[9px] font-extrabold px-2 py-1 rounded">NEW</div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[10px] font-bold text-zinc-500 mb-1">{p.brand}</p>
                      <h3 className="font-bold text-[14px] leading-snug mb-3 line-clamp-2">{p.name}</h3>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="font-extrabold text-[15px]">{formatKES(p.price)}</span>
                        <button className="w-8 h-8 rounded-full bg-white text-zinc-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function BestsellersEditorial() {
  const leadProduct = MOCK_PRODUCTS[5]; // S24 Ultra
  const otherProducts = [MOCK_PRODUCTS[1], MOCK_PRODUCTS[2], MOCK_PRODUCTS[6], MOCK_PRODUCTS[7]];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 mb-4">Kenya's Favorites</h2>
          <p className="text-lg text-zinc-500 font-medium">The most sought-after tech this week.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Lead Column (Taller) */}
          <div className="lg:col-span-1 bg-white rounded-[2rem] border border-zinc-200 overflow-hidden flex flex-col group hover:border-zinc-300 transition-colors shadow-sm">
            <div className="bg-zinc-100 aspect-square p-10 relative">
              <div className="absolute top-6 left-6">
                <span className="bg-yellow-400 text-yellow-950 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">#1 Bestseller</span>
              </div>
              <img src={leadProduct.image} alt={leadProduct.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-1 text-yellow-400 mb-3">
                {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                <span className="text-zinc-500 text-[12px] font-bold ml-1">({leadProduct.reviews})</span>
              </div>
              
              <p className="text-[12px] font-extrabold uppercase tracking-widest text-zinc-400 mb-2">{leadProduct.brand}</p>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight mb-4">{leadProduct.name}</h3>
              
              <blockquote className="border-l-2 border-blue-600 pl-4 mb-6">
                <p className="text-[14px] font-medium text-zinc-600 italic">"The display is incredible and battery lasts two full days. Best purchase this year."</p>
                <footer className="text-[11px] font-bold text-zinc-400 mt-2">— Verified Buyer</footer>
              </blockquote>
              
              <div className="mt-auto pt-6 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  <p className="text-2xl font-extrabold text-zinc-900">{formatKES(leadProduct.price)}</p>
                </div>
                <button className="bg-zinc-900 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-[13px] transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          
          {/* Right Columns (2x2 grid) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherProducts.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
          
        </div>
      </div>
    </section>
  );
}

function DualBanner() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Mr.P Concierge Bento */}
          <div className="bg-blue-600 rounded-[2.5rem] p-10 md:p-12 text-white relative overflow-hidden flex flex-col justify-center min-h-[400px]">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
                Not sure what<br/>to buy?
              </h2>
              <p className="text-blue-100 text-lg font-medium mb-8 max-w-sm">
                Chat with Mr.P, our AI concierge. Tell us your budget and needs, get perfect recommendations.
              </p>
              <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-full font-bold text-[15px] flex items-center gap-2 transition-transform hover:scale-105 inline-flex shadow-xl shadow-blue-900/20">
                <MessageCircle className="w-5 h-5" />
                Start Conversation
              </button>
            </div>
          </div>
          
          {/* Featured Brand Banner */}
          <div className="bg-zinc-950 rounded-[2.5rem] p-10 md:p-12 text-white relative overflow-hidden flex flex-col justify-center min-h-[400px]">
            <div className="absolute inset-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80" alt="Background" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
            
            <div className="relative z-10 mt-auto">
              <p className="text-[12px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Premium Partner</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
                Apple at<br/>Pavillion Hub
              </h2>
              <p className="text-zinc-300 font-medium mb-8 max-w-sm">
                Shop the entire lineup. From MacBooks to AirPods, fully warrantied in Nairobi.
              </p>
              <button className="border border-white/30 hover:border-white hover:bg-white hover:text-zinc-950 px-8 py-4 rounded-full font-bold text-[15px] transition-all inline-flex items-center gap-2">
                Explore Apple <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0F1F36] text-white pt-20 pb-10 border-t-4 border-blue-600">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <PavillionMark size={48} />
              <div>
                <p className="text-[20px] font-extrabold tracking-tight">Pavillion Hub</p>
                <p className="text-[12px] text-blue-300 font-medium">The Tech Marketplace</p>
              </div>
            </div>
            <p className="text-[14px] text-blue-100/70 leading-relaxed font-medium mb-8 pr-4">
              Kenya's premier destination for premium electronics. Genuine products, honest warranties, and expert repair services based in Westlands, Nairobi.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-colors cursor-pointer"><MessageCircle className="w-5 h-5" /></div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-colors cursor-pointer"><span className="font-bold text-sm">IG</span></div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-colors cursor-pointer"><span className="font-bold text-sm">X</span></div>
            </div>
          </div>
          
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              ["Departments", ["MacBooks", "Windows Laptops", "Smartphones", "Audio & Wearables", "PC Components"]],
              ["Services", ["Device Repairs", "Trade-In Program", "Hardware Upgrades", "Corporate IT"]],
              ["Company", ["About Us", "Our Store", "Careers", "Terms & Conditions", "Privacy Policy"]],
              ["Support", ["Contact Us", "WhatsApp Chat", "Track Order", "Returns Policy", "FAQs"]]
            ].map(([title, items]) => (
              <div key={title as string}>
                <p className="text-[13px] font-extrabold uppercase tracking-widest mb-5 text-white">{title as string}</p>
                <ul className="space-y-3.5">
                  {(items as string[]).map(i => (
                    <li key={i}><a href="#" className="text-[14px] font-medium text-blue-200/60 hover:text-white transition-colors">{i}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] font-medium text-blue-200/50">
          <p>© {new Date().getFullYear()} Pavillion Hub Ltd. All rights reserved. Nairobi, Kenya.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function EditorialBento() {
  return (
    <div data-pavillion-root className="min-h-screen flex flex-col bg-white font-sans selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <BentoHero />
      <CategoryRail />
      <AsymmetricFeatured />
      <NewArrivalsStrip />
      <BestsellersEditorial />
      <DualBanner />
      <Footer />
    </div>
  );
}
