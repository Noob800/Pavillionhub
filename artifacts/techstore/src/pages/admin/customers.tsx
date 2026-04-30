import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const TIER_STYLE: Record<string, string> = {
  gold:     "bg-amber-50 text-amber-700 border-amber-200",
  silver:   "bg-zinc-100 text-zinc-600 border-zinc-200",
  standard: "bg-zinc-50  text-zinc-500 border-zinc-200",
};

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "customers", search],
    queryFn: () => apiFetch<any>(`/customers${search ? `?q=${search}` : ""}`),
  });

  const customers: any[] = data?.items ?? [];

  return (
    <AdminLayout>
      <div className="p-6 space-y-5 max-w-screen-xl">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Customers</h1>
            <p className="text-sm text-zinc-400 mt-0.5">{customers.length} registered customers</p>
          </div>
        </div>

        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
          <Input
            placeholder="Search by name, email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 h-9 text-sm"
          />
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                {["Customer", "Email", "Phone", "Tier", "Orders", "Joined"].map(h => (
                  <TableHead key={h} className="text-xs font-medium text-zinc-500 uppercase tracking-wide py-3">
                    {h}
                  </TableHead>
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
              ) : customers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-sm text-zinc-400">
                    {search ? `No customers matching "${search}"` : "No customers yet"}
                  </TableCell>
                </TableRow>
              ) : customers.map(c => (
                <TableRow key={c.id} className="hover:bg-zinc-50">
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="h-7 w-7 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-semibold text-zinc-600 flex-shrink-0">
                        {(c.name || c.email || "?")[0].toUpperCase()}
                      </div>
                      <p className="text-sm font-medium text-zinc-900">{c.name || "—"}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-zinc-600">{c.email || "—"}</TableCell>
                  <TableCell className="text-sm text-zinc-600">{c.phone || "—"}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "inline-block px-2 py-0.5 rounded border text-xs font-medium capitalize",
                      TIER_STYLE[c.tier ?? "standard"] ?? TIER_STYLE.standard
                    )}>
                      {c.tier || "standard"}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-zinc-700 font-medium">{c.orderCount ?? 0}</TableCell>
                  <TableCell className="text-sm text-zinc-500">
                    {new Date(c.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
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
