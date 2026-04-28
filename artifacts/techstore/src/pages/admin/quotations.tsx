import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MoreHorizontal, Eye, MessageSquare, CheckCircle, Clock, XCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { format } from "date-fns";

export default function AdminQuotationsPage() {
  const [search, setSearch] = useState("");
  const [selectedQuotation, setSelectedQuotation] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: quotationsData, isLoading } = useQuery({
    queryKey: ["admin", "quotations", search],
    queryFn: () => apiFetch<any>(`/quotations?q=${search}`),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number, status: string }) =>
      apiFetch(`/quotations/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "quotations"] });
      toast.success("Quotation status updated");
      setIsDetailsOpen(false);
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" /> Pending</Badge>;
      case "sent":
        return <Badge variant="secondary" className="gap-1 text-blue-500 border-blue-500"><MessageSquare className="h-3 w-3" /> Sent</Badge>;
      case "accepted":
        return <Badge variant="secondary" className="gap-1 text-emerald-500 border-emerald-500"><CheckCircle className="h-3 w-3" /> Accepted</Badge>;
      case "rejected":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" /> Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleSendWhatsApp = (quotation: any) => {
    const message = `Hello ${quotation.customerName}, here is your quotation #${quotation.id} from TechStore. Total: $${quotation.totalAmount}. View details: ${window.location.origin}/quotations/${quotation.id}`;
    const url = `https://wa.me/${quotation.customerPhone?.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Quotations Management</h1>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search quotations..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-lg mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-10 w-12" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-10 w-10 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : (
              quotationsData?.items?.map((quotation: any) => (
                <TableRow key={quotation.id}>
                  <TableCell className="font-medium">#{quotation.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{quotation.customerName}</span>
                      <span className="text-xs text-muted-foreground">{quotation.customerEmail}</span>
                    </div>
                  </TableCell>
                  <TableCell>{format(new Date(quotation.createdAt), "MMM d, yyyy")}</TableCell>
                  <TableCell>${quotation.totalAmount.toLocaleString()}</TableCell>
                  <TableCell>{getStatusBadge(quotation.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => {
                          setSelectedQuotation(quotation);
                          setIsDetailsOpen(true);
                        }}>
                          <Eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleSendWhatsApp(quotation)}>
                          <MessageSquare className="mr-2 h-4 w-4" /> Send WhatsApp
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
            {quotationsData?.items?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No quotations found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Quotation Details #{selectedQuotation?.id}</DialogTitle>
          </DialogHeader>
          {selectedQuotation && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Customer Info</h4>
                  <p className="font-semibold">{selectedQuotation.customerName}</p>
                  <p className="text-sm">{selectedQuotation.customerEmail}</p>
                  <p className="text-sm">{selectedQuotation.customerPhone}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Status</h4>
                  <div className="mt-1">{getStatusBadge(selectedQuotation.status)}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Items</h4>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="h-8">Item</TableHead>
                        <TableHead className="h-8 text-center">Qty</TableHead>
                        <TableHead className="h-8 text-right">Price</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedQuotation.items?.map((item: any, i: number) => (
                        <TableRow key={i}>
                          <TableCell className="py-2 text-sm">{item.productName || `Product #${item.productId}`}</TableCell>
                          <TableCell className="py-2 text-sm text-center">{item.quantity}</TableCell>
                          <TableCell className="py-2 text-sm text-right">${item.price.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-2 text-right">
                  <span className="text-sm font-medium">Total Amount: </span>
                  <span className="text-lg font-bold">${selectedQuotation.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => handleSendWhatsApp(selectedQuotation)}>
                  <MessageSquare className="mr-2 h-4 w-4" /> WhatsApp
                </Button>
                {selectedQuotation.status === "pending" && (
                  <>
                    <Button 
                      variant="destructive" 
                      onClick={() => updateStatusMutation.mutate({ id: selectedQuotation.id, status: "rejected" })}
                      disabled={updateStatusMutation.isPending}
                    >
                      Reject
                    </Button>
                    <Button 
                      className="bg-emerald-600 hover:bg-emerald-700" 
                      onClick={() => updateStatusMutation.mutate({ id: selectedQuotation.id, status: "sent" })}
                      disabled={updateStatusMutation.isPending}
                    >
                      Mark as Sent
                    </Button>
                  </>
                )}
                {selectedQuotation.status === "sent" && (
                   <Button 
                   className="bg-emerald-600 hover:bg-emerald-700" 
                   onClick={() => updateStatusMutation.mutate({ id: selectedQuotation.id, status: "accepted" })}
                   disabled={updateStatusMutation.isPending}
                 >
                   Accept Quote
                 </Button>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
