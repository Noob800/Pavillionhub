import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowDown, ArrowUp, Save } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AdminInventoryPage() {
  const queryClient = useQueryClient();
  const [stockUpdates, setStockUpdates] = useState<Record<number, number>>({});

  const { data: inventoryData, isLoading } = useQuery({
    queryKey: ["admin", "inventory"],
    queryFn: () => apiFetch<any>("/inventory"),
  });

  const updateStockMutation = useMutation({
    mutationFn: ({ productId, stockQty }: { productId: number; stockQty: number }) =>
      apiFetch(`/inventory/${productId}`, {
        method: "PATCH",
        body: JSON.stringify({ stockQty }),
      }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "inventory"] });
      toast.success("Stock updated");
      setStockUpdates(prev => {
        const next = { ...prev };
        delete next[variables.productId];
        return next;
      });
    },
  });

  const handleStockChange = (productId: number, value: string) => {
    const qty = parseInt(value);
    if (!isNaN(qty)) {
      setStockUpdates(prev => ({ ...prev, [productId]: qty }));
    }
  };

  const lowStockProducts = inventoryData?.items?.filter((item: any) => item.stockQty <= 5) || [];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Inventory Control</h1>
      </div>

      {lowStockProducts.length > 0 && (
        <Alert variant="destructive" className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Low Stock Alert</AlertTitle>
          <AlertDescription>
            {lowStockProducts.length} products are running low on stock (5 or less units).
          </AlertDescription>
        </Alert>
      )}

      <div className="border rounded-lg mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Update Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-10 w-full" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-16 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : (
              inventoryData?.items?.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="font-mono text-xs">{item.sku}</TableCell>
                  <TableCell>{item.stockQty}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 max-w-[120px]">
                      <Input
                        type="number"
                        value={stockUpdates[item.productId] ?? item.stockQty}
                        onChange={(e) => handleStockChange(item.productId, e.target.value)}
                        className="h-8"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    {item.stockQty <= 0 ? (
                      <Badge variant="destructive">Out of Stock</Badge>
                    ) : item.stockQty <= 5 ? (
                      <Badge variant="outline" className="text-orange-500 border-orange-500">Low Stock</Badge>
                    ) : (
                      <Badge variant="secondary">In Stock</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={stockUpdates[item.productId] === undefined || updateStockMutation.isPending}
                      onClick={() => updateStockMutation.mutate({
                        productId: item.productId,
                        stockQty: stockUpdates[item.productId]
                      })}
                    >
                      <Save className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
            {inventoryData?.items?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No inventory data found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
