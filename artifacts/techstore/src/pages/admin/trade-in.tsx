import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeftRight, Plus, Phone, Edit, Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const CONDITION_COLORS: Record<string, string> = {
  excellent: "bg-emerald-50 text-emerald-700",
  good:      "bg-blue-50 text-blue-700",
  fair:      "bg-yellow-50 text-yellow-700",
  poor:      "bg-red-50 text-red-700",
};

const STATUS_COLORS: Record<string, string> = {
  assessment: "bg-zinc-100 text-zinc-600",
  offered:    "bg-blue-50 text-blue-700",
  accepted:   "bg-emerald-50 text-emerald-700",
  completed:  "bg-green-50 text-green-700",
  rejected:   "bg-red-50 text-red-700",
};

function formatKES(v?: number | null) {
  if (!v) return "—";
  return `KES ${v.toLocaleString()}`;
}

export default function TradeInPage() {
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("");

  const EMPTY_FORM = {
    customerName: "", customerPhone: "", customerEmail: "",
    deviceType: "Laptop", deviceBrand: "", deviceModel: "", condition: "good",
    conditionNotes: "", storageGb: "", ramGb: "", serialNumber: "",
    offeredValue: "", notes: "",
  };
  const [form, setForm] = useState(EMPTY_FORM);

  const { data, isLoading } = useQuery({
    queryKey: ["trade-ins", statusFilter],
    queryFn: () => {
      const p = new URLSearchParams();
      if (statusFilter) p.set("status", statusFilter);
      return apiFetch<any>(`/trade-ins?${p}`);
    },
  });

  const createMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/trade-ins", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Trade-in recorded"); qc.invalidateQueries({ queryKey: ["trade-ins"] }); setShowAdd(false); setForm(EMPTY_FORM); },
    onError: () => toast.error("Failed to record"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, ...body }: any) => apiFetch(`/trade-ins/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Updated"); qc.invalidateQueries({ queryKey: ["trade-ins"] }); setEditItem(null); },
    onError: () => toast.error("Update failed"),
  });

  const items: any[] = data?.tradeIns ?? [];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <ArrowLeftRight className="h-6 w-6 text-blue-600" /> Trade-In Programme
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">{items.length} devices · Device assessment and valuation</p>
          </div>
          <Button onClick={() => setShowAdd(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="h-4 w-4 mr-2" /> New Trade-In
          </Button>
        </div>

        {/* Status filters */}
        <div className="flex gap-2 flex-wrap">
          {["", "assessment", "offered", "accepted", "completed", "rejected"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-colors",
                statusFilter === s ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400")}>
              {s === "" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)} ({s === "" ? items.length : items.filter(i => i.status === s).length})
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50">
                <TableHead className="font-bold text-zinc-700">Ref #</TableHead>
                <TableHead className="font-bold text-zinc-700">Customer</TableHead>
                <TableHead className="font-bold text-zinc-700">Device</TableHead>
                <TableHead className="font-bold text-zinc-700">Condition</TableHead>
                <TableHead className="font-bold text-zinc-700">Offered</TableHead>
                <TableHead className="font-bold text-zinc-700">Status</TableHead>
                <TableHead className="font-bold text-zinc-700">Date</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? Array(4).fill(0).map((_, i) => (
                <TableRow key={i}><TableCell colSpan={8}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>
              )) : items.length === 0 ? (
                <TableRow><TableCell colSpan={8} className="text-center py-12 text-zinc-400 text-sm">No trade-ins yet</TableCell></TableRow>
              ) : items.map(item => (
                <TableRow key={item.id} className="hover:bg-zinc-50">
                  <TableCell className="font-mono text-[12px] font-semibold text-blue-600">{item.tradeInNumber}</TableCell>
                  <TableCell>
                    <div className="font-semibold text-zinc-900 text-[13px]">{item.customerName}</div>
                    <div className="text-zinc-500 text-[11px] flex items-center gap-1"><Phone className="h-3 w-3" />{item.customerPhone}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold text-zinc-900 text-[13px]">{item.deviceBrand} {item.deviceModel}</div>
                    <div className="text-zinc-500 text-[11px]">{item.deviceType}{item.storageGb ? ` · ${item.storageGb}GB` : ""}{item.ramGb ? ` · ${item.ramGb}GB RAM` : ""}</div>
                  </TableCell>
                  <TableCell>
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize", CONDITION_COLORS[item.condition] ?? "bg-zinc-100 text-zinc-600")}>
                      {item.condition}
                    </span>
                  </TableCell>
                  <TableCell className="font-bold text-zinc-900">{formatKES(item.offeredValue)}</TableCell>
                  <TableCell>
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize", STATUS_COLORS[item.status] ?? "bg-zinc-100 text-zinc-600")}>
                      {item.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-[12px] text-zinc-500">{new Date(item.createdAt).toLocaleDateString("en-KE")}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => setEditItem(item)}>
                      <Edit className="h-3 w-3 mr-1" /> Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><ArrowLeftRight className="h-5 w-5 text-blue-600" /> New Trade-In Intake</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 border-b pb-2">Customer</p></div>
            <div className="space-y-1"><Label>Name *</Label><Input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} /></div>
            <div className="space-y-1"><Label>Phone *</Label><Input value={form.customerPhone} onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))} placeholder="07XX XXX XXX" /></div>
            <div className="col-span-2 space-y-1"><Label>Email</Label><Input value={form.customerEmail} onChange={e => setForm(f => ({ ...f, customerEmail: e.target.value }))} /></div>
            <div className="col-span-2 mt-2"><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 border-b pb-2">Device</p></div>
            <div className="space-y-1">
              <Label>Type</Label>
              <Select value={form.deviceType} onValueChange={v => setForm(f => ({ ...f, deviceType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["Laptop", "Phone", "Tablet", "Desktop"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Brand *</Label><Input value={form.deviceBrand} onChange={e => setForm(f => ({ ...f, deviceBrand: e.target.value }))} placeholder="Apple, Dell…" /></div>
            <div className="space-y-1"><Label>Model *</Label><Input value={form.deviceModel} onChange={e => setForm(f => ({ ...f, deviceModel: e.target.value }))} placeholder="MacBook Pro M1, XPS 15…" /></div>
            <div className="space-y-1">
              <Label>Condition</Label>
              <Select value={form.condition} onValueChange={v => setForm(f => ({ ...f, condition: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["excellent", "good", "fair", "poor"].map(c => <SelectItem key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Storage (GB)</Label><Input type="number" value={form.storageGb} onChange={e => setForm(f => ({ ...f, storageGb: e.target.value }))} placeholder="512" /></div>
            <div className="space-y-1"><Label>RAM (GB)</Label><Input type="number" value={form.ramGb} onChange={e => setForm(f => ({ ...f, ramGb: e.target.value }))} placeholder="16" /></div>
            <div className="col-span-2 space-y-1"><Label>Condition Notes</Label><Textarea value={form.conditionNotes} onChange={e => setForm(f => ({ ...f, conditionNotes: e.target.value }))} placeholder="Screen scratches, battery health, etc." rows={2} /></div>
            <div className="space-y-1"><Label>Offered Value (KES)</Label><Input type="number" value={form.offeredValue} onChange={e => setForm(f => ({ ...f, offeredValue: e.target.value }))} placeholder="25000" /></div>
            <div className="space-y-1"><Label>Notes</Label><Input value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={!form.customerName || !form.customerPhone || !form.deviceBrand || !form.deviceModel || createMutation.isPending}
              onClick={() => createMutation.mutate({ ...form, storageGb: form.storageGb ? parseInt(form.storageGb) : null, ramGb: form.ramGb ? parseInt(form.ramGb) : null, offeredValue: form.offeredValue ? parseFloat(form.offeredValue) : null })}>
              {createMutation.isPending ? "Recording…" : "Record Trade-In"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editItem} onOpenChange={() => setEditItem(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold">Update Trade-In — {editItem?.tradeInNumber}</DialogTitle></DialogHeader>
          {editItem && (
            <div className="space-y-3">
              <div className="bg-zinc-50 rounded-lg p-3 text-[13px]">
                <p className="font-bold text-zinc-900">{editItem.customerName} · {editItem.customerPhone}</p>
                <p className="text-zinc-600">{editItem.deviceBrand} {editItem.deviceModel} ({editItem.condition})</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Status</Label>
                  <Select value={editItem.status} onValueChange={v => setEditItem((i: any) => ({ ...i, status: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["assessment", "offered", "accepted", "completed", "rejected"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1"><Label>Agreed Value (KES)</Label><Input type="number" value={editItem.agreedValue ?? ""} onChange={e => setEditItem((i: any) => ({ ...i, agreedValue: e.target.value }))} /></div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={updateMutation.isPending}
              onClick={() => updateMutation.mutate({ id: editItem.id, status: editItem.status, agreedValue: editItem.agreedValue ? parseFloat(editItem.agreedValue) : null })}>
              {updateMutation.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
