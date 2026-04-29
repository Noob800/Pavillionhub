import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, User, Phone, X, ChevronDown } from "lucide-react";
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
    <div className="bg-blue-700 text-white text-[12px] py-2 px-4 relative text-center font-medium tracking-wide">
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

const productCategories = [
  { name: "Laptops",     href: "/products?category=laptops" },
  { name: "Desktops",   href: "/products?category=desktops" },
  { name: "Accessories",href: "/products?category=accessories" },
  { name: "Components", href: "/products?category=components" },
  { name: "All Products", href: "/products" },
];

const serviceLinks = [
  { name: "Repairs",   href: "/services/repairs" },
  { name: "Upgrades",  href: "/services/upgrades" },
  { name: "Trade-In",  href: "/services/trade-in" },
  { name: "Business",  href: "/services/business" },
  { name: "Support",   href: "/support" },
];

export function Navbar() {
  const [location] = useLocation();
  const cartCount = useCartCount();

  const allNavLinks = [...productCategories, ...serviceLinks];

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        {/* ── Main header row ─────────────────────────────── */}
        <div className="border-b border-zinc-100 h-[68px]">
          <div className="container h-full flex items-center gap-4">

            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0 mr-2">
              <span className="text-[22px] font-extrabold tracking-tight leading-none text-zinc-900">
                PAVILLION<span className="text-blue-600">HUB</span>
              </span>
            </Link>

            {/* Search — takes all remaining space on desktop */}
            <div className="hidden md:flex flex-1">
              <AISearchBar />
            </div>

            {/* Right cluster */}
            <div className="flex items-center gap-1 ml-auto md:ml-0">

              {/* Phone — lg+ only */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors cursor-default">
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
                <SheetContent side="right" className="w-[300px] p-0">
                  <div className="p-5 border-b border-zinc-100 bg-blue-700">
                    <SheetTitle className="text-left text-[18px] font-extrabold text-white tracking-tight">
                      PAVILLION<span className="text-yellow-300">HUB</span>
                    </SheetTitle>
                  </div>
                  <div className="p-4 overflow-y-auto">
                    <div className="mb-5">
                      <AISearchBar />
                    </div>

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

                    <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 px-2 mb-2">Services</p>
                    <nav className="flex flex-col gap-0.5">
                      {serviceLinks.map((s) => (
                        <Link
                          key={s.name}
                          href={s.href}
                          className={cn(
                            "flex items-center px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors",
                            location === s.href
                              ? "bg-blue-50 text-blue-700"
                              : "hover:bg-zinc-50 text-blue-700"
                          )}
                        >
                          {s.name}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* ── Category / service bar ────────────────────── */}
        <div className="bg-blue-700 h-10 overflow-x-auto scrollbar-hide">
          <div className="container h-full">
            <nav className="flex items-center h-full whitespace-nowrap text-[13px] font-medium">

              {/* Product categories */}
              {productCategories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className={cn(
                    "h-full flex items-center px-3.5 border-b-2 transition-colors shrink-0",
                    location === cat.href
                      ? "border-white text-white font-semibold"
                      : "border-transparent text-blue-100 hover:text-white hover:border-blue-300"
                  )}
                >
                  {cat.name}
                </Link>
              ))}

              {/* Divider */}
              <div className="h-4 w-px bg-blue-500 mx-1 shrink-0" />

              {/* Service links — visually distinct */}
              {serviceLinks.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  className={cn(
                    "h-full flex items-center px-3.5 border-b-2 transition-colors shrink-0 font-semibold",
                    location === s.href
                      ? "border-yellow-300 text-yellow-300"
                      : "border-transparent text-yellow-200 hover:text-yellow-300 hover:border-yellow-400"
                  )}
                >
                  {s.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
