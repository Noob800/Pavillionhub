import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { apiFetch } from "@/lib/api";
import { Product } from "@/components/products/ProductCard";
import { Search, ExternalLink, CheckCircle2, AlertCircle, Globe, Link2, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const SEO_PAGES = [
  { path: "/laptops", title: "Laptops in Kenya", indexed: true, priority: "1.0" },
  { path: "/desktops", title: "Desktop Computers Kenya", indexed: true, priority: "0.9" },
  { path: "/accessories", title: "Tech Accessories", indexed: true, priority: "0.8" },
  { path: "/repairs-nairobi", title: "Laptop Repair Nairobi", indexed: true, priority: "0.9" },
  { path: "/it-upgrades", title: "RAM & SSD Upgrades", indexed: true, priority: "0.8" },
  { path: "/business-it", title: "Business IT Solutions", indexed: true, priority: "0.8" },
  { path: "/collections/gaming-laptops", title: "Gaming Laptops Kenya", indexed: true, priority: "0.8" },
  { path: "/collections/student-laptops", title: "Student Laptops Kenya", indexed: true, priority: "0.8" },
  { path: "/collections/business-laptops", title: "Business Laptops Kenya", indexed: true, priority: "0.7" },
  { path: "/collections/budget-laptops", title: "Budget Laptops Kenya", indexed: true, priority: "0.7" },
  { path: "/best/laptops-for-students-kenya", title: "Best Laptops for Students Kenya 2025", indexed: true, priority: "0.8" },
  { path: "/best/gaming-laptops-kenya", title: "Best Gaming Laptops Kenya 2025", indexed: true, priority: "0.8" },
  { path: "/best/laptops-under-50000", title: "Best Laptops Under KES 50,000", indexed: true, priority: "0.8" },
  { path: "/best/laptops-for-programming", title: "Best Laptops for Programming Kenya", indexed: true, priority: "0.7" },
  { path: "/best/business-laptops-kenya", title: "Best Business Laptops Kenya 2025", indexed: true, priority: "0.7" },
  { path: "/best/laptops-under-100000", title: "Best Laptops Under KES 100,000", indexed: true, priority: "0.7" },
];

function ScoreBar({ score, label }: { score: number; label: string }) {
  const color = score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-400" : "bg-red-400";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-zinc-100 rounded-full h-1.5">
        <div className={cn("h-1.5 rounded-full transition-all", color)} style={{ width: `${score}%` }} />
      </div>
      <span className="text-[11px] font-semibold text-zinc-500 w-8 text-right">{score}</span>
      <span className="text-[11px] text-zinc-400">{label}</span>
    </div>
  );
}

function seoScore(p: Product): { score: number; issues: string[] } {
  let score = 0;
  const issues: string[] = [];
  if (p.seoTitle) { score += 30; } else { issues.push("Missing SEO title"); }
  if (p.seoDescription) { score += 30; } else { issues.push("Missing meta description"); }
  if (p.slug) { score += 10; } else { issues.push("No URL slug"); }
  if (p.imageUrl) { score += 10; } else { issues.push("No product image"); }
  if (p.description && p.description.length > 100) { score += 10; } else { issues.push("Short description"); }
  if (p.specs) { score += 10; } else { issues.push("No specs (rich snippets)"); }
  return { score, issues };
}

export default function AdminSEOPage() {
  const { toast } = useToast();
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [seoForm, setSeoForm] = useState({ seoTitle: "", seoDescription: "", slug: "" });
  const [tab, setTab] = useState("pages");

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["admin-products"],
    queryFn: () => apiFetch("/api/products"),
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const updateMutation = useMutation({
    mutationFn: (data: { id: number; seoTitle: string; seoDescription: string; slug: string }) =>
      apiFetch(`/api/products/${data.id}`, {
        method: "PATCH",
        body: JSON.stringify({ seoTitle: data.seoTitle, seoDescription: data.seoDescription, slug: data.slug }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      toast({ title: "SEO updated", description: "Product metadata saved successfully." });
      setEditProduct(null);
    },
  });

  function openEdit(p: Product) {
    setEditProduct(p);
    setSeoForm({ seoTitle: p.seoTitle ?? "", seoDescription: p.seoDescription ?? "", slug: p.slug });
  }

  const missingCount = products.filter(p => !p.seoTitle || !p.seoDescription).length;

  return (
    <AdminLayout>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">SEO Manager</h1>
            <p className="text-sm text-zinc-400 mt-0.5">Manage metadata, indexing, and on-page SEO</p>
          </div>
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="outline">
              <Globe className="h-4 w-4 mr-1.5" /> View Sitemap
            </Button>
          </a>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-white rounded-lg border border-zinc-200 p-4">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">SEO Pages</p>
            <p className="text-2xl font-semibold text-zinc-900">{SEO_PAGES.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-zinc-200 p-4">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Products</p>
            <p className="text-2xl font-semibold text-zinc-900">{products.length}</p>
          </div>
          <div className={cn("rounded-lg border p-4", missingCount > 0 ? "bg-amber-50 border-amber-200" : "bg-white border-zinc-200")}>
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Missing Meta</p>
            <p className="text-2xl font-semibold text-zinc-900">{missingCount}</p>
          </div>
          <div className="bg-white rounded-lg border border-zinc-200 p-4">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Indexed Pages</p>
            <p className="text-2xl font-semibold text-zinc-900">{SEO_PAGES.filter(p => p.indexed).length}</p>
          </div>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-zinc-100">
            <TabsTrigger value="pages">SEO Pages</TabsTrigger>
            <TabsTrigger value="products">Product Meta</TabsTrigger>
            <TabsTrigger value="links">Internal Links</TabsTrigger>
          </TabsList>

          {/* SEO Pages tab */}
          <TabsContent value="pages" className="mt-4">
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50">
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-left">Page</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-left">Title</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-center">Priority</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-center">Indexed</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {SEO_PAGES.map((page, i) => (
                    <tr key={i} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50 transition-colors">
                      <td className="px-4 py-3">
                        <code className="text-[11px] font-mono bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-600">{page.path}</code>
                      </td>
                      <td className="px-4 py-3 text-[13px] text-zinc-700 max-w-xs truncate">{page.title}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-[12px] font-semibold text-zinc-600">{page.priority}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {page.indexed
                          ? <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" />
                          : <AlertCircle className="h-4 w-4 text-amber-400 mx-auto" />
                        }
                      </td>
                      <td className="px-4 py-3 text-right">
                        <a href={page.path} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="ghost" className="h-7 px-2">
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Product Meta tab */}
          <TabsContent value="products" className="mt-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Search products…"
                className="pl-9"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50">
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-left">Product</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-left">SEO Title</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-left">Meta Desc</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-center">Score</th>
                    <th className="text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3 text-right">Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(p => {
                    const { score, issues } = seoScore(p);
                    return (
                      <tr key={p.id} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50">
                        <td className="px-4 py-3 max-w-[200px]">
                          <p className="text-[13px] font-semibold text-zinc-900 truncate">{p.name}</p>
                          <p className="text-[11px] text-zinc-400">{p.brand}</p>
                        </td>
                        <td className="px-4 py-3 text-[12px] text-zinc-600 max-w-[180px]">
                          {p.seoTitle
                            ? <span className="truncate block">{p.seoTitle}</span>
                            : <span className="text-amber-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Missing</span>
                          }
                        </td>
                        <td className="px-4 py-3 text-[12px] text-zinc-600 max-w-[180px]">
                          {p.seoDescription
                            ? <span className="truncate block">{p.seoDescription.slice(0, 50)}…</span>
                            : <span className="text-amber-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Missing</span>
                          }
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={cn(
                            "text-[12px] font-bold px-2 py-0.5 rounded-full",
                            score >= 80 ? "bg-emerald-50 text-emerald-700" :
                            score >= 60 ? "bg-amber-50 text-amber-700" :
                            "bg-red-50 text-red-600"
                          )}>
                            {score}%
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => openEdit(p)}>
                            Edit SEO
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Internal Links tab */}
          <TabsContent value="links" className="mt-4">
            <div className="bg-white rounded-xl border border-zinc-200 p-5">
              <h3 className="text-[14px] font-semibold text-zinc-900 mb-4 flex items-center gap-2">
                <Link2 className="h-4 w-4 text-blue-600" /> SEO Link Architecture
              </h3>
              <div className="space-y-3 text-[13px] text-zinc-600">
                <div className="flex items-start gap-3 p-3 bg-zinc-50 rounded-lg">
                  <FileText className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Authority Pages → Collections</p>
                    <p>/laptops links to /collections/gaming, /collections/student, /collections/business, /collections/budget</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-zinc-50 rounded-lg">
                  <FileText className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Collections → Programmatic Pages</p>
                    <p>/collections/student links to /best/laptops-for-students-kenya, /best/laptops-under-50000</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-zinc-50 rounded-lg">
                  <FileText className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Product Pages → Comparisons</p>
                    <p>Each product detail page links to comparison pages and related use-case SEO pages</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-zinc-50 rounded-lg">
                  <FileText className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-zinc-900 mb-1">Service Pages → Products</p>
                    <p>/repairs-nairobi → /services/repairs → product pages → /compare → /collections</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* SEO Edit Dialog */}
      <Dialog open={!!editProduct} onOpenChange={() => setEditProduct(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="text-base font-semibold">Edit SEO — {editProduct?.name}</DialogTitle></DialogHeader>
          {editProduct && (
            <div className="space-y-4">
              <div className="space-y-1">
                <Label>SEO Title ({seoForm.seoTitle.length}/60 chars)</Label>
                <Input
                  value={seoForm.seoTitle}
                  onChange={e => setSeoForm(f => ({ ...f, seoTitle: e.target.value }))}
                  placeholder={`${editProduct.name} | Pavillion Hub Kenya`}
                  maxLength={70}
                />
                <p className={cn("text-[11px]", seoForm.seoTitle.length > 60 ? "text-amber-500" : "text-zinc-400")}>
                  Ideal: 50–60 characters
                </p>
              </div>
              <div className="space-y-1">
                <Label>Meta Description ({seoForm.seoDescription.length}/160 chars)</Label>
                <Textarea
                  value={seoForm.seoDescription}
                  onChange={e => setSeoForm(f => ({ ...f, seoDescription: e.target.value }))}
                  placeholder={`Buy ${editProduct.name} in Kenya. KES pricing, 1-year warranty, free delivery in Nairobi.`}
                  rows={3}
                  maxLength={180}
                />
                <p className={cn("text-[11px]", seoForm.seoDescription.length > 160 ? "text-amber-500" : "text-zinc-400")}>
                  Ideal: 120–160 characters
                </p>
              </div>
              <div className="space-y-1">
                <Label>URL Slug</Label>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-zinc-400 font-mono">/products/</span>
                  <Input
                    value={seoForm.slug}
                    onChange={e => setSeoForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") }))}
                    className="font-mono text-[13px]"
                  />
                </div>
              </div>

              {/* Live preview */}
              <div className="bg-zinc-50 rounded-lg p-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Google Preview</p>
                <p className="text-blue-700 text-[14px] font-semibold leading-tight truncate">
                  {seoForm.seoTitle || editProduct.name + " | Pavillion Hub"}
                </p>
                <p className="text-green-700 text-[11px] mt-0.5">pavillionhub.co.ke/products/{seoForm.slug || editProduct.slug}</p>
                <p className="text-zinc-600 text-[12px] mt-1 line-clamp-2 leading-relaxed">
                  {seoForm.seoDescription || "No meta description — set one to improve click-through rate."}
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                  onClick={() => updateMutation.mutate({ id: editProduct.id, ...seoForm })}
                  disabled={updateMutation.isPending}
                >
                  {updateMutation.isPending ? "Saving…" : "Save SEO"}
                </Button>
                <Button variant="outline" onClick={() => setEditProduct(null)}>Cancel</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
