import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Search, MessageSquare, Eye } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function kes(v: any) {
  const n = parseFloat(v);
  if (isNaN(n)) return "—";
  return `KES ${n.toLocaleString()}`;
}

const STATUS_STYLES: Record<string, { dot: string; label: string }> = {
  pending:  { dot: "bg-amber-400",   label: "Pending" },
  sent:     { dot: "bg-blue-500",    label: "Sent" },
  accepted: { dot: "bg-emerald-500", label: "Accepted" },
  rejected: { dot: "bg-red-400",     label: "Rejected" },
};

export default function AdminQuotationsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "quotations", search],
    queryFn: () => apiFetch<any>(`/quotations${search ? `?q=${search}` : ""}`),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      apiFetch(`/quotations/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "quotations"] });
      toast.success("Quotation updated");
      setSelected(null);
    },
    onError: () => toast.error("Update failed"),
  });

  const sendWhatsApp = (q: any) => {
    const msg = `Hello ${q.customerName}, your quotation from Pavillion Hub: Total ${kes(q.totalAmount)}. Ref #${q.id}`;
    window.open(`https://wa.me/${q.customerPhone?.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const quotations: any[] = data?.items ?? [];

  return (
    <AdminLayout>
      <div className="p-6 space-y-5 max-w-screen-xl">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Quotations</h1>
            <p className="text-sm text-zinc-400 mt-0.5">{quotations.length} total · {quotations.filter(q => q.status === "pending").length} pending</p>
          </div>
        </div>

        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
          <Input
            placeholder="Search quotations…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 h-9 text-sm"
          />
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                {["Ref", "Customer", "Date", "Total", "Status", "Actions"].map(h => (
                  <TableHead key={h} className="text-xs font-medium text-zinc-500 uppercase tracking-wide py-3">{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(6).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : quotations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-sm text-zinc-400">No quotations found</TableCell>
                </TableRow>
              ) : quotations.map(q => {
                const s = STATUS_STYLES[q.status] ?? { dot: "bg-zinc-400", label: q.status };
                return (
                  <TableRow key={q.id} className="hover:bg-zinc-50">
                    <TableCell className="font-mono text-xs text-zinc-500 font-medium">#{q.id}</TableCell>
                    <TableCell>
                      <p className="text-sm font-medium text-zinc-900">{q.customerName}</p>
                      {q.customerEmail && <p className="text-xs text-zinc-400">{q.customerEmail}</p>}
                    </TableCell>
                    <TableCell className="text-sm text-zinc-600">
                      {new Date(q.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short" })}
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-zinc-900">{kes(q.totalAmount)}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-700">
                        <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
                        {s.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-xs text-zinc-600"
                          onClick={() => setSelected(q)}
                        >
                          <Eye className="h-3.5 w-3.5 mr-1" /> View
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-xs text-emerald-700"
                          onClick={() => sendWhatsApp(q)}
                        >
                          <MessageSquare className="h-3.5 w-3.5 mr-1" /> WA
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold">Quotation #{selected?.id}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Customer</p>
                  <p className="font-medium text-zinc-900">{selected.customerName}</p>
                  {selected.customerEmail && <p className="text-zinc-500 text-xs">{selected.customerEmail}</p>}
                  {selected.customerPhone && <p className="text-zinc-500 text-xs">{selected.customerPhone}</p>}
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Total</p>
                  <p className="text-xl font-bold text-zinc-900">{kes(selected.totalAmount)}</p>
                </div>
              </div>

              {selected.items?.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-2">Items</p>
                  <div className="border border-zinc-200 rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                          <TableHead className="text-xs text-zinc-500 py-2">Item</TableHead>
                          <TableHead className="text-xs text-zinc-500 text-center">Qty</TableHead>
                          <TableHead className="text-xs text-zinc-500 text-right">Price</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selected.items.map((item: any, i: number) => (
                          <TableRow key={i}>
                            <TableCell className="py-2 text-sm">{item.productName || `Product #${item.productId}`}</TableCell>
                            <TableCell className="py-2 text-sm text-center">{item.quantity}</TableCell>
                            <TableCell className="py-2 text-sm text-right font-medium">{kes(item.price)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => sendWhatsApp(selected)}>
              <MessageSquare className="h-3.5 w-3.5 mr-1" /> WhatsApp
            </Button>
            {selected?.status === "pending" && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                  onClick={() => updateMutation.mutate({ id: selected.id, status: "rejected" })}
                  disabled={updateMutation.isPending}
                >
                  Reject
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => updateMutation.mutate({ id: selected.id, status: "sent" })}
                  disabled={updateMutation.isPending}
                >
                  Mark Sent
                </Button>
              </>
            )}
            {selected?.status === "sent" && (
              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
                onClick={() => updateMutation.mutate({ id: selected.id, status: "accepted" })}
                disabled={updateMutation.isPending}
              >
                Accept
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
