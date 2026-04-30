import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { apiFetch } from "@/lib/api";
import { Product } from "@/components/products/ProductCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SEOHead } from "./SEOHead";
import { BreadcrumbNav } from "./BreadcrumbNav";
import { FAQSection } from "./FAQSection";
import { InternalLinks } from "./InternalLinks";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { formatKES } from "@/lib/currency";
import { MrP } from "@/components/ai/MrP";

export interface SEOPageConfig {
  seo: {
    title: string;
    description: string;
    canonical: string;
    faqSchema?: Array<{ question: string; answer: string }>;
  };
  breadcrumbs: Array<{ name: string; href?: string }>;
  hero: {
    eyebrow?: string;
    title: string;
    titleHighlight?: string;
    description: string;
    cta?: { label: string; href: string };
    stats?: Array<{ value: string; label: string }>;
  };
  filter: {
    category?: string;
    tag?: string;
    maxPriceKES?: number;
    minPriceKES?: number;
    q?: string;
    limit?: number;
    sortBy?: string;
  };
  useCases?: Array<{
    icon: string;
    title: string;
    description: string;
    href?: string;
  }>;
  buyingGuide?: Array<{ step: string; title: string; body: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ href: string; label: string; description?: string; badge?: string }>;
  relatedLinksTitle?: string;
}

function useFilteredProducts(filter: SEOPageConfig["filter"]) {
  const USD_RATE = 130;
  const params = new URLSearchParams();
  if (filter.category) params.set("category", filter.category);
  if (filter.tag) params.set("tag", filter.tag);
  if (filter.q) params.set("q", filter.q);
  if (filter.maxPriceKES) params.set("maxPrice", String(Math.round(filter.maxPriceKES / USD_RATE)));
  if (filter.minPriceKES) params.set("minPrice", String(Math.round(filter.minPriceKES / USD_RATE)));
  if (filter.sortBy) params.set("sortBy", filter.sortBy);
  const qs = params.toString();

  return useQuery<Product[]>({
    queryKey: ["seo-products", qs],
    queryFn: () => apiFetch(`/api/products${qs ? `?${qs}` : ""}`),
    staleTime: 60000,
  });
}

function HeroSection({ hero, breadcrumbs }: { hero: SEOPageConfig["hero"]; breadcrumbs: SEOPageConfig["breadcrumbs"] }) {
  const bcs = [{ name: "Home", href: "/" }, ...breadcrumbs];
  return (
    <div className="relative bg-zinc-950 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/3 pointer-events-none" />
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <BreadcrumbNav crumbs={bcs.map(b => ({ name: b.name, href: b.href }))} light className="mb-5" />
        {hero.eyebrow && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold tracking-wider uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            {hero.eyebrow}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 max-w-2xl">
          {hero.title}
          {hero.titleHighlight && (
            <> <span className="text-blue-400">{hero.titleHighlight}</span></>
          )}
        </h1>
        <p className="text-base md:text-lg text-zinc-400 max-w-xl mb-6 leading-relaxed">{hero.description}</p>
        {hero.cta && (
          <Link href={hero.cta.href}>
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-[14px] transition-colors cursor-pointer">
              {hero.cta.label}
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        )}
        {hero.stats && (
          <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-zinc-800">
            {hero.stats.map((s, i) => (
              <div key={i}>
                <p className="text-2xl font-extrabold text-white">{s.value}</p>
                <p className="text-xs text-zinc-500 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function UseCasesSection({ useCases }: { useCases: NonNullable<SEOPageConfig["useCases"]> }) {
  return (
    <section className="py-12 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4">
        <h2 className="text-xl font-bold text-zinc-900 mb-6">Common Use Cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {useCases.map((uc, i) => (
            <div key={i} className={cn(
              "flex items-start gap-3 p-4 rounded-xl border transition-colors",
              uc.href ? "border-blue-100 hover:border-blue-400 cursor-pointer" : "border-zinc-100 bg-zinc-50"
            )}>
              <span className="text-2xl flex-shrink-0">{uc.icon}</span>
              <div>
                <p className="text-[14px] font-semibold text-zinc-900 mb-1">{uc.title}</p>
                <p className="text-[12px] text-zinc-500 leading-relaxed">{uc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuyingGuideSection({ guide }: { guide: NonNullable<SEOPageConfig["buyingGuide"]> }) {
  return (
    <section className="py-12 bg-zinc-50 border-b border-zinc-100">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-xl font-bold text-zinc-900 mb-7">Buying Guide</h2>
        <div className="space-y-5">
          {guide.map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-[12px] font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <div>
                <p className="text-[15px] font-semibold text-zinc-900 mb-1">{item.title}</p>
                <p className="text-[14px] text-zinc-600 leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SEOPageLayout({ config }: { config: SEOPageConfig }) {
  const { data: products, isLoading } = useFilteredProducts(config.filter);
  const limit = config.filter.limit ?? 12;
  const displayedProducts = products?.slice(0, limit) ?? [];

  const breadcrumbSchema = [
    { name: "Pavillion Hub", url: "/" },
    ...config.breadcrumbs.map(b => ({ name: b.name, url: b.href ?? "/" })),
  ];

  return (
    <>
      <SEOHead
        title={config.seo.title}
        description={config.seo.description}
        canonical={config.seo.canonical}
        breadcrumbs={breadcrumbSchema}
        faqSchema={config.seo.faqSchema ?? config.faqs}
      />

      <HeroSection hero={config.hero} breadcrumbs={config.breadcrumbs} />

      {/* Products */}
      <section className="py-10 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-zinc-900">
              {isLoading ? "Loading…" : `${displayedProducts.length} Products Available`}
            </h2>
            <Link href={`/products${config.filter.category ? `?category=${config.filter.category}` : ""}`}>
              <span className="text-[13px] font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-2xl" />
              ))}
            </div>
          ) : (
            <ProductGrid products={displayedProducts} />
          )}
        </div>
      </section>

      {config.useCases && <UseCasesSection useCases={config.useCases} />}
      {config.buyingGuide && <BuyingGuideSection guide={config.buyingGuide} />}
      {config.faqs && <FAQSection faqs={config.faqs} />}

      {config.relatedLinks && (
        <div className="bg-white border-t border-zinc-100">
          <InternalLinks
            title={config.relatedLinksTitle ?? "Explore More"}
            links={config.relatedLinks}
          />
        </div>
      )}
    </>
  );
}
