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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Truck, Plus, Building2, Package, Edit, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function formatKES(v: number) { return `KES ${v.toLocaleString()}`; }

const PO_STATUS_COLORS: Record<string, string> = {
  draft:     "bg-zinc-100 text-zinc-600",
  confirmed: "bg-blue-50 text-blue-700",
  shipped:   "bg-yellow-50 text-yellow-700",
  received:  "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

export default function ProcurementPage() {
  const qc = useQueryClient();
  const [tab, setTab] = useState("orders");
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [showAddPO, setShowAddPO] = useState(false);
  const [editPO, setEditPO] = useState<any>(null);

  const [supplierForm, setSupplierForm] = useState({ name: "", contactPerson: "", phone: "", email: "", country: "Kenya", paymentTerms: "30 days", notes: "" });
  const [poForm, setPoForm] = useState({ supplierId: "", supplierName: "", expectedDelivery: "", notes: "", total: "" });

  const { data: suppliersData, isLoading: suppliersLoading } = useQuery({
    queryKey: ["suppliers"],
    queryFn: () => apiFetch<any>("/suppliers"),
  });

  const { data: poData, isLoading: poLoading } = useQuery({
    queryKey: ["procurement"],
    queryFn: () => apiFetch<any>("/procurement"),
  });

  const addSupplierMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/suppliers", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Supplier added"); qc.invalidateQueries({ queryKey: ["suppliers"] }); setShowAddSupplier(false); },
    onError: () => toast.error("Failed"),
  });

  const addPOMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/procurement", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Purchase order created"); qc.invalidateQueries({ queryKey: ["procurement"] }); setShowAddPO(false); },
    onError: () => toast.error("Failed"),
  });

  const updatePOMutation = useMutation({
    mutationFn: ({ id, ...body }: any) => apiFetch(`/procurement/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("PO updated"); qc.invalidateQueries({ queryKey: ["procurement"] }); setEditPO(null); },
    onError: () => toast.error("Update failed"),
  });

  const suppliers: any[] = suppliersData?.suppliers ?? [];
  const purchaseOrders: any[] = poData?.purchaseOrders ?? [];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <Truck className="h-6 w-6 text-blue-600" /> Procurement
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">Manage suppliers and purchase orders</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowAddSupplier(true)}><Building2 className="h-4 w-4 mr-2" /> Add Supplier</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setShowAddPO(true)}><Plus className="h-4 w-4 mr-2" /> New PO</Button>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-zinc-200 p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Suppliers</p>
            <p className="text-2xl font-extrabold text-zinc-900">{suppliers.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Open POs</p>
            <p className="text-2xl font-extrabold text-zinc-900">{purchaseOrders.filter(po => !["received", "cancelled"].includes(po.status)).length}</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Total Ordered</p>
            <p className="text-2xl font-extrabold text-zinc-900">{formatKES(purchaseOrders.reduce((s, po) => s + po.total, 0))}</p>
          </div>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-zinc-100">
            <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden mt-4">
              <Table>
                <TableHeader>
                  <TableRow className="bg-zinc-50">
                    {["PO #", "Supplier", "Total", "Status", "Payment", "Expected", "Actions"].map(h => (
                      <TableHead key={h} className="font-bold text-zinc-700">{h}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {poLoading ? Array(3).fill(0).map((_, i) => <TableRow key={i}><TableCell colSpan={7}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>)
                  : purchaseOrders.length === 0 ? <TableRow><TableCell colSpan={7} className="text-center py-12 text-zinc-400 text-sm">No purchase orders</TableCell></TableRow>
                  : purchaseOrders.map(po => (
                    <TableRow key={po.id} className="hover:bg-zinc-50">
                      <TableCell><span className="font-mono text-[12px] font-bold text-blue-600">{po.poNumber}</span></TableCell>
                      <TableCell className="font-semibold text-zinc-900 text-[13px]">{po.supplierName}</TableCell>
                      <TableCell className="font-bold text-zinc-900">{formatKES(po.total)}</TableCell>
                      <TableCell><span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize", PO_STATUS_COLORS[po.status] ?? "bg-zinc-100 text-zinc-600")}>{po.status}</span></TableCell>
                      <TableCell><span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold", po.paymentStatus === "paid" ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700")}>{po.paymentStatus}</span></TableCell>
                      <TableCell className="text-[12px] text-zinc-500">{po.expectedDelivery ? new Date(po.expectedDelivery).toLocaleDateString("en-KE") : "—"}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={() => setEditPO(po)}><Edit className="h-3 w-3 mr-1" /> Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="suppliers">
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden mt-4">
              <Table>
                <TableHeader>
                  <TableRow className="bg-zinc-50">
                    {["Supplier", "Contact", "Country", "Terms", "Total Purchased", "Status"].map(h => (
                      <TableHead key={h} className="font-bold text-zinc-700">{h}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliersLoading ? Array(3).fill(0).map((_, i) => <TableRow key={i}><TableCell colSpan={6}><div className="h-8 bg-zinc-100 animate-pulse rounded" /></TableCell></TableRow>)
                  : suppliers.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center py-12 text-zinc-400 text-sm">No suppliers yet</TableCell></TableRow>
                  : suppliers.map(s => (
                    <TableRow key={s.id} className="hover:bg-zinc-50">
                      <TableCell>
                        <p className="font-bold text-zinc-900 text-[13px]">{s.name}</p>
                        <p className="text-[11px] text-zinc-500">{s.email}</p>
                      </TableCell>
                      <TableCell className="text-[13px] text-zinc-700">{s.contactPerson ?? "—"}<br/><span className="text-zinc-500 text-[11px]">{s.phone}</span></TableCell>
                      <TableCell className="text-[13px] text-zinc-700">{s.country}</TableCell>
                      <TableCell className="text-[12px] text-zinc-600">{s.paymentTerms ?? "—"}</TableCell>
                      <TableCell className="font-bold text-zinc-900">{formatKES(s.totalPurchased)}</TableCell>
                      <TableCell><span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold", s.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-600")}>{s.status}</span></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Supplier */}
      <Dialog open={showAddSupplier} onOpenChange={setShowAddSupplier}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><Building2 className="h-5 w-5 text-blue-600" /> Add Supplier</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Supplier Name *</Label><Input value={supplierForm.name} onChange={e => setSupplierForm(f => ({ ...f, name: e.target.value }))} placeholder="Safaricom PLC, TechHub Ltd…" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Contact Person</Label><Input value={supplierForm.contactPerson} onChange={e => setSupplierForm(f => ({ ...f, contactPerson: e.target.value }))} /></div>
              <div className="space-y-1"><Label>Phone</Label><Input value={supplierForm.phone} onChange={e => setSupplierForm(f => ({ ...f, phone: e.target.value }))} /></div>
              <div className="space-y-1"><Label>Email</Label><Input value={supplierForm.email} onChange={e => setSupplierForm(f => ({ ...f, email: e.target.value }))} /></div>
              <div className="space-y-1"><Label>Country</Label><Input value={supplierForm.country} onChange={e => setSupplierForm(f => ({ ...f, country: e.target.value }))} /></div>
            </div>
            <div className="space-y-1"><Label>Payment Terms</Label><Input value={supplierForm.paymentTerms} onChange={e => setSupplierForm(f => ({ ...f, paymentTerms: e.target.value }))} placeholder="30 days net, COD…" /></div>
            <div className="space-y-1"><Label>Notes</Label><Textarea value={supplierForm.notes} onChange={e => setSupplierForm(f => ({ ...f, notes: e.target.value }))} rows={2} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddSupplier(false)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={!supplierForm.name || addSupplierMutation.isPending}
              onClick={() => addSupplierMutation.mutate(supplierForm)}>
              {addSupplierMutation.isPending ? "Adding…" : "Add Supplier"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add PO */}
      <Dialog open={showAddPO} onOpenChange={setShowAddPO}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><Package className="h-5 w-5 text-blue-600" /> New Purchase Order</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label>Supplier *</Label>
              <Select value={poForm.supplierId} onValueChange={v => {
                const sup = suppliers.find(s => s.id === parseInt(v));
                setPoForm(f => ({ ...f, supplierId: v, supplierName: sup?.name ?? "" }));
              }}>
                <SelectTrigger><SelectValue placeholder="Select supplier…" /></SelectTrigger>
                <SelectContent>
                  {suppliers.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Total (KES) *</Label><Input type="number" value={poForm.total} onChange={e => setPoForm(f => ({ ...f, total: e.target.value }))} placeholder="50000" /></div>
              <div className="space-y-1"><Label>Expected Delivery</Label><Input type="date" value={poForm.expectedDelivery} onChange={e => setPoForm(f => ({ ...f, expectedDelivery: e.target.value }))} /></div>
            </div>
            <div className="space-y-1"><Label>Notes</Label><Textarea value={poForm.notes} onChange={e => setPoForm(f => ({ ...f, notes: e.target.value }))} rows={2} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddPO(false)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={!poForm.supplierId || !poForm.total || addPOMutation.isPending}
              onClick={() => addPOMutation.mutate({ supplierId: parseInt(poForm.supplierId), supplierName: poForm.supplierName, total: parseFloat(poForm.total), subtotal: parseFloat(poForm.total), notes: poForm.notes, expectedDelivery: poForm.expectedDelivery ? new Date(poForm.expectedDelivery).toISOString() : null })}>
              {addPOMutation.isPending ? "Creating…" : "Create PO"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit PO Status */}
      <Dialog open={!!editPO} onOpenChange={() => setEditPO(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle className="font-extrabold">Update PO — {editPO?.poNumber}</DialogTitle></DialogHeader>
          {editPO && (
            <div className="space-y-3">
              <div className="space-y-1"><Label>Status</Label>
                <Select value={editPO.status} onValueChange={v => setEditPO((po: any) => ({ ...po, status: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{["draft", "confirmed", "shipped", "received", "cancelled"].map(s => <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1"><Label>Payment Status</Label>
                <Select value={editPO.paymentStatus} onValueChange={v => setEditPO((po: any) => ({ ...po, paymentStatus: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{["unpaid", "partial", "paid"].map(s => <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditPO(null)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" disabled={updatePOMutation.isPending}
              onClick={() => updatePOMutation.mutate({ id: editPO.id, status: editPO.status, paymentStatus: editPO.paymentStatus })}>
              {updatePOMutation.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
