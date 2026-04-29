import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Wrench, Plus, Search, Clock, CheckCircle2, AlertCircle, Package, Phone, Edit } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  intake:       { label: "Intake",       color: "bg-zinc-100 text-zinc-700",    icon: Package },
  diagnosing:   { label: "Diagnosing",   color: "bg-yellow-50 text-yellow-700", icon: Search },
  awaiting_parts:{ label: "Awaiting Parts", color: "bg-orange-50 text-orange-700", icon: Clock },
  in_repair:    { label: "In Repair",    color: "bg-blue-50 text-blue-700",     icon: Wrench },
  ready:        { label: "Ready",        color: "bg-emerald-50 text-emerald-700",icon: CheckCircle2 },
  completed:    { label: "Completed",    color: "bg-green-50 text-green-700",   icon: CheckCircle2 },
  cancelled:    { label: "Cancelled",    color: "bg-red-50 text-red-700",       icon: AlertCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] ?? { label: status, color: "bg-zinc-100 text-zinc-600", icon: Package };
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold", cfg.color)}>
      <cfg.icon className="h-3 w-3" />
      {cfg.label}
    </span>
  );
}

function formatKES(v?: number | null) {
  if (!v) return "—";
  return `KES ${v.toLocaleString()}`;
}

function timeAgo(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (d < 60) return `${d}m ago`;
  if (d < 1440) return `${Math.floor(d / 60)}h ago`;
  return `${Math.floor(d / 1440)}d ago`;
}

export default function RepairsPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showIntake, setShowIntake] = useState(false);
  const [editRepair, setEditRepair] = useState<any>(null);

  const [form, setForm] = useState({
    customerName: "", customerPhone: "", customerEmail: "",
    deviceType: "Laptop", deviceBrand: "", deviceModel: "", serialNumber: "",
    problemDescription: "", priority: "normal", estimatedCost: "", technicianName: "",
  });

  const { data, isLoading } = useQuery({
    queryKey: ["repairs", statusFilter, search],
    queryFn: () => {
      const p = new URLSearchParams();
      if (statusFilter) p.set("status", statusFilter);
      if (search) p.set("q", search);
      return apiFetch<any>(`/repairs?${p}`);
    },
    refetchInterval: 30000,
  });

  const createMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/repairs", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Repair job created"); qc.invalidateQueries({ queryKey: ["repairs"] }); setShowIntake(false); resetForm(); },
    onError: () => toast.error("Failed to create repair"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, ...body }: any) => apiFetch(`/repairs/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Repair updated"); qc.invalidateQueries({ queryKey: ["repairs"] }); setEditRepair(null); },
    onError: () => toast.error("Update failed"),
  });

  const resetForm = () => setForm({
    customerName: "", customerPhone: "", customerEmail: "",
    deviceType: "Laptop", deviceBrand: "", deviceModel: "", serialNumber: "",
    problemDescription: "", priority: "normal", estimatedCost: "", technicianName: "",
  });

  const repairs: any[] = data?.repairs ?? [];
  const statusCounts = Object.keys(STATUS_CONFIG).reduce((acc, s) => {
    acc[s] = repairs.filter(r => r.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <Wrench className="h-6 w-6 text-blue-600" /> Repair Jobs
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">{repairs.length} jobs total · Walk-in & WhatsApp repairs</p>
          </div>
          <Button onClick={() => setShowIntake(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="h-4 w-4 mr-2" /> New Repair Intake
          </Button>
        </div>

        {/* Status summary pills */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setStatusFilter("")} className={cn("px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors border", !statusFilter ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400")}>
            All ({repairs.length})
          </button>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <button key={key} onClick={() => setStatusFilter(key === statusFilter ? "" : key)}
              className={cn("px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors border", statusFilter === key ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400")}>
              {cfg.label} ({statusCounts[key] ?? 0})
            </button>
          ))}
        </div>

        {/* Search + filter row */}
        <div className="flex gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <Input placeholder="Search by name, phone, device…" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50">
                <TableHead className="font-bold text-zinc-700">Ref #</TableHead>
                <TableHead className="font-bold text-zinc-700">Customer</TableHead>
                <TableHead className="font-bold text-zinc-700">Device</TableHead>
                <TableHead className="font-bold text-zinc-700">Issue</TableHead>
                <TableHead className="font-bold text-zinc-700">Status</TableHead>
                <TableHead className="font-bold text-zinc-700">Est. Cost</TableHead>
                <TableHead className="font-bold text-zinc-700">Age</TableHead>
                <TableHead className="font-bold text-zinc-700">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}><TableCell colSpan={8}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>
                ))
              ) : repairs.length === 0 ? (
                <TableRow><TableCell colSpan={8} className="text-center py-12 text-zinc-400 text-sm">No repairs found</TableCell></TableRow>
              ) : repairs.map(r => (
                <TableRow key={r.id} className="hover:bg-zinc-50">
                  <TableCell className="font-mono text-[12px] font-semibold text-blue-600">{r.repairNumber}</TableCell>
                  <TableCell>
                    <div className="font-semibold text-zinc-900 text-[13px]">{r.customerName}</div>
                    <div className="text-zinc-500 text-[11px] flex items-center gap-1"><Phone className="h-3 w-3" />{r.customerPhone}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-[13px] font-semibold text-zinc-900">{r.deviceBrand} {r.deviceModel}</div>
                    <div className="text-zinc-500 text-[11px]">{r.deviceType}</div>
                  </TableCell>
                  <TableCell className="max-w-[160px]">
                    <p className="text-[13px] text-zinc-700 truncate" title={r.problemDescription}>{r.problemDescription}</p>
                  </TableCell>
                  <TableCell><StatusBadge status={r.status} /></TableCell>
                  <TableCell className="text-[13px] font-semibold text-zinc-900">{formatKES(r.estimatedCost)}</TableCell>
                  <TableCell className="text-[12px] text-zinc-500">{timeAgo(r.createdAt)}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => setEditRepair(r)}>
                      <Edit className="h-3 w-3 mr-1" /> Update
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Intake Dialog */}
      <Dialog open={showIntake} onOpenChange={setShowIntake}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-extrabold flex items-center gap-2">
              <Wrench className="h-5 w-5 text-blue-600" /> New Repair Intake
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 border-b border-zinc-100 pb-3 mb-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Customer Info</p>
            </div>
            <div className="space-y-1">
              <Label>Customer Name *</Label>
              <Input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} placeholder="John Mwangi" />
            </div>
            <div className="space-y-1">
              <Label>Phone *</Label>
              <Input value={form.customerPhone} onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))} placeholder="07XX XXX XXX" />
            </div>
            <div className="space-y-1 col-span-2">
              <Label>Email</Label>
              <Input value={form.customerEmail} onChange={e => setForm(f => ({ ...f, customerEmail: e.target.value }))} placeholder="customer@email.com" />
            </div>
            <div className="col-span-2 border-b border-zinc-100 pb-3 mb-1 mt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Device Info</p>
            </div>
            <div className="space-y-1">
              <Label>Device Type</Label>
              <Select value={form.deviceType} onValueChange={v => setForm(f => ({ ...f, deviceType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Laptop", "Desktop", "Phone", "Tablet", "Monitor", "Printer", "Other"].map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Brand *</Label>
              <Input value={form.deviceBrand} onChange={e => setForm(f => ({ ...f, deviceBrand: e.target.value }))} placeholder="Dell, Apple, HP…" />
            </div>
            <div className="space-y-1">
              <Label>Model *</Label>
              <Input value={form.deviceModel} onChange={e => setForm(f => ({ ...f, deviceModel: e.target.value }))} placeholder="XPS 15, MacBook Pro…" />
            </div>
            <div className="space-y-1">
              <Label>Serial / IMEI</Label>
              <Input value={form.serialNumber} onChange={e => setForm(f => ({ ...f, serialNumber: e.target.value }))} placeholder="Optional" />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Problem Description *</Label>
              <Textarea value={form.problemDescription} onChange={e => setForm(f => ({ ...f, problemDescription: e.target.value }))} placeholder="Describe the fault in detail…" rows={3} />
            </div>
            <div className="col-span-2 border-b border-zinc-100 pb-3 mb-1 mt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Assignment & Pricing</p>
            </div>
            <div className="space-y-1">
              <Label>Priority</Label>
              <Select value={form.priority} onValueChange={v => setForm(f => ({ ...f, priority: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Estimated Cost (KES)</Label>
              <Input type="number" value={form.estimatedCost} onChange={e => setForm(f => ({ ...f, estimatedCost: e.target.value }))} placeholder="2500" />
            </div>
            <div className="col-span-2 space-y-1">
              <Label>Technician</Label>
              <Input value={form.technicianName} onChange={e => setForm(f => ({ ...f, technicianName: e.target.value }))} placeholder="Assigned technician name" />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowIntake(false)}>Cancel</Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={!form.customerName || !form.customerPhone || !form.deviceBrand || !form.deviceModel || !form.problemDescription || createMutation.isPending}
              onClick={() => createMutation.mutate({ ...form, estimatedCost: form.estimatedCost ? parseFloat(form.estimatedCost) : null })}
            >
              {createMutation.isPending ? "Creating…" : "Create Repair Job"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit/Update Dialog */}
      <Dialog open={!!editRepair} onOpenChange={() => setEditRepair(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-extrabold">Update Repair — {editRepair?.repairNumber}</DialogTitle>
          </DialogHeader>
          {editRepair && (
            <div className="space-y-4">
              <div className="bg-zinc-50 rounded-lg p-3 text-[13px] space-y-1">
                <p className="font-semibold text-zinc-900">{editRepair.customerName} · {editRepair.customerPhone}</p>
                <p className="text-zinc-600">{editRepair.deviceBrand} {editRepair.deviceModel}</p>
                <p className="text-zinc-500 italic">{editRepair.problemDescription}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Status</Label>
                  <Select value={editRepair.status} onValueChange={v => setEditRepair((r: any) => ({ ...r, status: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(STATUS_CONFIG).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Final Cost (KES)</Label>
                  <Input type="number" value={editRepair.finalCost ?? ""} onChange={e => setEditRepair((r: any) => ({ ...r, finalCost: e.target.value }))} placeholder="3500" />
                </div>
                <div className="space-y-1">
                  <Label>Payment Method</Label>
                  <Select value={editRepair.paymentMethod ?? ""} onValueChange={v => setEditRepair((r: any) => ({ ...r, paymentMethod: v }))}>
                    <SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger>
                    <SelectContent>
                      {["cash", "mpesa", "card", "bank_transfer"].map(m => <SelectItem key={m} value={m}>{m.replace("_", " ").toUpperCase()}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>M-Pesa Ref</Label>
                  <Input value={editRepair.mpesaRef ?? ""} onChange={e => setEditRepair((r: any) => ({ ...r, mpesaRef: e.target.value }))} placeholder="QHE7XXXXXXX" />
                </div>
                <div className="col-span-2 space-y-1">
                  <Label>Diagnosis Notes</Label>
                  <Textarea value={editRepair.diagnosis ?? ""} onChange={e => setEditRepair((r: any) => ({ ...r, diagnosis: e.target.value }))} rows={2} />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditRepair(null)}>Cancel</Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={updateMutation.isPending}
              onClick={() => updateMutation.mutate({ id: editRepair.id, status: editRepair.status, finalCost: editRepair.finalCost ? parseFloat(editRepair.finalCost) : null, paymentMethod: editRepair.paymentMethod, mpesaRef: editRepair.mpesaRef, diagnosis: editRepair.diagnosis })}
            >
              {updateMutation.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
