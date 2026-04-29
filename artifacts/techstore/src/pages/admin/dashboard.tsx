import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { Link } from "wouter";
import {
  TrendingUp, ShoppingCart, Users, Package, Wrench, MessageCircle,
  Smartphone, ArrowRight, AlertTriangle, Clock, CheckCircle2, Zap,
  Monitor, ArrowLeftRight, Truck, ShieldCheck, FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";

function formatKES(v?: number | null) {
  if (!v && v !== 0) return "KES —";
  return `KES ${v.toLocaleString()}`;
}

function StatCard({
  label, value, sub, icon: Icon, color, href,
}: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; color: string; href?: string;
}) {
  const inner = (
    <div className={cn(
      "bg-white rounded-xl border border-zinc-200 p-5 hover:shadow-md transition-shadow flex flex-col gap-3 group",
      href && "cursor-pointer hover:border-blue-200"
    )}>
      <div className="flex items-center justify-between">
        <div className={cn("p-2 rounded-lg", color)}>
          <Icon className="h-4 w-4" />
        </div>
        {href && <ArrowRight className="h-4 w-4 text-zinc-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />}
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{label}</p>
        <p className="text-2xl font-extrabold text-zinc-900">{value}</p>
        {sub && <p className="text-[12px] text-zinc-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

function QuickAction({ href, icon: Icon, label, color }: { href: string; icon: React.ElementType; label: string; color: string }) {
  return (
    <Link href={href}>
      <div className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border bg-white hover:shadow-md transition-all cursor-pointer group border-zinc-200 hover:border-blue-200")}>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[12px] font-bold text-zinc-700 text-center leading-tight">{label}</span>
      </div>
    </Link>
  );
}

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
    queryKey: ["repairs", "active"],
    queryFn: () => apiFetch<any>("/repairs?limit=5"),
    refetchInterval: 60000,
  });

  const { data: leadsData } = useQuery({
    queryKey: ["leads", "new"],
    queryFn: () => apiFetch<any>("/leads?status=new"),
    refetchInterval: 60000,
  });

  const { data: inventoryData } = useQuery({
    queryKey: ["inventory", "low-stock"],
    queryFn: () => apiFetch<any>("/inventory?lowStock=true&limit=5"),
    refetchInterval: 120000,
  });

  const { data: mpesaData } = useQuery({
    queryKey: ["mpesa", "unmatched"],
    queryFn: () => apiFetch<any>("/mpesa?status=unmatched&limit=50"),
    refetchInterval: 60000,
  });

  const { data: warrantiesData } = useQuery({
    queryKey: ["warranties", "expiring"],
    queryFn: () => apiFetch<any>("/warranties?status=active"),
    refetchInterval: 120000,
  });

  const activeRepairs = repairsData?.repairs?.filter((r: any) => !["completed", "cancelled", "collected"].includes(r.status)) ?? [];
  const newLeads = leadsData?.leads ?? [];
  const unmatchedMpesa = mpesaData?.transactions?.length ?? 0;
  const lowStockItems = inventoryData?.items ?? [];
  const expiringSoon = warrantiesData?.warranties?.filter((w: any) => !w.isExpired && w.daysRemaining <= 30) ?? [];
  const recentOrders = ordersData?.orders ?? [];

  const now = new Date();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";
  const today = now.toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <AdminLayout>
      <div className="p-6 space-y-8 max-w-[1400px]">

        {/* Welcome header */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{today}</p>
            <h1 className="text-3xl font-extrabold text-zinc-900">{greeting} 👋</h1>
            <p className="text-zinc-500 mt-1">Here's what's happening at Pavillion Hub today.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[12px] text-zinc-500">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            System live
          </div>
        </div>

        {/* Alerts bar */}
        {(unmatchedMpesa > 0 || newLeads.length > 0 || lowStockItems.length > 0 || expiringSoon.length > 0) && (
          <div className="flex flex-wrap gap-3">
            {unmatchedMpesa > 0 && (
              <Link href="/admin/mpesa">
                <div className="flex items-center gap-2 px-3 py-2 bg-orange-50 border border-orange-200 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="text-[13px] font-semibold text-orange-800">{unmatchedMpesa} unmatched M-Pesa payment{unmatchedMpesa !== 1 ? "s" : ""}</span>
                  <ArrowRight className="h-3 w-3 text-orange-400" />
                </div>
              </Link>
            )}
            {newLeads.length > 0 && (
              <Link href="/admin/leads">
                <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                  <MessageCircle className="h-4 w-4 text-green-500" />
                  <span className="text-[13px] font-semibold text-green-800">{newLeads.length} new WhatsApp lead{newLeads.length !== 1 ? "s" : ""}</span>
                  <ArrowRight className="h-3 w-3 text-green-400" />
                </div>
              </Link>
            )}
            {lowStockItems.length > 0 && (
              <Link href="/admin/inventory">
                <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-lg cursor-pointer hover:bg-red-100 transition-colors">
                  <Package className="h-4 w-4 text-red-500" />
                  <span className="text-[13px] font-semibold text-red-800">{lowStockItems.length} low stock item{lowStockItems.length !== 1 ? "s" : ""}</span>
                  <ArrowRight className="h-3 w-3 text-red-400" />
                </div>
              </Link>
            )}
            {expiringSoon.length > 0 && (
              <Link href="/admin/warranties">
                <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg cursor-pointer hover:bg-yellow-100 transition-colors">
                  <ShieldCheck className="h-4 w-4 text-yellow-500" />
                  <span className="text-[13px] font-semibold text-yellow-800">{expiringSoon.length} warrant{expiringSoon.length !== 1 ? "ies" : "y"} expiring soon</span>
                  <ArrowRight className="h-3 w-3 text-yellow-400" />
                </div>
              </Link>
            )}
          </div>
        )}

        {/* KPI cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <StatCard label="Total Revenue" value={stats?.totalRevenue ? formatKES(stats.totalRevenue) : "KES 0"} sub="All channels" icon={TrendingUp} color="bg-blue-50 text-blue-600" />
          <StatCard label="Orders" value={stats?.totalOrders ?? 0} sub="Online orders" icon={ShoppingCart} color="bg-purple-50 text-purple-600" href="/admin/orders" />
          <StatCard label="Customers" value={stats?.totalCustomers ?? 0} sub="Registered users" icon={Users} color="bg-emerald-50 text-emerald-600" href="/admin/customers" />
          <StatCard label="Active Repairs" value={activeRepairs.length} sub="Jobs in progress" icon={Wrench} color="bg-orange-50 text-orange-600" href="/admin/repairs" />
          <StatCard label="New Leads" value={newLeads.length} sub="WhatsApp pending" icon={MessageCircle} color="bg-green-50 text-green-600" href="/admin/leads" />
          <StatCard label="Unmatched M-Pesa" value={unmatchedMpesa} sub="Needs reconciliation" icon={Smartphone} color="bg-yellow-50 text-yellow-600" href="/admin/mpesa" />
          <StatCard label="Products" value={stats?.totalProducts ?? 0} sub="In catalogue" icon={Package} color="bg-indigo-50 text-indigo-600" href="/admin/products" />
          <StatCard label="Low Stock" value={lowStockItems.length} sub="Items to reorder" icon={AlertTriangle} color="bg-red-50 text-red-500" href="/admin/inventory" />
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            <QuickAction href="/admin/pos"         icon={Monitor}        label="New Sale"         color="bg-blue-50 text-blue-600" />
            <QuickAction href="/admin/repairs"     icon={Wrench}         label="New Repair"       color="bg-orange-50 text-orange-600" />
            <QuickAction href="/admin/leads"       icon={MessageCircle}  label="Log Lead"         color="bg-green-50 text-green-600" />
            <QuickAction href="/admin/mpesa"       icon={Smartphone}     label="Record M-Pesa"    color="bg-emerald-50 text-emerald-600" />
            <QuickAction href="/admin/trade-in"    icon={ArrowLeftRight} label="Trade-In"         color="bg-purple-50 text-purple-600" />
            <QuickAction href="/admin/quotations"  icon={FileText}       label="Quotation"        color="bg-indigo-50 text-indigo-600" />
            <QuickAction href="/admin/procurement" icon={Truck}          label="Purchase Order"   color="bg-cyan-50 text-cyan-600" />
            <QuickAction href="/admin/warranties"  icon={ShieldCheck}    label="Add Warranty"     color="bg-teal-50 text-teal-600" />
          </div>
        </div>

        {/* Activity split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Active repair jobs */}
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
              <h3 className="font-bold text-zinc-900 flex items-center gap-2"><Wrench className="h-4 w-4 text-orange-500" /> Active Repairs</h3>
              <Link href="/admin/repairs">
                <span className="text-[12px] text-blue-600 font-semibold hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></span>
              </Link>
            </div>
            <div className="divide-y divide-zinc-50">
              {activeRepairs.length === 0 ? (
                <div className="px-5 py-8 text-center text-zinc-400 text-sm">No active repair jobs</div>
              ) : activeRepairs.slice(0, 5).map((r: any) => (
                <div key={r.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="h-8 w-8 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                    <Wrench className="h-3.5 w-3.5 text-orange-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-zinc-900 truncate">{r.customerName} · {r.deviceBrand} {r.deviceModel}</p>
                    <p className="text-[11px] text-zinc-500 truncate">{r.problemDescription}</p>
                  </div>
                  <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0",
                    r.status === "in_repair" ? "bg-blue-50 text-blue-700" :
                    r.status === "ready" ? "bg-emerald-50 text-emerald-700" :
                    r.status === "awaiting_parts" ? "bg-orange-50 text-orange-700" :
                    "bg-zinc-100 text-zinc-600")}>
                    {r.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
              <h3 className="font-bold text-zinc-900 flex items-center gap-2"><ShoppingCart className="h-4 w-4 text-purple-500" /> Recent Orders</h3>
              <Link href="/admin/orders">
                <span className="text-[12px] text-blue-600 font-semibold hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></span>
              </Link>
            </div>
            <div className="divide-y divide-zinc-50">
              {recentOrders.length === 0 ? (
                <div className="px-5 py-8 text-center text-zinc-400 text-sm">No recent orders</div>
              ) : recentOrders.slice(0, 5).map((o: any) => (
                <div key={o.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="h-8 w-8 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="h-3.5 w-3.5 text-purple-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-zinc-900">{o.customerName || "Guest"}</p>
                    <p className="text-[11px] text-zinc-500">{o.orderNumber || `#${o.id}`}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[13px] font-bold text-zinc-900">{formatKES(o.total)}</p>
                    <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                      o.status === "completed" ? "bg-emerald-50 text-emerald-700" :
                      o.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                      "bg-zinc-100 text-zinc-600")}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* WhatsApp leads mini pipeline */}
        {newLeads.length > 0 && (
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
              <h3 className="font-bold text-zinc-900 flex items-center gap-2"><MessageCircle className="h-4 w-4 text-green-500" /> New WhatsApp Leads</h3>
              <Link href="/admin/leads">
                <span className="text-[12px] text-blue-600 font-semibold hover:underline flex items-center gap-1">Pipeline <ArrowRight className="h-3 w-3" /></span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-zinc-100">
              {newLeads.slice(0, 3).map((l: any) => (
                <div key={l.id} className="p-4">
                  <p className="font-bold text-zinc-900 text-[13px]">{l.customerName}</p>
                  <p className="text-[12px] text-zinc-500 mb-1">{l.phone}</p>
                  <p className="text-[13px] text-zinc-700 line-clamp-2">{l.interest}</p>
                  {l.budget && <p className="text-[12px] font-bold text-blue-700 mt-1">Budget: {formatKES(l.budget)}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
