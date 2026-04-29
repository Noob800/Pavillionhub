import { Link, useLocation } from "wouter";
import {
  ShoppingCart, Menu, User, X,
  Wrench, Zap, ArrowLeftRight, Building2, HeadphonesIcon,
  ChevronDown, Laptop, Monitor, Headphones, Cpu, LayoutGrid, Zap as BoltIcon,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useCartCount } from "@/lib/cart-store";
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
    <div className="bg-zinc-900 text-white text-[11px] py-2 px-4 relative text-center font-medium tracking-wide">
      🇰🇪 Free Delivery within Nairobi for Orders Over KES 50,000 &mdash;{" "}
      <a href="/products" className="underline underline-offset-2 hover:text-zinc-200">Shop Now →</a>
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
  { name: "Repairs",  href: "/services/repairs",  icon: Wrench },
  { name: "Upgrades", href: "/services/upgrades", icon: Zap },
  { name: "Business", href: "/services/business", icon: Building2 },
  { name: "Support",  href: "/support",           icon: HeadphonesIcon },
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

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors select-none",
          open ? "text-zinc-900" : "text-zinc-700 hover:text-zinc-900"
        )}
      >
        Products
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200 text-zinc-400", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-zinc-100 rounded-2xl shadow-2xl z-[70] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-2">
            {productCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.name} href={cat.href} onClick={() => setOpen(false)}>
                  <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer group">
                    <div className="bg-blue-50 group-hover:bg-blue-100 rounded-lg p-1.5 transition-colors flex-shrink-0">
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
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer">
                <span className="text-[13px] font-bold text-zinc-900">🔥 Today's Deals</span>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Services dropdown ────────────────────────────────────── */
function ServicesDropdown() {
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

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors select-none",
          open ? "text-zinc-900" : "text-zinc-700 hover:text-zinc-900"
        )}
      >
        Services
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200 text-zinc-400", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-52 bg-white border border-zinc-100 rounded-2xl shadow-2xl z-[70] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-2">
            {serviceLinks.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.name} href={s.href} onClick={() => setOpen(false)}>
                  <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer group">
                    <div className="bg-blue-50 group-hover:bg-blue-100 rounded-lg p-1.5 transition-colors flex-shrink-0">
                      <Icon className="h-3.5 w-3.5 text-blue-600" />
                    </div>
                    <span className="text-[13px] font-semibold text-zinc-700 group-hover:text-zinc-900">{s.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Navbar ──────────────────────────────────────────── */
export function Navbar() {
  const [location] = useLocation();
  const cartCount = useCartCount();

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 w-full bg-white border-b border-zinc-100">
        <div className="container h-[66px] flex items-center gap-2">

          {/* ── Logo ──────────────────────────────────────── */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 mr-2">
            <div className="bg-zinc-900 rounded-xl w-9 h-9 flex items-center justify-center flex-shrink-0">
              <BoltIcon className="h-5 w-5 text-white" fill="white" />
            </div>
            <span className="text-[17px] font-extrabold tracking-tight leading-none text-zinc-900 hidden sm:block">
              PAVILLION<span className="text-blue-600">HUB</span>
            </span>
          </Link>

          {/* ── Desktop nav links ─────────────────────────── */}
          <nav className="hidden md:flex items-center gap-0.5 flex-1">
            <ProductsDropdown />

            <Link href="/products?tag=new">
              <span className={cn(
                "px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer block",
                location === "/products?tag=new" ? "text-zinc-900" : "text-zinc-700 hover:text-zinc-900"
              )}>
                New
              </span>
            </Link>

            {/* Trade-In — solid black pill CTA (matches TechMartKE's "Trade-In" black pill) */}
            <Link href="/services/trade-in">
              <span className="ml-1 px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer block bg-zinc-900 text-white hover:bg-zinc-700">
                Trade-In
              </span>
            </Link>

            <ServicesDropdown />

            <Link href="/community">
              <span className={cn(
                "px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer block",
                location === "/community" ? "text-zinc-900" : "text-zinc-700 hover:text-zinc-900"
              )}>
                Community
              </span>
            </Link>
          </nav>

          {/* ── Right cluster ─────────────────────────────── */}
          <div className="flex items-center gap-2 ml-auto">

            {/* Account — desktop */}
            <Link href="/admin" className="hidden md:block">
              <Button variant="ghost" size="icon" className="hover:bg-zinc-100 rounded-full w-9 h-9">
                <User className="h-4 w-4 text-zinc-700" />
              </Button>
            </Link>

            {/* Cart — prominent dark pill (matches TechMartKE) */}
            <Link href="/cart">
              <button className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white transition-colors rounded-full px-4 py-2 h-9 font-semibold text-[13px]">
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </Link>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden hover:bg-zinc-100 rounded-full w-9 h-9">
                  <Menu className="h-5 w-5 text-zinc-700" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0 flex flex-col">
                <div className="p-5 bg-zinc-950 flex-shrink-0 flex items-center gap-3">
                  <div className="bg-white/10 rounded-xl w-9 h-9 flex items-center justify-center flex-shrink-0">
                    <BoltIcon className="h-5 w-5 text-white" fill="white" />
                  </div>
                  <div>
                    <SheetTitle className="text-left text-[16px] font-extrabold text-white tracking-tight p-0">
                      PAVILLION<span className="text-blue-400">HUB</span>
                    </SheetTitle>
                    <p className="text-zinc-500 text-[10px] mt-0.5 font-medium">Nairobi's Tech Destination</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                  <Link href="/services/trade-in">
                    <div className="w-full mb-5 gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-full py-2.5 px-4 flex items-center justify-center text-sm transition-colors">
                      <ArrowLeftRight className="h-4 w-4" />
                      Trade-In Your Device
                    </div>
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
                      <div className="bg-zinc-100 p-2 rounded-full">
                        <svg className="h-4 w-4 text-zinc-700" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1C5.37 21 3 18.63 3 5.5a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.01l-2.2 2.22z"/>
                        </svg>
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
      </header>
    </>
  );
}
