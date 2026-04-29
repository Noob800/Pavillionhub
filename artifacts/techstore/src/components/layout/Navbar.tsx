import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, User, Phone, X, FileText, Wrench, Zap, ArrowLeftRight, Building2, HeadphonesIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCartCount } from "@/lib/cart-store";
import { AISearchBar } from "@/components/ai/AISearchBar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("announcement-dismissed");
    if (!dismissed) setIsVisible(true);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("announcement-dismissed", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="bg-blue-700 text-white text-[11px] py-2 px-4 relative text-center font-medium tracking-wide">
      🇰🇪 Free Delivery within Nairobi for Orders Over KES 50,000 &mdash; Shop Now →
      <button
        onClick={dismiss}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-75 transition-opacity"
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

const serviceLinks = [
  { name: "Repairs",        href: "/services/repairs",  icon: Wrench },
  { name: "Upgrades",       href: "/services/upgrades", icon: Zap },
  { name: "Trade-In",       href: "/services/trade-in", icon: ArrowLeftRight },
  { name: "Business",       href: "/services/business", icon: Building2 },
  { name: "Support",        href: "/support",           icon: HeadphonesIcon },
];

const productCategories = [
  { name: "Laptops",      href: "/products?category=laptops" },
  { name: "Desktops",     href: "/products?category=desktops" },
  { name: "Accessories",  href: "/products?category=accessories" },
  { name: "Components",   href: "/products?category=components" },
  { name: "All Products", href: "/products" },
];

export function Navbar() {
  const [location] = useLocation();
  const cartCount = useCartCount();

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

        {/* ── Main header row ─────────────────────────────── */}
        <div className="border-b border-zinc-100">
          <div className="container h-[66px] flex items-center gap-3 md:gap-4">

            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <span className="text-[20px] md:text-[22px] font-extrabold tracking-tight leading-none text-zinc-900">
                PAVILLION<span className="text-blue-600">HUB</span>
              </span>
            </Link>

            {/* Search — takes all remaining space on desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-auto">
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

              {/* Phone — lg+ only */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors cursor-default ml-1">
                <div className="bg-blue-50 p-1.5 rounded-full">
                  <Phone className="h-3.5 w-3.5 text-blue-600" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[9px] text-zinc-400 font-semibold uppercase tracking-widest">Call Us</span>
                  <span className="text-[13px] font-bold text-zinc-900">0700 123 456</span>
                </div>
              </div>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative hover:bg-zinc-100 rounded-full w-10 h-10">
                  <ShoppingCart className="h-5 w-5 text-zinc-700" />
                  {cartCount > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                  <span className="sr-only">Cart</span>
                </Button>
              </Link>

              {/* Account */}
              <Link href="/admin">
                <Button variant="ghost" size="icon" className="hover:bg-zinc-100 rounded-full w-10 h-10">
                  <User className="h-5 w-5 text-zinc-700" />
                  <span className="sr-only">Account</span>
                </Button>
              </Link>

              {/* Mobile menu trigger */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden hover:bg-zinc-100 rounded-full w-10 h-10">
                    <Menu className="h-5 w-5 text-zinc-700" />
                    <span className="sr-only">Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0 flex flex-col">
                  {/* Mobile sheet header */}
                  <div className="p-5 bg-zinc-950 flex-shrink-0">
                    <SheetTitle className="text-left text-[18px] font-extrabold text-white tracking-tight">
                      PAVILLION<span className="text-blue-400">HUB</span>
                    </SheetTitle>
                    <p className="text-zinc-500 text-[11px] mt-0.5">Nairobi's Tech Destination</p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4">
                    {/* Mobile search */}
                    <div className="mb-5">
                      <AISearchBar />
                    </div>

                    {/* Get a Quote mobile */}
                    <Link href="/services/business">
                      <Button className="w-full mb-5 gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl">
                        <FileText className="h-4 w-4" />
                        Get a Quote
                      </Button>
                    </Link>

                    {/* Shop section */}
                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-2 mb-2">Shop</p>
                    <nav className="flex flex-col gap-0.5 mb-5">
                      {productCategories.map((cat) => (
                        <Link
                          key={cat.name}
                          href={cat.href}
                          className={cn(
                            "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                            location === cat.href
                              ? "bg-blue-50 text-blue-700 font-semibold"
                              : "hover:bg-zinc-50 text-zinc-700"
                          )}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </nav>

                    {/* Services section */}
                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-2 mb-2">Services</p>
                    <nav className="flex flex-col gap-0.5 mb-5">
                      {serviceLinks.map((s) => {
                        const Icon = s.icon;
                        return (
                          <Link
                            key={s.name}
                            href={s.href}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors",
                              location === s.href
                                ? "bg-blue-50 text-blue-700"
                                : "hover:bg-zinc-50 text-zinc-700"
                            )}
                          >
                            <Icon className="h-4 w-4 text-blue-500" />
                            {s.name}
                          </Link>
                        );
                      })}
                    </nav>

                    {/* Phone */}
                    <div className="mt-auto pt-3 border-t border-zinc-100">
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

        {/* ── Slim services / utility strip ────────────────── */}
        <div className="bg-zinc-950 overflow-x-auto scrollbar-hide">
          <div className="container">
            <nav className="flex items-center h-9 whitespace-nowrap text-[12px] font-medium justify-between">

              {/* Service links left */}
              <div className="flex items-center h-full">
                {serviceLinks.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <Link
                      key={s.name}
                      href={s.href}
                      className={cn(
                        "h-full flex items-center gap-1.5 px-3 md:px-4 border-b-2 transition-colors shrink-0",
                        location === s.href
                          ? "border-blue-400 text-blue-300"
                          : "border-transparent text-zinc-400 hover:text-white hover:border-zinc-500"
                      )}
                    >
                      <Icon className="h-3 w-3 shrink-0" />
                      <span className={idx >= 2 ? "hidden sm:inline" : ""}>{s.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Right: delivery note */}
              <div className="hidden md:flex items-center gap-1.5 text-zinc-500 text-[11px] pr-1 shrink-0">
                <span className="text-zinc-600">🇰🇪</span>
                <span>Free delivery · Nairobi orders KES 50k+</span>
              </div>
            </nav>
          </div>
        </div>

      </header>
    </>
  );
}
