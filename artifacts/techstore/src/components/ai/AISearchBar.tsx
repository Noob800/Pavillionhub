import { useState, useEffect, useRef } from "react";
import { Search, Sparkles, Wrench, Zap, ArrowLeftRight, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface AISearchBarProps {
  onSearch?: () => void;
  placeholder?: string;
  className?: string;
}

export function AISearchBar({ onSearch, placeholder, className }: AISearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = query.toLowerCase();
    if (q.includes("repair") || q.includes("fix") || q.includes("broken")) {
      setLocation(`/services/repairs?q=${encodeURIComponent(query)}`);
    } else if (q.includes("trade-in") || q.includes("sell")) {
      setLocation("/services/trade-in");
    } else if (q.includes("compare") || q.includes("vs")) {
      setLocation(`/compare?q=${encodeURIComponent(query)}`);
    } else if (q.includes("upgrade")) {
      setLocation("/services/upgrades");
    } else if (q.includes("business") || q.includes("procurement") || q.includes("quote")) {
      setLocation("/services/business");
    } else {
      setLocation(`/products?q=${encodeURIComponent(query)}`);
    }
    setIsFocused(false);
    onSearch?.();
  };

  const quickChips = [
    { label: "Laptop under KES 80k", q: "laptop under 80000" },
    { label: "Screen Repair", q: "screen repair" },
    { label: "Trade in MacBook", q: "trade in macbook" },
    { label: "Compare laptops", q: "compare laptops" },
    { label: "Business procurement", q: "business procurement" },
  ];

  return (
    <div ref={containerRef} className={cn("relative flex-1", className)}>
      <form
        onSubmit={handleSubmit}
        className={cn(
          "relative flex items-center transition-all duration-200 rounded-full overflow-hidden bg-zinc-100",
          isFocused ? "bg-white border border-blue-400 shadow-sm ring-1 ring-blue-400/20" : "border border-transparent"
        )}
      >
        <div className="pl-4 text-blue-600">
          <Sparkles className="h-4 w-4" />
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder ?? "Search laptops, book repairs, get a quote, trade in..."}
          className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-10 text-sm placeholder:text-zinc-500 text-zinc-900"
        />
        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full h-8 w-8 p-0 mr-1 flex-shrink-0"
        >
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-zinc-200 rounded-2xl shadow-xl overflow-hidden z-[60] animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-4">
            <div className="flex flex-wrap gap-2 mb-5">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => { setQuery(chip.q); handleSubmit(); }}
                  className="px-3 py-1.5 bg-zinc-100 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 text-xs rounded-full transition-colors font-medium"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-3">Our Services</h3>
                <div className="space-y-0.5">
                  {[
                    { icon: Wrench, label: "Expert Repairs", href: "/services/repairs" },
                    { icon: Zap, label: "SSD & RAM Upgrades", href: "/services/upgrades" },
                    { icon: ArrowLeftRight, label: "Trade-In Program", href: "/services/trade-in" },
                    { icon: Building2, label: "Business Solutions", href: "/services/business" },
                  ].map(({ icon: Icon, label, href }) => (
                    <button
                      key={label}
                      onClick={() => { setLocation(href); setIsFocused(false); onSearch?.(); }}
                      className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-700 transition-colors"
                    >
                      <Icon className="h-4 w-4 text-blue-600" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-3">Popular Categories</h3>
                <div className="space-y-0.5">
                  {[
                    { label: "High-Performance Laptops", href: "/products?category=laptops" },
                    { label: "Office & Gaming Desktops", href: "/products?category=desktops" },
                    { label: "Genuine Accessories", href: "/products?category=accessories" },
                    { label: "🔥 Today's Deals", href: "/deals", accent: true },
                  ].map(({ label, href, accent }) => (
                    <button
                      key={label}
                      onClick={() => { setLocation(href); setIsFocused(false); onSearch?.(); }}
                      className={cn(
                        "flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm transition-colors text-left",
                        accent ? "text-blue-600 font-semibold" : "text-zinc-700"
                      )}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
