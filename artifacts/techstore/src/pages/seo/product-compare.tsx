import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { formatKES } from "@/lib/currency";
import { Product } from "@/components/products/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, XCircle, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const USD_RATE = 130;

function kes(usd: number) {
  return usd * USD_RATE;
}

const SPEC_LABELS: Record<string, string> = {
  processor: "Processor", cpu: "Processor", ram: "RAM",
  memory: "RAM", storage: "Storage", ssd: "Storage",
  gpu: "GPU", graphics: "GPU", display: "Display",
  screen: "Display", battery: "Battery", weight: "Weight",
  os: "Operating System", ports: "Ports", wifi: "Wi-Fi",
};

function parseSpecs(specsJson: string | null): Record<string, string> {
  if (!specsJson) return {};
  try { return JSON.parse(specsJson); } catch { return {}; }
}

function getAllSpecKeys(products: Product[]): string[] {
  const keys = new Set<string>();
  products.forEach(p => {
    const specs = parseSpecs(p.specs);
    Object.keys(specs).forEach(k => keys.add(k.toLowerCase()));
  });
  const ordered = Object.keys(SPEC_LABELS).filter(k => keys.has(k));
  const rest = [...keys].filter(k => !ordered.includes(k) && !ordered.includes(k)).slice(0, 6);
  return [...ordered, ...rest];
}

function SpecValue({ value }: { value: string | undefined }) {
  if (!value) return <Minus className="h-4 w-4 text-zinc-300 mx-auto" />;
  return <span className="text-[13px] text-zinc-700">{value}</span>;
}

function Verdict({ products }: { products: Product[] }) {
  const [a, b] = products;
  const priceA = kes(a.price);
  const priceB = kes(b.price);
  const cheaper = priceA < priceB ? a : b;
  const pricier = priceA < priceB ? b : a;
  const diff = Math.abs(priceA - priceB);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 my-8">
      <h2 className="text-lg font-bold text-zinc-900 mb-3">Our Verdict</h2>
      <p className="text-[14px] text-zinc-700 leading-relaxed mb-4">
        The <strong>{cheaper.name}</strong> is the more affordable option at{" "}
        <strong className="text-blue-700">{formatKES(priceA < priceB ? priceA : priceB)}</strong>,
        saving you <strong>{formatKES(diff)}</strong> compared to the {pricier.name}.
        If budget is your priority, the {cheaper.name} delivers excellent value.
        If performance and premium features matter more, the {pricier.name} justifies its price premium for power users.
      </p>
      <div className="flex flex-wrap gap-3">
        {products.map(p => (
          <Link key={p.id} href={`/products/${p.id}`}>
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer">
              <ShoppingCart className="h-3.5 w-3.5" /> Buy {p.brand} {p.name.split(" ").slice(-2).join(" ")}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function ProductComparePage() {
  const [, params] = useRoute("/compare/:slug1-vs-:slug2");
  const slug1 = params?.slug1 ?? "";
  const slug2 = params?.slug2 ?? "";

  const { data: allProducts, isLoading } = useQuery<Product[]>({
    queryKey: ["all-products-compare"],
    queryFn: () => apiFetch("/api/products"),
    staleTime: 60000,
  });

  const p1 = allProducts?.find(p => p.slug === slug1 || String(p.id) === slug1);
  const p2 = allProducts?.find(p => p.slug === slug2 || String(p.id) === slug2);

  const both = p1 && p2;
  const allKeys = both ? getAllSpecKeys([p1, p2]) : [];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="h-8 w-64 mb-4" />
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40" />)}
        </div>
      </div>
    );
  }

  if (!both) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-zinc-500 text-lg mb-4">Could not find both products to compare.</p>
        <Link href="/compare"><span className="text-blue-600 hover:underline cursor-pointer">← Back to Compare</span></Link>
      </div>
    );
  }

  const title = `${p1.name} vs ${p2.name} — Side-by-Side Comparison Kenya | Pavillion Hub`;
  const description = `Compare ${p1.name} vs ${p2.name} in Kenya. Specs, price in KES, and our recommendation. Which is better for you?`;

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        canonical={`/compare/${slug1}-vs-${slug2}`}
        breadcrumbs={[
          { name: "Pavillion Hub", url: "/" },
          { name: "Compare", url: "/compare" },
          { name: `${p1.name} vs ${p2.name}`, url: `/compare/${slug1}-vs-${slug2}` },
        ]}
      />

      <div className="bg-zinc-950 py-8">
        <div className="container mx-auto px-4">
          <BreadcrumbNav
            crumbs={[{ name: "Home", href: "/" }, { name: "Compare", href: "/compare" }, { name: `${p1.brand} vs ${p2.brand}` }]}
            light
            className="mb-4"
          />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {p1.name} <span className="text-zinc-500">vs</span> {p2.name}
          </h1>
          <p className="text-zinc-400 text-[14px] mt-2">Side-by-side comparison — Kenya prices in KES · Updated 2025</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">

        {/* Price row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-1 flex items-center">
            <span className="text-[12px] font-bold text-zinc-400 uppercase tracking-wide">Price</span>
          </div>
          {[p1, p2].map(p => (
            <div key={p.id} className="bg-white border border-blue-100 rounded-2xl p-4 text-center">
              <img src={p.imageUrl || ""} alt={p.name} className="w-24 h-24 object-contain mx-auto mb-3" />
              <p className="text-[13px] font-bold text-zinc-500 mb-1">{p.brand}</p>
              <p className="text-[14px] font-bold text-zinc-900 mb-2 leading-tight">{p.name}</p>
              <p className="text-xl font-extrabold text-blue-700">{formatKES(kes(p.price))}</p>
              {p.stockQty > 0 ? (
                <div className="flex items-center justify-center gap-1 text-emerald-600 text-[11px] mt-1">
                  <CheckCircle2 className="h-3 w-3" /> In Stock
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1 text-red-500 text-[11px] mt-1">
                  <XCircle className="h-3 w-3" /> Out of Stock
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Spec table */}
        <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden mb-6">
          <div className="grid grid-cols-3 bg-zinc-50 border-b border-zinc-200 px-4 py-3">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wide">Specification</span>
            <span className="text-[12px] font-bold text-zinc-700 text-center truncate">{p1.brand} {p1.name.split(" ")[0]}</span>
            <span className="text-[12px] font-bold text-zinc-700 text-center truncate">{p2.brand} {p2.name.split(" ")[0]}</span>
          </div>
          {allKeys.map((key, i) => {
            const label = SPEC_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
            const s1 = parseSpecs(p1.specs)[key] ?? parseSpecs(p1.specs)[Object.keys(parseSpecs(p1.specs) ?? {}).find(k => k.toLowerCase() === key) ?? ""];
            const s2 = parseSpecs(p2.specs)[key] ?? parseSpecs(p2.specs)[Object.keys(parseSpecs(p2.specs) ?? {}).find(k => k.toLowerCase() === key) ?? ""];
            return (
              <div key={key} className={cn("grid grid-cols-3 px-4 py-3 border-b border-zinc-100 last:border-0", i % 2 === 0 ? "bg-white" : "bg-zinc-50/50")}>
                <span className="text-[12px] font-semibold text-zinc-500">{label}</span>
                <div className="text-center"><SpecValue value={s1} /></div>
                <div className="text-center"><SpecValue value={s2} /></div>
              </div>
            );
          })}
          <div className="grid grid-cols-3 px-4 py-3 border-t border-zinc-200">
            <span className="text-[12px] font-semibold text-zinc-500">Stock</span>
            <div className="text-center text-[13px]">{p1.stockQty > 0 ? <span className="text-emerald-600 font-semibold">In Stock</span> : <span className="text-red-500 font-semibold">Out of Stock</span>}</div>
            <div className="text-center text-[13px]">{p2.stockQty > 0 ? <span className="text-emerald-600 font-semibold">In Stock</span> : <span className="text-red-500 font-semibold">Out of Stock</span>}</div>
          </div>
          <div className="grid grid-cols-3 px-4 py-3 bg-blue-50">
            <span className="text-[12px] font-semibold text-zinc-500">Price (KES)</span>
            <div className="text-center font-extrabold text-blue-700 text-[14px]">{formatKES(kes(p1.price))}</div>
            <div className="text-center font-extrabold text-blue-700 text-[14px]">{formatKES(kes(p2.price))}</div>
          </div>
        </div>

        <Verdict products={[p1, p2]} />

        <InternalLinks
          title="More Comparisons & Guides"
          links={[
            { href: "/compare", label: "Compare More Products", description: "Build your own comparison" },
            { href: "/laptops", label: "All Laptops in Kenya" },
            { href: "/collections/bestsellers", label: "Best-Selling Laptops" },
            { href: `/products/${p1.id}`, label: `View ${p1.brand} ${p1.name.split(" ")[0]}`, description: "Full details" },
            { href: `/products/${p2.id}`, label: `View ${p2.brand} ${p2.name.split(" ")[0]}`, description: "Full details" },
          ]}
        />
      </div>
    </>
  );
}
