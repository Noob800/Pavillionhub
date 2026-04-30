import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Save, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function StockStatus({ qty }: { qty: number }) {
  if (qty <= 0)  return <span className="flex items-center gap-1.5 text-xs font-medium text-red-600"><span className="h-1.5 w-1.5 rounded-full bg-red-500" />Out of stock</span>;
  if (qty <= 5)  return <span className="flex items-center gap-1.5 text-xs font-medium text-amber-700"><span className="h-1.5 w-1.5 rounded-full bg-amber-400" />Low ({qty})</span>;
  return             <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />In stock ({qty})</span>;
}

export default function AdminInventoryPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [showLowOnly, setShowLowOnly] = useState(false);
  const [edits, setEdits] = useState<Record<number, string>>({});

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "inventory"],
    queryFn: () => apiFetch<any>("/inventory"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ productId, stockQty }: { productId: number; stockQty: number }) =>
      apiFetch(`/inventory/${productId}`, { method: "PATCH", body: JSON.stringify({ stockQty }) }),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: ["admin", "inventory"] });
      toast.success("Stock updated");
      setEdits(prev => { const n = { ...prev }; delete n[v.productId]; return n; });
    },
    onError: () => toast.error("Update failed"),
  });

  const allItems: any[] = data?.items ?? [];
  const lowStock = allItems.filter(i => (i.stockQty ?? i.stockQuantity) <= 5);

  let items = allItems;
  if (showLowOnly) items = lowStock;
  if (search) items = items.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()) || i.sku?.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout>
      <div className="p-6 space-y-5 max-w-screen-xl">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Inventory</h1>
            <p className="text-sm text-zinc-400 mt-0.5">{allItems.length} products · {lowStock.length} low stock</p>
          </div>
        </div>

        {lowStock.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0" />
            <p className="text-sm text-amber-800">
              <span className="font-semibold">{lowStock.length} item{lowStock.length !== 1 ? "s" : ""}</span> running low on stock — consider reordering.
            </p>
          </div>
        )}

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <Input
              placeholder="Search by name or SKU…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-9 w-64 text-sm"
            />
          </div>
          <button
            onClick={() => setShowLowOnly(!showLowOnly)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium border transition-colors",
              showLowOnly
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300"
            )}
          >
            Low stock only ({lowStock.length})
          </button>
          <span className="ml-auto text-xs text-zinc-400">{items.length} items</span>
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                {["Product", "SKU", "Current Stock", "Update Stock", "Status", ""].map((h, i) => (
                  <TableHead key={i} className={cn(
                    "text-xs font-medium text-zinc-500 uppercase tracking-wide py-3",
                    i === 5 && "w-16"
                  )}>{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(6).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(6).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-sm text-zinc-400">
                    No inventory data
                  </TableCell>
                </TableRow>
              ) : items.map(item => {
                const pid = item.productId ?? item.id;
                const qty = item.stockQty ?? item.stockQuantity ?? 0;
                const editVal = edits[pid];
                const hasEdit = editVal !== undefined && parseInt(editVal) !== qty;
                return (
                  <TableRow key={pid} className={cn("hover:bg-zinc-50", qty <= 5 && "bg-amber-50/30")}>
                    <TableCell className="text-sm font-medium text-zinc-900 max-w-[240px] truncate">
                      {item.name}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-zinc-500">{item.sku || "—"}</TableCell>
                    <TableCell className="text-sm font-semibold text-zinc-900">{qty}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        value={editVal ?? qty}
                        onChange={e => setEdits(prev => ({ ...prev, [pid]: e.target.value }))}
                        className="h-7 w-24 text-sm"
                        onKeyDown={e => {
                          if (e.key === "Enter" && hasEdit) {
                            updateMutation.mutate({ productId: pid, stockQty: parseInt(editVal!) });
                          }
                        }}
                      />
                    </TableCell>
                    <TableCell><StockStatus qty={qty} /></TableCell>
                    <TableCell>
                      {hasEdit && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 w-7 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          disabled={updateMutation.isPending}
                          onClick={() => updateMutation.mutate({ productId: pid, stockQty: parseInt(editVal!) })}
                        >
                          <Save className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
        <p className="text-xs text-zinc-400">Tip: Change a value and press Enter, or click the save icon to update stock.</p>
      </div>
    </AdminLayout>
  );
}
