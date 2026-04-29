import { Link, useLocation } from "wouter";
import {
  ShoppingCart, Menu, User, Phone, X, FileText,
  Wrench, Zap, ArrowLeftRight, Building2, HeadphonesIcon,
  ChevronDown, Search, Laptop, Monitor, Headphones, Cpu, LayoutGrid,
} from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useCartCount } from "@/lib/cart-store";
import { AISearchBar } from "@/components/ai/AISearchBar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/* ── Announcement bar ────────────────────────────────────── */
function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (!sessionStorage.getItem("announcement-dismissed")) setIsVisible(true);
  }, []);
  if (!isVisible) return null;
  return (
    <div className="bg-blue-700 text-white text-[11px] py-2 px-4 relative text-center font-medium tracking-wide">
      🇰🇪 Free Delivery within Nairobi for Orders Over KES 50,000 &mdash; Shop Now →
      <button
        onClick={() => { sessionStorage.setItem("announcement-dismissed", "true"); setIsVisible(false); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-75 transition-opacity"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ── Data ─────────────────────────────────────────────────── */
const productCategories = [
  { name: "Laptops",      href: "/products?category=laptops",    icon: Laptop },
  { name: "Desktops",     href: "/products?category=desktops",   icon: Monitor },
  { name: "Accessories",  href: "/products?category=accessories",icon: Headphones },
  { name: "Components",   href: "/products?category=components", icon: Cpu },
  { name: "All Products", href: "/products",                     icon: LayoutGrid },
];

const serviceLinks = [
  { name: "Repairs",   href: "/services/repairs",  icon: Wrench },
  { name: "Upgrades",  href: "/services/upgrades", icon: Zap },
  { name: "Trade-In",  href: "/services/trade-in", icon: ArrowLeftRight },
  { name: "Business",  href: "/services/business", icon: Building2 },
  { name: "Support",   href: "/support",           icon: HeadphonesIcon },
];

/* ── Products dropdown ────────────────────────────────────── */
function ProductsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on nav
  useEffect(() => { setOpen(false); }, [location]);

  return (
    <div ref={ref} className="relative hidden md:block">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors select-none",
          open ? "bg-zinc-100 text-zinc-900" : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
        )}
      >
        Products
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-zinc-100 rounded-2xl shadow-2xl z-[70] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-2">
            {productCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.name} href={cat.href} onClick={() => setOpen(false)}>
                  <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer group">
                    <div className="bg-blue-50 group-hover:bg-blue-100 rounded-lg p-1.5 transition-colors">
                      <Icon className="h-3.5 w-3.5 text-blue-600" />
                    </div>
                    <span className="text-[13px] font-semibold text-zinc-700 group-hover:text-zinc-900">{cat.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="border-t border-zinc-100 p-2">
            <Link href="/deals" onClick={() => setOpen(false)}>
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer">
                <span className="text-[13px] font-bold text-blue-600">🔥 Today's Deals</span>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Mobile search overlay ────────────────────────────────── */
function MobileSearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex flex-col md:hidden animate-in fade-in duration-200">
      <div className="bg-white shadow-xl p-4 flex flex-col gap-3 animate-in slide-in-from-top-4 duration-200">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-bold text-zinc-900">Search Pavillion Hub</span>
          <button onClick={onClose} className="p-1 hover:bg-zinc-100 rounded-full transition-colors">
            <X className="h-5 w-5 text-zinc-600" />
          </button>
        </div>
        <AISearchBar onSearch={onClose} />
        <p className="text-[11px] text-zinc-400 text-center pb-1">
          Search products, book repairs, get a quote…
        </p>
      </div>
    </div>
  );
}

/* ── Main Navbar ──────────────────────────────────────────── */
export function Navbar() {
  const [location] = useLocation();
  const cartCount = useCartCount();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <MobileSearchOverlay open={mobileSearchOpen} onClose={() => setMobileSearchOpen(false)} />

      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

        {/* ── Main header row ──────────────────────────────── */}
        <div className="border-b border-zinc-100">
          <div className="container h-[64px] flex items-center gap-3">

            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <span className="text-[20px] md:text-[22px] font-extrabold tracking-tight leading-none text-zinc-900">
                PAVILLION<span className="text-blue-600">HUB</span>
              </span>
            </Link>

            {/* Products dropdown — desktop */}
            <ProductsDropdown />

            {/* Search — desktop */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <AISearchBar />
            </div>

            {/* Right cluster */}
            <div className="flex items-center gap-1 ml-auto md:ml-0">

              {/* Get a Quote — md+ */}
              <Link href="/services/business" className="hidden md:flex">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 font-semibold text-[12px] h-9 px-3 rounded-lg"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Get a Quote
                </Button>
              </Link>

              {/* Phone — lg+ */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors cursor-default ml-1">
                <div className="bg-blue-50 p-1.5 rounded-full">
                  <Phone className="h-3.5 w-3.5 text-blue-600" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[9px] text-zinc-400 font-semibold uppercase tracking-widest">Call Us</span>
                  <span className="text-[13px] font-bold text-zinc-900">0700 123 456</span>
                </div>
              </div>

              {/* Mobile search trigger */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-zinc-100 rounded-full w-10 h-10"
                onClick={() => setMobileSearchOpen(true)}
              >
                <Search className="h-5 w-5 text-zinc-700" />
                <span className="sr-only">Search</span>
              </Button>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative hover:bg-zinc-100 rounded-full w-10 h-10">
                  <ShoppingCart className="h-5 w-5 text-zinc-700" />
                  {cartCount > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Account */}
              <Link href="/admin">
                <Button variant="ghost" size="icon" className="hover:bg-zinc-100 rounded-full w-10 h-10">
                  <User className="h-5 w-5 text-zinc-700" />
                </Button>
              </Link>

              {/* Mobile menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden hover:bg-zinc-100 rounded-full w-10 h-10">
                    <Menu className="h-5 w-5 text-zinc-700" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0 flex flex-col">
                  <div className="p-5 bg-zinc-950 flex-shrink-0">
                    <SheetTitle className="text-left text-[18px] font-extrabold text-white tracking-tight">
                      PAVILLION<span className="text-blue-400">HUB</span>
                    </SheetTitle>
                    <p className="text-zinc-500 text-[11px] mt-0.5">Nairobi's Tech Destination</p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4">
                    <Link href="/services/business">
                      <Button className="w-full mb-5 gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl">
                        <FileText className="h-4 w-4" />
                        Get a Quote
                      </Button>
                    </Link>

                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-2 mb-2">Shop</p>
                    <nav className="flex flex-col gap-0.5 mb-5">
                      {productCategories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <Link key={cat.name} href={cat.href}>
                            <div className={cn(
                              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                              location === cat.href ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-zinc-50 text-zinc-700"
                            )}>
                              <Icon className="h-4 w-4 text-zinc-400" />
                              {cat.name}
                            </div>
                          </Link>
                        );
                      })}
                    </nav>

                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-2 mb-2">Services</p>
                    <nav className="flex flex-col gap-0.5 mb-5">
                      {serviceLinks.map((s) => {
                        const Icon = s.icon;
                        return (
                          <Link key={s.name} href={s.href}>
                            <div className={cn(
                              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors",
                              location === s.href ? "bg-blue-50 text-blue-700" : "hover:bg-zinc-50 text-zinc-700"
                            )}>
                              <Icon className="h-4 w-4 text-blue-500" />
                              {s.name}
                            </div>
                          </Link>
                        );
                      })}
                    </nav>

                    <div className="border-t border-zinc-100 pt-4">
                      <a href="tel:+254700123456" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-zinc-50 transition-colors">
                        <div className="bg-blue-50 p-2 rounded-full">
                          <Phone className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest">Call Us</p>
                          <p className="text-sm font-bold text-zinc-900">0700 123 456</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* ── Utility strip — services, centered ──────────── */}
        <div className="bg-zinc-950 overflow-x-auto scrollbar-hide">
          <div className="container">
            <nav className="flex items-center justify-center h-9 whitespace-nowrap text-[12px] font-medium gap-1">
              {serviceLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.name}
                    href={s.href}
                    className={cn(
                      "h-full flex items-center gap-1.5 px-3 md:px-4 border-b-2 transition-colors shrink-0",
                      location === s.href
                        ? "border-blue-400 text-blue-300"
                        : "border-transparent text-zinc-300 hover:text-white hover:border-zinc-400"
                    )}
                  >
                    <Icon className="h-3 w-3 shrink-0" />
                    <span className="hidden sm:inline">{s.name}</span>
                    <span className="sm:hidden">{s.name.split(/\s/)[0]}</span>
                  </Link>
                );
              })}
              <div className="hidden lg:block h-4 w-px bg-zinc-700 mx-2" />
              <Link
                href="/deals"
                className="hidden lg:flex h-full items-center gap-1.5 px-4 border-b-2 border-transparent text-yellow-300 hover:text-yellow-200 hover:border-yellow-400 font-semibold transition-colors shrink-0"
              >
                🔥 Deals
              </Link>
            </nav>
          </div>
        </div>

      </header>
    </>
  );
}
