import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useState } from "react";
import { cn } from "@/lib/utils";

function kes(v: any) {
  const n = parseFloat(v);
  if (isNaN(n)) return "—";
  return `KES ${n.toLocaleString()}`;
}

const STATUS_STYLES: Record<string, { dot: string; label: string }> = {
  pending:    { dot: "bg-amber-400",   label: "Pending" },
  processing: { dot: "bg-blue-500",    label: "Processing" },
  shipped:    { dot: "bg-indigo-500",  label: "Shipped" },
  completed:  { dot: "bg-emerald-500", label: "Completed" },
  cancelled:  { dot: "bg-red-400",     label: "Cancelled" },
};

function StatusCell({ status }: { status: string }) {
  const s = STATUS_STYLES[status?.toLowerCase()] ?? { dot: "bg-zinc-400", label: status };
  return (
    <span className="flex items-center gap-1.5 text-sm text-zinc-700">
      <span className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", s.dot)} />
      {s.label}
    </span>
  );
}

export default function AdminOrdersPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "orders", search],
    queryFn: () => apiFetch<any>(`/orders${search ? `?q=${search}` : ""}`),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      apiFetch(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin", "orders"] }); toast.success("Status updated"); },
    onError: () => toast.error("Update failed"),
  });

  const orders: any[] = data?.items ?? [];
  const filtered = statusFilter === "all" ? orders : orders.filter(o => o.status === statusFilter);

  return (
    <AdminLayout>
      <div className="p-6 space-y-5 max-w-screen-xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Orders</h1>
            <p className="text-sm text-zinc-400 mt-0.5">{orders.length} total orders</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <Input
              placeholder="Search orders…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-9 w-56 text-sm"
            />
          </div>
          <div className="flex gap-1.5">
            {["all", "pending", "processing", "shipped", "completed", "cancelled"].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize",
                  statusFilter === s
                    ? "bg-zinc-900 text-white"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300"
                )}
              >
                {s === "all" ? "All" : s}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-zinc-400">{filtered.length} orders</span>
        </div>

        {/* Table */}
        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide py-3">Order</TableHead>
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Customer</TableHead>
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Date</TableHead>
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Total</TableHead>
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Payment</TableHead>
                <TableHead className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Status</TableHead>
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
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-sm text-zinc-400">
                    No orders found
                  </TableCell>
                </TableRow>
              ) : filtered.map((order: any) => (
                <TableRow key={order.id} className="hover:bg-zinc-50">
                  <TableCell className="font-mono text-xs text-zinc-500 font-medium">
                    #{order.id}
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium text-zinc-900">{order.customerName || "Guest"}</p>
                    {order.customerEmail && (
                      <p className="text-xs text-zinc-400">{order.customerEmail}</p>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-zinc-600">
                    {new Date(order.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
                  </TableCell>
                  <TableCell className="text-sm font-semibold text-zinc-900">
                    {kes(order.totalAmount ?? order.total)}
                  </TableCell>
                  <TableCell>
                    <span className={cn(
                      "inline-flex items-center gap-1 text-xs font-medium capitalize",
                      order.paymentStatus === "paid" ? "text-emerald-700" : "text-amber-700"
                    )}>
                      <span className={cn("h-1.5 w-1.5 rounded-full",
                        order.paymentStatus === "paid" ? "bg-emerald-500" : "bg-amber-400")} />
                      {order.paymentStatus}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Select
                      defaultValue={order.status}
                      onValueChange={val => updateStatusMutation.mutate({ id: order.id, status: val })}
                      disabled={updateStatusMutation.isPending}
                    >
                      <SelectTrigger className="h-7 w-[130px] text-xs border-zinc-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["pending", "processing", "shipped", "completed", "cancelled"].map(s => (
                          <SelectItem key={s} value={s} className="text-xs capitalize">{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
}
