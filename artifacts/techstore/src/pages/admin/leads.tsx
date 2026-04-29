import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { MessageCircle, Plus, User, Phone, ArrowRight, TrendingUp, Clock, Check, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const STAGES = [
  { key: "new",       label: "New",       color: "bg-zinc-100 text-zinc-700 border-zinc-200" },
  { key: "contacted", label: "Contacted", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { key: "quoted",    label: "Quoted",    color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  { key: "converted", label: "Converted", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { key: "lost",      label: "Lost",      color: "bg-red-50 text-red-700 border-red-200" },
];

function LeadCard({ lead, onUpdate }: { lead: any; onUpdate: (id: number, data: any) => void }) {
  const stage = STAGES.find(s => s.key === lead.status) ?? STAGES[0];
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-bold text-zinc-900 text-[14px]">{lead.customerName}</p>
          <p className="text-[12px] text-zinc-500 flex items-center gap-1 mt-0.5"><Phone className="h-3 w-3" />{lead.phone}</p>
        </div>
        <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold border", stage.color)}>{stage.label}</span>
      </div>
      <p className="text-[13px] text-zinc-700 mb-3 line-clamp-2">{lead.interest}</p>
      {lead.budget && <p className="text-[12px] font-bold text-blue-700 mb-3">Budget: KES {lead.budget.toLocaleString()}</p>}
      <div className="flex gap-2 flex-wrap">
        {lead.status !== "converted" && lead.status !== "lost" && (
          <>
            <Button size="sm" variant="outline" className="h-7 text-[11px]"
              onClick={() => {
                const next = { new: "contacted", contacted: "quoted", quoted: "converted" }[lead.status as string];
                if (next) onUpdate(lead.id, { status: next });
              }}>
              <ArrowRight className="h-3 w-3 mr-1" /> Advance
            </Button>
            <Button size="sm" variant="outline" className="h-7 text-[11px] text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => onUpdate(lead.id, { status: "lost" })}>
              <X className="h-3 w-3 mr-1" /> Lost
            </Button>
          </>
        )}
        {lead.status === "converted" && <Check className="h-4 w-4 text-emerald-600" />}
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [activeStage, setActiveStage] = useState("");
  const [form, setForm] = useState({ customerName: "", phone: "", source: "whatsapp", interest: "", budget: "", notes: "", assignedTo: "" });

  const { data, isLoading } = useQuery({
    queryKey: ["leads", activeStage],
    queryFn: () => {
      const p = new URLSearchParams();
      if (activeStage) p.set("status", activeStage);
      return apiFetch<any>(`/leads?${p}`);
    },
    refetchInterval: 30000,
  });

  const addMutation = useMutation({
    mutationFn: (body: any) => apiFetch("/leads", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Lead added"); qc.invalidateQueries({ queryKey: ["leads"] }); setShowAdd(false); },
    onError: () => toast.error("Failed to add lead"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, ...body }: any) => apiFetch(`/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
    onSuccess: () => { toast.success("Lead updated"); qc.invalidateQueries({ queryKey: ["leads"] }); },
    onError: () => toast.error("Update failed"),
  });

  const leads: any[] = data?.leads ?? [];
  const pipeline = data?.pipeline ?? {};

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-green-500" /> WhatsApp Leads
            </h1>
            <p className="text-sm text-zinc-500 mt-0.5">Track and convert WhatsApp enquiries into sales</p>
          </div>
          <Button onClick={() => setShowAdd(true)} className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="h-4 w-4 mr-2" /> New Lead
          </Button>
        </div>

        {/* Pipeline summary */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          {STAGES.map(stage => (
            <button key={stage.key} onClick={() => setActiveStage(activeStage === stage.key ? "" : stage.key)}
              className={cn("flex-shrink-0 px-4 py-3 rounded-xl border text-left transition-all", activeStage === stage.key ? "border-zinc-900 bg-zinc-900 text-white" : "bg-white border-zinc-200 hover:border-zinc-400")}>
              <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-1", activeStage === stage.key ? "text-zinc-300" : "text-zinc-400")}>{stage.label}</p>
              <p className="text-2xl font-extrabold">{pipeline[stage.key] ?? 0}</p>
            </button>
          ))}
        </div>

        {/* Lead cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array(6).fill(0).map((_, i) => <div key={i} className="h-40 bg-zinc-100 animate-pulse rounded-xl" />)}
          </div>
        ) : leads.length === 0 ? (
          <div className="text-center py-16 text-zinc-400">
            <MessageCircle className="h-12 w-12 mx-auto mb-3 text-zinc-200" />
            <p className="text-sm">No leads yet. Add your first WhatsApp enquiry.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {leads.map(lead => (
              <LeadCard key={lead.id} lead={lead} onUpdate={(id, data) => updateMutation.mutate({ id, ...data })} />
            ))}
          </div>
        )}
      </div>

      {/* Add Lead Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-extrabold flex items-center gap-2"><MessageCircle className="h-5 w-5 text-green-500" /> New Lead</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label>Name *</Label><Input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} placeholder="Jane Kamau" /></div>
              <div className="space-y-1"><Label>WhatsApp *</Label><Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="0712 345 678" /></div>
            </div>
            <div className="space-y-1">
              <Label>What are they looking for? *</Label>
              <Textarea value={form.interest} onChange={e => setForm(f => ({ ...f, interest: e.target.value }))} placeholder="Gaming laptop under 120K, second hand MacBook, screen repair…" rows={2} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Source</Label>
                <Select value={form.source} onValueChange={v => setForm(f => ({ ...f, source: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["whatsapp", "instagram", "facebook", "referral", "walk_in", "website"].map(s => <SelectItem key={s} value={s}>{s.replace("_", " ")}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1"><Label>Budget (KES)</Label><Input type="number" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} placeholder="80000" /></div>
            </div>
            <div className="space-y-1"><Label>Assigned To</Label><Input value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))} placeholder="Sales rep name" /></div>
            <div className="space-y-1"><Label>Notes</Label><Textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Additional context…" rows={2} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" disabled={!form.customerName || !form.phone || !form.interest || addMutation.isPending}
              onClick={() => addMutation.mutate({ ...form, budget: form.budget ? parseFloat(form.budget) : null })}>
              {addMutation.isPending ? "Adding…" : "Add Lead"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
