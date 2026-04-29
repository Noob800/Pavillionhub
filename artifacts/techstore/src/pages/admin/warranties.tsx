import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck, Plus, Search, AlertTriangle, CheckCircle2, Phone } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function formatKES(v?: number | null) { if (!v) return "—"; return `KES ${v.toLocaleString()}`; }

export default function WarrantiesPage() {
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const EMPTY = { customerName: "", customerPhone: "", productName: "", serialNumber: "", saleType: "product", purchaseDate: "", warrantyDays: "365", purchaseAmount: "", notes: "" };
  const [form, setForm] = useState(EMPTY);

  const { data, isLoading } = useQuery({
    queryKey: ["warranties", statusFilter, search],
    queryFn: () => {
      const p = new URLSearchParams();
      if (statusFilter) p.set("status", statusFilter);
      if (search) p.set("q", search);
      return apiFetch<any>(`/warranties?${p}`);
    },
  });

  const createMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/warranties", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Warranty registered"); qc.invalidateQueries({ queryKey: ["warranties"] }); setShowAdd(false); setForm(EMPTY); },
    onError: () => toast.error("Failed"),
  });

  const warranties: any[] = data?.warranties ?? [];
  const expiringSoon = warranties.filter(w => w.daysRemaining > 0 && w.daysRemaining <= 30).length;
  const expired = warranties.filter(w => w.isExpired).length;
  const active = warranties.filter(w => !w.isExpired && w.status === "active").length;

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-blue-600" /> Warranties
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">Track product and repair warranties</p>
          </div>
          <Button onClick={() => setShowAdd(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="h-4 w-4 mr-2" /> Register Warranty
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 flex-shrink-0" />
            <div><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Active</p><p className="text-2xl font-extrabold text-zinc-900">{active}</p></div>
          </div>
          <div className="bg-white rounded-xl border border-yellow-200 p-4 flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-yellow-500 flex-shrink-0" />
            <div><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Expiring ≤30d</p><p className="text-2xl font-extrabold text-zinc-900">{expiringSoon}</p></div>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-4 flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-400 flex-shrink-0" />
            <div><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Expired</p><p className="text-2xl font-extrabold text-zinc-900">{expired}</p></div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap items-center">
          {["", "active", "expired", "claimed"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-colors",
                statusFilter === s ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400")}>
              {s === "" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <Input placeholder="Search warranties…" className="pl-9 w-56" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50">
                {["Warranty #", "Customer", "Product", "Purchase Date", "Expiry", "Days Left", "Status"].map(h => (
                  <TableHead key={h} className="font-bold text-zinc-700">{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? Array(4).fill(0).map((_, i) => (
                <TableRow key={i}><TableCell colSpan={7}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>
              )) : warranties.length === 0 ? (
                <TableRow><TableCell colSpan={7} className="text-center py-12 text-zinc-400 text-sm">No warranties registered</TableCell></TableRow>
              ) : warranties.map(w => (
                <TableRow key={w.id} className="hover:bg-zinc-50">
                  <TableCell><span className="font-mono text-[12px] font-bold text-blue-600">{w.warrantyNumber}</span></TableCell>
                  <TableCell>
                    <p className="font-semibold text-zinc-900 text-[13px]">{w.customerName}</p>
                    <p className="text-zinc-500 text-[11px] flex items-center gap-1"><Phone className="h-3 w-3" />{w.customerPhone}</p>
                  </TableCell>
                  <TableCell>
                    <p className="font-semibold text-zinc-900 text-[13px]">{w.productName}</p>
                    {w.serialNumber && <p className="text-zinc-500 text-[11px] font-mono">{w.serialNumber}</p>}
                  </TableCell>
                  <TableCell className="text-[12px] text-zinc-600">{new Date(w.purchaseDate).toLocaleDateString("en-KE")}</TableCell>
                  <TableCell className="text-[12px] text-zinc-600">{new Date(w.expiryDate).toLocaleDateString("en-KE")}</TableCell>
                  <TableCell>
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold",
                      w.isExpired ? "bg-red-50 text-red-600" :
                      w.daysRemaining <= 30 ? "bg-yellow-50 text-yellow-700" :
                      "bg-emerald-50 text-emerald-700")}>
                      {w.isExpired ? "Expired" : `${w.daysRemaining}d`}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize",
                      w.status === "active" && !w.isExpired ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-600")}>
                      {w.isExpired ? "expired" : w.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Warranty */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-blue-600" /> Register Warranty</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1"><Label>Customer Name *</Label><Input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} /></div>
            <div className="space-y-1"><Label>Phone *</Label><Input value={form.customerPhone} onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))} placeholder="07XX XXX XXX" /></div>
            <div className="space-y-1 col-span-2"><Label>Product Name *</Label><Input value={form.productName} onChange={e => setForm(f => ({ ...f, productName: e.target.value }))} placeholder="Dell XPS 15, MacBook Pro M3…" /></div>
            <div className="space-y-1"><Label>Serial Number</Label><Input value={form.serialNumber} onChange={e => setForm(f => ({ ...f, serialNumber: e.target.value }))} /></div>
            <div className="space-y-1"><Label>Warranty (days) *</Label><Input type="number" value={form.warrantyDays} onChange={e => setForm(f => ({ ...f, warrantyDays: e.target.value }))} placeholder="365" /></div>
            <div className="space-y-1"><Label>Purchase Date *</Label><Input type="date" value={form.purchaseDate} onChange={e => setForm(f => ({ ...f, purchaseDate: e.target.value }))} /></div>
            <div className="space-y-1"><Label>Purchase Amount (KES)</Label><Input type="number" value={form.purchaseAmount} onChange={e => setForm(f => ({ ...f, purchaseAmount: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={!form.customerName || !form.customerPhone || !form.productName || !form.purchaseDate || !form.warrantyDays || createMutation.isPending}
              onClick={() => {
                const purchaseDate = new Date(form.purchaseDate);
                const expiryDate = new Date(purchaseDate);
                expiryDate.setDate(expiryDate.getDate() + parseInt(form.warrantyDays));
                createMutation.mutate({
                  customerName: form.customerName, customerPhone: form.customerPhone,
                  productName: form.productName, serialNumber: form.serialNumber || null,
                  saleType: form.saleType, purchaseDate: purchaseDate.toISOString(), expiryDate: expiryDate.toISOString(),
                  purchaseAmount: form.purchaseAmount ? parseFloat(form.purchaseAmount) : null, notes: form.notes || null,
                });
              }}>
              {createMutation.isPending ? "Registering…" : "Register Warranty"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
