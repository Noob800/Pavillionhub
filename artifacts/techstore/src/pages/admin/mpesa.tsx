import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Smartphone, Plus, Search, CheckCircle2, Clock, RefreshCw, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function formatKES(v: number) {
  return `KES ${v.toLocaleString()}`;
}

export default function MpesaPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [reconcileTarget, setReconcileTarget] = useState<any>(null);
  const [form, setForm] = useState({ mpesaRef: "", transactionDate: "", amount: "", phoneNumber: "", accountName: "", transactionType: "paybill" });
  const [reconcileForm, setReconcileForm] = useState({ linkedOrderId: "", linkedRepairId: "", reconciledBy: "Admin" });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["mpesa", statusFilter, search],
    queryFn: () => {
      const p = new URLSearchParams();
      if (statusFilter) p.set("status", statusFilter);
      if (search) p.set("q", search);
      return apiFetch<any>(`/mpesa?${p}`);
    },
    refetchInterval: 60000,
  });

  const addMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/mpesa", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Transaction recorded"); qc.invalidateQueries({ queryKey: ["mpesa"] }); setShowAdd(false); },
    onError: () => toast.error("Failed to record transaction"),
  });

  const reconcileMutation = useMutation({
    mutationFn: ({ id, ...body }: any) => apiFetch(`/mpesa/${id}/reconcile`, { method: "PATCH", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Transaction matched"); qc.invalidateQueries({ queryKey: ["mpesa"] }); setReconcileTarget(null); },
    onError: () => toast.error("Reconciliation failed"),
  });

  const transactions: any[] = data?.transactions ?? [];
  const summary = data?.summary ?? { total: 0, count: 0, matched: 0, unmatched: 0 };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <Smartphone className="h-6 w-6 text-green-600" /> M-Pesa Transactions
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">Record and reconcile M-Pesa payments</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => refetch()}><RefreshCw className="h-4 w-4" /></Button>
            <Button onClick={() => setShowAdd(true)} className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="h-4 w-4 mr-2" /> Record M-Pesa
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Received", value: formatKES(summary.total), icon: TrendingUp, color: "text-green-600" },
            { label: "Transactions", value: summary.count, icon: Smartphone, color: "text-blue-600" },
            { label: "Matched", value: summary.matched, icon: CheckCircle2, color: "text-emerald-600" },
            { label: "Unmatched", value: summary.unmatched, icon: Clock, color: "text-orange-600" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-zinc-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">{s.label}</p>
                <s.icon className={cn("h-4 w-4", s.color)} />
              </div>
              <p className="text-xl font-extrabold text-zinc-900">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          {["", "unmatched", "matched"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-colors",
                statusFilter === s ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400")}>
              {s === "" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <Input placeholder="Search M-Pesa ref…" className="pl-9 w-56" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50">
                <TableHead className="font-bold text-zinc-700">M-Pesa Ref</TableHead>
                <TableHead className="font-bold text-zinc-700">Date</TableHead>
                <TableHead className="font-bold text-zinc-700">Amount</TableHead>
                <TableHead className="font-bold text-zinc-700">Phone</TableHead>
                <TableHead className="font-bold text-zinc-700">Name</TableHead>
                <TableHead className="font-bold text-zinc-700">Type</TableHead>
                <TableHead className="font-bold text-zinc-700">Status</TableHead>
                <TableHead className="font-bold text-zinc-700">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? Array(5).fill(0).map((_, i) => (
                <TableRow key={i}><TableCell colSpan={8}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>
              )) : transactions.length === 0 ? (
                <TableRow><TableCell colSpan={8} className="text-center py-12 text-zinc-400 text-sm">No M-Pesa transactions yet</TableCell></TableRow>
              ) : transactions.map(t => (
                <TableRow key={t.id} className="hover:bg-zinc-50">
                  <TableCell><span className="font-mono text-[12px] font-bold text-green-700">{t.mpesaRef}</span></TableCell>
                  <TableCell className="text-[12px] text-zinc-600">{new Date(t.transactionDate).toLocaleString("en-KE", { dateStyle: "short", timeStyle: "short" })}</TableCell>
                  <TableCell className="font-extrabold text-zinc-900">{formatKES(t.amount)}</TableCell>
                  <TableCell className="text-[13px] text-zinc-700">{t.phoneNumber}</TableCell>
                  <TableCell className="text-[13px] text-zinc-700">{t.accountName ?? "—"}</TableCell>
                  <TableCell>
                    <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 rounded-full text-[11px] font-semibold">{t.transactionType}</span>
                  </TableCell>
                  <TableCell>
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold", t.status === "matched" ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700")}>
                      {t.status === "matched" ? "✓ Matched" : "⚠ Unmatched"}
                    </span>
                  </TableCell>
                  <TableCell>
                    {t.status === "unmatched" && (
                      <Button size="sm" variant="outline" className="h-7 text-[11px] border-green-200 text-green-700 hover:bg-green-50" onClick={() => setReconcileTarget(t)}>
                        Match
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add M-Pesa Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><Smartphone className="h-5 w-5 text-green-600" /> Record M-Pesa Payment</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>M-Pesa Reference *</Label><Input value={form.mpesaRef} onChange={e => setForm(f => ({ ...f, mpesaRef: e.target.value }))} placeholder="QHE7XXXXXXX" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Amount (KES) *</Label><Input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="5000" /></div>
              <div className="space-y-1"><Label>Transaction Date *</Label><Input type="datetime-local" value={form.transactionDate} onChange={e => setForm(f => ({ ...f, transactionDate: e.target.value }))} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Phone Number *</Label><Input value={form.phoneNumber} onChange={e => setForm(f => ({ ...f, phoneNumber: e.target.value }))} placeholder="0712345678" /></div>
              <div className="space-y-1"><Label>Account Name</Label><Input value={form.accountName} onChange={e => setForm(f => ({ ...f, accountName: e.target.value }))} placeholder="JOHN MWANGI" /></div>
            </div>
            <div className="space-y-1">
              <Label>Transaction Type</Label>
              <select className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm" value={form.transactionType} onChange={e => setForm(f => ({ ...f, transactionType: e.target.value }))}>
                <option value="paybill">Paybill</option>
                <option value="till">Till Number</option>
                <option value="send_money">Send Money</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" disabled={!form.mpesaRef || !form.amount || !form.phoneNumber || !form.transactionDate || addMutation.isPending}
              onClick={() => addMutation.mutate({ ...form, amount: parseFloat(form.amount), transactionDate: new Date(form.transactionDate).toISOString() })}>
              {addMutation.isPending ? "Recording…" : "Record Transaction"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reconcile Dialog */}
      <Dialog open={!!reconcileTarget} onOpenChange={() => setReconcileTarget(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold">Match Transaction</DialogTitle></DialogHeader>
          {reconcileTarget && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="font-mono text-sm font-bold text-green-800">{reconcileTarget.mpesaRef}</p>
                <p className="text-2xl font-extrabold text-green-700 mt-1">{formatKES(reconcileTarget.amount)}</p>
                <p className="text-sm text-green-600">{reconcileTarget.phoneNumber} · {reconcileTarget.accountName}</p>
              </div>
              <p className="text-[13px] text-zinc-600">Link this payment to an existing order or repair job:</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1"><Label>Order ID</Label><Input type="number" value={reconcileForm.linkedOrderId} onChange={e => setReconcileForm(f => ({ ...f, linkedOrderId: e.target.value }))} placeholder="123" /></div>
                <div className="space-y-1"><Label>Repair ID</Label><Input type="number" value={reconcileForm.linkedRepairId} onChange={e => setReconcileForm(f => ({ ...f, linkedRepairId: e.target.value }))} placeholder="456" /></div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setReconcileTarget(null)}>Cancel</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" disabled={reconcileMutation.isPending}
              onClick={() => reconcileMutation.mutate({ id: reconcileTarget.id, linkedOrderId: reconcileForm.linkedOrderId ? parseInt(reconcileForm.linkedOrderId) : null, linkedRepairId: reconcileForm.linkedRepairId ? parseInt(reconcileForm.linkedRepairId) : null, reconciledBy: reconcileForm.reconciledBy })}>
              {reconcileMutation.isPending ? "Matching…" : "Confirm Match"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
