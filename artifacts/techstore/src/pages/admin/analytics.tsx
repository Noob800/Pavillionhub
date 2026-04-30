import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

function kes(v: any) {
  const n = parseFloat(v);
  if (isNaN(n)) return "—";
  return `KES ${n.toLocaleString()}`;
}

const PIE_DATA = [
  { name: "Laptops",     value: 400 },
  { name: "Phones",      value: 300 },
  { name: "Accessories", value: 200 },
  { name: "Tablets",     value: 100 },
];
const PIE_COLORS = ["#2563eb", "#0891b2", "#6366f1", "#8b5cf6"];

function KpiCard({ label, value, sub }: { label: string; value: any; sub?: string }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-lg p-4">
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-semibold text-zinc-900 leading-none">{value ?? "—"}</p>
      {sub && <p className="text-xs text-zinc-400 mt-1">{sub}</p>}
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState("30d");

  const { data: revenueData, isLoading: revLoading } = useQuery({
    queryKey: ["admin", "analytics", "revenue", period],
    queryFn: () => apiFetch<any[]>(`/analytics/revenue?period=${period}`),
  });
  const { data: topProducts, isLoading: prodLoading } = useQuery({
    queryKey: ["admin", "analytics", "top-products"],
    queryFn: () => apiFetch<any[]>("/analytics/top-products"),
  });
  const { data: stats } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: () => apiFetch<any>("/analytics/dashboard"),
  });

  return (
    <AdminLayout>
      <div className="p-6 space-y-6 max-w-screen-xl">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Analytics</h1>
            <p className="text-sm text-zinc-400 mt-0.5">Store performance overview</p>
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="h-9 w-36 text-sm border-zinc-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiCard label="Revenue" value={stats?.totalRevenue ? kes(stats.totalRevenue) : "KES 0"} sub="All time" />
          <KpiCard label="Orders" value={stats?.totalOrders} sub="All time" />
          <KpiCard label="Customers" value={stats?.totalCustomers} sub="Registered" />
          <KpiCard label="Products" value={stats?.totalProducts} sub="In catalogue" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-lg p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-1">Revenue over time</p>
            <p className="text-xs text-zinc-400 mb-4">Daily revenue for selected period</p>
            <div className="h-[260px]">
              {revLoading ? <Skeleton className="h-full w-full rounded-lg" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                    <Tooltip
                      contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12 }}
                      formatter={(v: any) => [kes(v), "Revenue"]}
                    />
                    <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="lg:col-span-3 bg-white border border-zinc-200 rounded-lg p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-1">Sales by category</p>
            <p className="text-xs text-zinc-400 mb-4">Revenue distribution</p>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-3">
              {PIE_DATA.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs text-zinc-600">
                  <div className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg p-5">
          <p className="text-sm font-semibold text-zinc-900 mb-1">Best selling products</p>
          <p className="text-xs text-zinc-400 mb-4">Top 5 by sales volume</p>
          <div className="h-[220px]">
            {prodLoading ? <Skeleton className="h-full w-full rounded-lg" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProducts} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8" }} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} />
                  <Bar dataKey="sales" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={36} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
