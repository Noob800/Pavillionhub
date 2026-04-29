import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, User, Phone, X, Wrench, Zap, ArrowLeftRight, Building2, Headphones } from "lucide-react";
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
    if (!dismissed) {
      setIsVisible(true);
    }
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("announcement-dismissed", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="bg-blue-700 text-white text-[13px] py-2 px-4 relative text-center font-medium">
      <span>🇰🇪 Free Delivery within Nairobi for Orders Over KES 50,000 — Shop Now →</span>
      <button 
        onClick={dismiss}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-80 transition-opacity"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function Navbar() {
  const [location, setLocation] = useLocation();
  const cartCount = useCartCount();

  const categories = [
    { name: "Laptops", href: "/products?category=laptops" },
    { name: "Desktops", href: "/products?category=desktops" },
    { name: "Accessories", href: "/products?category=accessories" },
    { name: "Components", href: "/products?category=components" },
    { name: "Repairs 🔧", href: "/services/repairs", special: true },
    { name: "Upgrades ⚡", href: "/services/upgrades", special: true },
    { name: "Trade-In ↕", href: "/services/trade-in", special: true },
    { name: "Business 🏢", href: "/services/business" },
    { name: "Support", href: "/support" },
  ];

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 w-full bg-white">
        {/* Main Header */}
        <div className="border-b border-zinc-200 h-16">
          <div className="container h-full flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <span className="text-xl font-bold tracking-tight text-black">
                PAVILLION<span className="text-emerald-600 font-black">HUB</span>
              </span>
            </Link>

            {/* AI Search Bar */}
            <div className="hidden md:flex flex-1 justify-center">
              <AISearchBar />
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden lg:flex items-center gap-2 mr-2">
                <div className="bg-zinc-100 p-2 rounded-full">
                  <Phone className="h-4 w-4 text-zinc-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase leading-none">Call Us</span>
                  <span className="text-xs font-bold text-zinc-900 leading-tight">0700 123 456</span>
                </div>
              </div>

              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative hover:bg-zinc-100 rounded-full">
                  <ShoppingCart className="h-5 w-5 text-zinc-700" />
                  {cartCount > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                  <span className="sr-only">Cart</span>
                </Button>
              </Link>

              <Link href="/admin">
                <Button variant="ghost" size="icon" className="hover:bg-zinc-100 rounded-full">
                  <User className="h-5 w-5 text-zinc-700" />
                  <span className="sr-only">Account</span>
                </Button>
              </Link>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden hover:bg-zinc-100 rounded-full">
                    <Menu className="h-5 w-5 text-zinc-700" />
                    <span className="sr-only">Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0 border-l-zinc-200">
                  <div className="p-6 border-b border-zinc-100">
                    <SheetTitle className="text-left text-xl font-bold">Menu</SheetTitle>
                  </div>
                  <div className="p-4">
                    <div className="mb-6">
                      <AISearchBar />
                    </div>
                    <nav className="flex flex-col gap-1">
                      {categories.map((cat) => (
                        <Link 
                          key={cat.name} 
                          href={cat.href}
                          onClick={() => setLocation(cat.href)}
                          className={cn(
                            "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                            location === cat.href ? "bg-emerald-50 text-emerald-700" : "hover:bg-zinc-50 text-zinc-700",
                            cat.special && "text-emerald-600 font-bold"
                          )}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Category Bar */}
        <div className="bg-zinc-950 text-white h-10 overflow-x-auto scrollbar-hide">
          <div className="container h-full">
            <nav className="flex items-center h-full gap-8 text-[13px] font-medium whitespace-nowrap">
              {categories.map((cat) => (
                <Link 
                  key={cat.name}
                  href={cat.href}
                  className={cn(
                    "h-full flex items-center px-1 border-b-2 transition-colors",
                    location === cat.href 
                      ? "border-emerald-500 text-emerald-500" 
                      : "border-transparent text-zinc-300 hover:text-white hover:border-zinc-700",
                    cat.special && "text-emerald-400 font-bold"
                  )}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
