import { useState, useEffect, useRef } from "react";
import { Search, Sparkles, X, Wrench, Zap, ArrowLeftRight, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

export function AISearchBar() {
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
  };

  const quickChips = [
    { label: "Laptop under KES 80k", q: "laptop under 80000" },
    { label: "Screen Repair", q: "screen repair" },
    { label: "Trade in MacBook", q: "trade in macbook" },
    { label: "Compare laptops", q: "compare laptops" },
    { label: "Business procurement", q: "business procurement" }
  ];

  return (
    <div ref={containerRef} className="relative flex-1 max-w-2xl mx-8">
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
          placeholder="Search laptops, book repairs, get a quote, trade in..."
          className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-10 text-sm placeholder:text-zinc-500"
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
            <div className="flex flex-wrap gap-2 mb-6">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => {
                    setQuery(chip.q);
                    handleSubmit();
                  }}
                  className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs rounded-full transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-3">Our Services</h3>
                <div className="space-y-1">
                  <button onClick={() => setLocation("/services/repairs")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors">
                    <Wrench className="h-4 w-4 text-emerald-600" />
                    <span>Expert Repairs</span>
                  </button>
                  <button onClick={() => setLocation("/services/upgrades")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors">
                    <Zap className="h-4 w-4 text-emerald-600" />
                    <span>SSD & RAM Upgrades</span>
                  </button>
                  <button onClick={() => setLocation("/services/trade-in")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors">
                    <ArrowLeftRight className="h-4 w-4 text-emerald-600" />
                    <span>Trade-In Program</span>
                  </button>
                  <button onClick={() => setLocation("/services/business")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors">
                    <Building2 className="h-4 w-4 text-emerald-600" />
                    <span>Business Solutions</span>
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-3">Popular Categories</h3>
                <div className="space-y-1">
                  <button onClick={() => setLocation("/products?category=laptops")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors text-left">
                    <span>High-Performance Laptops</span>
                  </button>
                  <button onClick={() => setLocation("/products?category=desktops")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors text-left">
                    <span>Office & Gaming Desktops</span>
                  </button>
                  <button onClick={() => setLocation("/products?category=accessories")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors text-left">
                    <span>Genuine Accessories</span>
                  </button>
                  <button onClick={() => setLocation("/deals")} className="flex items-center gap-3 w-full p-2 hover:bg-zinc-50 rounded-lg text-sm text-zinc-600 transition-colors text-left">
                    <span className="text-emerald-600 font-semibold">Today's Deals</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
