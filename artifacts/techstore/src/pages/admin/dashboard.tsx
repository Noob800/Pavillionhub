import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Link } from "wouter";
import {
  Wrench, ShoppingCart, MessageCircle, Smartphone, Package,
  ArrowRight, AlertTriangle, ShieldCheck, Monitor, ArrowLeftRight,
  Truck, FileText, BarChart3, Users, TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

function kes(v?: number | null) {
  if (v == null) return "—";
  return `KES ${v.toLocaleString()}`;
}

const STATUS_DOT: Record<string, string> = {
  in_repair: "bg-blue-500", ready: "bg-emerald-500",
  awaiting_parts: "bg-amber-500", diagnosing: "bg-yellow-400",
  intake: "bg-zinc-400",
  completed: "bg-emerald-500", pending: "bg-amber-500",
  shipped: "bg-blue-500", cancelled: "bg-red-400",
};

function Dot({ status }: { status: string }) {
  return <span className={cn("inline-block h-1.5 w-1.5 rounded-full flex-shrink-0", STATUS_DOT[status] ?? "bg-zinc-400")} />;
}

function KpiCard({ label, value, sub, href }: { label: string; value: string | number; sub?: string; href?: string }) {
  const inner = (
    <div className={cn(
      "bg-white border border-zinc-200 rounded-lg p-4 flex flex-col gap-1 transition-colors",
      href && "hover:border-zinc-300 cursor-pointer"
    )}>
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-semibold text-zinc-900 leading-none mt-1">{value}</p>
      {sub && <p className="text-xs text-zinc-400 mt-0.5">{sub}</p>}
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

function Alert({ href, label, count, urgent }: { href: string; label: string; count: number; urgent?: boolean }) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center justify-between px-4 py-3 rounded-lg border text-sm cursor-pointer transition-colors",
        urgent
          ? "bg-red-50 border-red-200 text-red-800 hover:bg-red-100"
          : "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100"
      )}>
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="font-medium">{count} {label}</span>
        </div>
        <ArrowRight className="h-3.5 w-3.5 opacity-60" />
      </div>
    </Link>
  );
}

const QUICK_ACTIONS = [
  { href: "/admin/pos",         icon: Monitor,        label: "New Sale" },
  { href: "/admin/repairs",     icon: Wrench,         label: "New Repair" },
  { href: "/admin/leads",       icon: MessageCircle,  label: "Log Lead" },
  { href: "/admin/mpesa",       icon: Smartphone,     label: "Record M-Pesa" },
  { href: "/admin/trade-in",    icon: ArrowLeftRight, label: "Trade-In" },
  { href: "/admin/quotations",  icon: FileText,       label: "Quotation" },
  { href: "/admin/procurement", icon: Truck,          label: "Purchase Order" },
  { href: "/admin/warranties",  icon: ShieldCheck,    label: "Add Warranty" },
];

export default function AdminDashboardPage() {
  const { data: stats } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: () => apiFetch<any>("/analytics/dashboard"),
  });
  const { data: ordersData } = useQuery({
    queryKey: ["admin", "recent-orders"],
    queryFn: () => apiFetch<any>("/orders?limit=6"),
    refetchInterval: 60000,
  });
  const { data: repairsData } = useQuery({
    queryKey: ["repairs-dashboard"],
    queryFn: () => apiFetch<any>("/repairs?limit=8"),
    refetchInterval: 60000,
  });
  const { data: leadsData } = useQuery({
    queryKey: ["leads-new"],
    queryFn: () => apiFetch<any>("/leads?status=new"),
    refetchInterval: 60000,
  });
  const { data: mpesaData } = useQuery({
    queryKey: ["mpesa-unmatched"],
    queryFn: () => apiFetch<any>("/mpesa?status=unmatched"),
    refetchInterval: 60000,
  });
  const { data: inventoryData } = useQuery({
    queryKey: ["inventory-low"],
    queryFn: () => apiFetch<any>("/inventory?lowStock=true&limit=5"),
    refetchInterval: 120000,
  });
  const { data: warrantiesData } = useQuery({
    queryKey: ["warranties-expiring"],
    queryFn: () => apiFetch<any>("/warranties?status=active"),
    refetchInterval: 120000,
  });

  const activeRepairs = (repairsData?.repairs ?? []).filter((r: any) =>
    !["completed", "cancelled", "collected"].includes(r.status)
  );
  const newLeads = leadsData?.leads ?? [];
  const unmatchedMpesa = mpesaData?.transactions?.length ?? 0;
  const lowStockItems = inventoryData?.items ?? [];
  const expiringSoon = (warrantiesData?.warranties ?? []).filter((w: any) => !w.isExpired && w.daysRemaining <= 30);
  const recentOrders = ordersData?.orders ?? [];

  const today = new Date().toLocaleDateString("en-KE", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const alerts = [
    unmatchedMpesa > 0 && { href: "/admin/mpesa",     count: unmatchedMpesa,        label: `unmatched M-Pesa payment${unmatchedMpesa !== 1 ? "s" : ""}`,        urgent: false },
    newLeads.length > 0 && { href: "/admin/leads",     count: newLeads.length,        label: `new WhatsApp lead${newLeads.length !== 1 ? "s" : ""}`,                urgent: false },
    lowStockItems.length > 0 && { href: "/admin/inventory",  count: lowStockItems.length,   label: `low-stock item${lowStockItems.length !== 1 ? "s" : ""}`,             urgent: true },
    expiringSoon.length > 0 && { href: "/admin/warranties", count: expiringSoon.length,    label: `warrant${expiringSoon.length !== 1 ? "ies" : "y"} expiring soon`,  urgent: false },
  ].filter(Boolean) as any[];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6 max-w-[1200px]">

        {/* Page header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-zinc-400 mb-0.5">{today}</p>
            <h1 className="text-lg font-semibold text-zinc-900">Overview</h1>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
          </div>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="space-y-2">
            {alerts.map((a, i) => <Alert key={i} {...a} />)}
          </div>
        )}

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiCard label="Revenue" value={stats?.totalRevenue ? kes(stats.totalRevenue) : "—"} sub="All channels" />
          <KpiCard label="Orders" value={stats?.totalOrders ?? "—"} sub="Online" href="/admin/orders" />
          <KpiCard label="Customers" value={stats?.totalCustomers ?? "—"} sub="Registered" href="/admin/customers" />
          <KpiCard label="Products" value={stats?.totalProducts ?? "—"} sub="In catalogue" href="/admin/products" />
          <KpiCard label="Active Repairs" value={activeRepairs.length} href="/admin/repairs" />
          <KpiCard label="New Leads" value={newLeads.length} sub="WhatsApp" href="/admin/leads" />
          <KpiCard label="Unmatched M-Pesa" value={unmatchedMpesa} sub="Needs matching" href="/admin/mpesa" />
          <KpiCard label="Low Stock" value={lowStockItems.length} sub="Items to reorder" href="/admin/inventory" />
        </div>

        {/* Quick actions */}
        <div>
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-3">Quick actions</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_ACTIONS.map(a => {
              const Icon = a.icon;
              return (
                <Link key={a.href} href={a.href}>
                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-zinc-200 rounded-md text-sm font-medium text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 transition-colors cursor-pointer">
                    <Icon className="h-3.5 w-3.5 text-zinc-400" />
                    {a.label}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Activity panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Active repairs */}
          <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
              <p className="text-sm font-semibold text-zinc-900">Active Repairs</p>
              <Link href="/admin/repairs">
                <span className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                  View all <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </div>
            {activeRepairs.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-zinc-400">No active repairs</p>
            ) : (
              <div className="divide-y divide-zinc-50">
                {activeRepairs.slice(0, 6).map((r: any) => (
                  <div key={r.id} className="flex items-center gap-3 px-4 py-2.5">
                    <Dot status={r.status} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-900 truncate">
                        {r.customerName}
                      </p>
                      <p className="text-xs text-zinc-500 truncate">
                        {r.deviceBrand} {r.deviceModel} · {r.problemDescription}
                      </p>
                    </div>
                    <span className="text-xs text-zinc-500 flex-shrink-0 capitalize">
                      {r.status.replace(/_/g, " ")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent orders */}
          <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
              <p className="text-sm font-semibold text-zinc-900">Recent Orders</p>
              <Link href="/admin/orders">
                <span className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                  View all <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-zinc-400">No recent orders</p>
            ) : (
              <div className="divide-y divide-zinc-50">
                {recentOrders.slice(0, 6).map((o: any) => (
                  <div key={o.id} className="flex items-center gap-3 px-4 py-2.5">
                    <Dot status={o.status} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-900 truncate">
                        {o.customerName || "Guest"}
                      </p>
                      <p className="text-xs text-zinc-500">{o.orderNumber || `#${o.id}`}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-zinc-900">{kes(o.total)}</p>
                      <p className="text-xs text-zinc-400 capitalize">{o.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* New leads preview */}
        {newLeads.length > 0 && (
          <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
              <p className="text-sm font-semibold text-zinc-900">New WhatsApp Leads</p>
              <Link href="/admin/leads">
                <span className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                  Pipeline <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </div>
            <div className="divide-y divide-zinc-50">
              {newLeads.slice(0, 4).map((l: any) => (
                <div key={l.id} className="flex items-start gap-3 px-4 py-3">
                  <div className="h-7 w-7 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-semibold text-zinc-600 flex-shrink-0 mt-0.5">
                    {l.customerName?.[0]?.toUpperCase() ?? "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-900">{l.customerName} · {l.phone}</p>
                    <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{l.interest}</p>
                  </div>
                  {l.budget && (
                    <span className="text-xs font-semibold text-zinc-700 flex-shrink-0">{kes(l.budget)}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
