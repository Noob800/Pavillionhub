import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Box, FileText,
  Monitor, Tag, BarChart3, LogOut, ChevronDown, Menu, Wrench,
  ArrowLeftRight, Smartphone, CreditCard, MessageCircle, Truck,
  ShieldCheck, Globe, Megaphone, Settings, Search, X, Zap, Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

/* ── Nav data ───────────────────────────────────────────────── */
const NAV_GROUPS = [
  {
    label: "Command Centre",
    items: [
      { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/admin/pos", icon: Monitor, label: "POS & Sales" },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/admin/repairs", icon: Wrench, label: "Repairs" },
      { href: "/admin/trade-in", icon: ArrowLeftRight, label: "Trade-In" },
      { href: "/admin/leads", icon: MessageCircle, label: "WhatsApp Leads" },
      { href: "/admin/warranties", icon: ShieldCheck, label: "Warranties" },
    ],
  },
  {
    label: "Commerce",
    items: [
      { href: "/admin/orders", icon: ShoppingCart, label: "Orders" },
      { href: "/admin/customers", icon: Users, label: "Customers" },
      { href: "/admin/quotations", icon: FileText, label: "Quotations" },
    ],
  },
  {
    label: "Finance",
    items: [
      { href: "/admin/mpesa", icon: Smartphone, label: "M-Pesa" },
      { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
    ],
  },
  {
    label: "Inventory & Supply",
    items: [
      { href: "/admin/inventory", icon: Box, label: "Inventory" },
      { href: "/admin/procurement", icon: Truck, label: "Procurement" },
    ],
  },
  {
    label: "Website",
    items: [
      { href: "/admin/products", icon: Package, label: "Products" },
      { href: "/admin/promotions", icon: Tag, label: "Promotions" },
    ],
  },
];

/* ── Nav item ───────────────────────────────────────────────── */
function NavItem({
  href, icon: Icon, label, active, collapsed,
}: { href: string; icon: React.ElementType; label: string; active: boolean; collapsed: boolean }) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all cursor-pointer",
        active
          ? "bg-blue-600 text-white shadow-sm"
          : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100",
        collapsed && "justify-center px-2"
      )}>
        <Icon className={cn("flex-shrink-0", collapsed ? "h-5 w-5" : "h-4 w-4")} />
        {!collapsed && <span className="truncate">{label}</span>}
      </div>
    </Link>
  );
}

/* ── Nav group ──────────────────────────────────────────────── */
function NavGroup({
  label, items, location, collapsed,
}: { label: string; items: typeof NAV_GROUPS[0]["items"]; location: string; collapsed: boolean }) {
  const [open, setOpen] = useState(true);
  const hasActive = items.some(i => location === i.href);

  if (collapsed) {
    return (
      <div className="flex flex-col gap-0.5 py-2 border-b border-zinc-800 last:border-0">
        {items.map(item => (
          <NavItem key={item.href} {...item} active={location === item.href} collapsed />
        ))}
      </div>
    );
  }

  return (
    <div className="py-2 border-b border-zinc-800/60 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-400 transition-colors"
      >
        {label}
        <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="flex flex-col gap-0.5 mt-1">
          {items.map(item => (
            <NavItem key={item.href} {...item} active={location === item.href} collapsed={false} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Sidebar content ────────────────────────────────────────── */
function SidebarContent({ location, collapsed = false }: { location: string; collapsed?: boolean }) {
  return (
    <div className="flex flex-col h-full bg-zinc-950">
      {/* Header */}
      <div className={cn(
        "flex items-center border-b border-zinc-800 flex-shrink-0",
        collapsed ? "h-[60px] justify-center" : "h-[60px] px-4 gap-3"
      )}>
        <img src="/pavillion-icon.png" alt="Pavillion Hub" className="h-8 w-8 object-contain flex-shrink-0" />
        {!collapsed && (
          <div>
            <p className="text-[14px] font-extrabold text-white tracking-tight leading-none">
              PAVILLION<span className="text-blue-400">HUB</span>
            </p>
            <p className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider mt-0.5">Business ERP</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {NAV_GROUPS.map(group => (
            <NavGroup key={group.label} {...group} location={location} collapsed={collapsed} />
          ))}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className={cn("flex-shrink-0 border-t border-zinc-800 p-3", collapsed && "flex justify-center")}>
        <Link href="/">
          <div className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all cursor-pointer",
            collapsed && "justify-center px-2"
          )}>
            <Globe className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>View Store</span>}
          </div>
        </Link>
      </div>
    </div>
  );
}

/* ── Main layout ────────────────────────────────────────────── */
export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-zinc-50">
      {/* Desktop sidebar */}
      <aside className={cn(
        "hidden lg:flex flex-col flex-shrink-0 transition-all duration-200 border-r border-zinc-800",
        collapsed ? "w-[56px]" : "w-[220px]"
      )}>
        <SidebarContent location={location} collapsed={collapsed} />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute left-0 bottom-20 hidden lg:flex items-center justify-center w-5 h-8 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 rounded-r-md transition-colors"
          style={{ left: collapsed ? 44 : 208 }}
        >
          <ChevronDown className={cn("h-3 w-3 transition-transform", collapsed ? "-rotate-90" : "rotate-90")} />
        </button>
      </aside>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden flex h-[60px] items-center gap-3 border-b border-zinc-200 bg-white px-4 flex-shrink-0">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[220px] border-r-0">
              <SidebarContent location={location} />
            </SheetContent>
          </Sheet>
          <img src="/pavillion-icon.png" alt="" className="h-7 w-7 object-contain" />
          <span className="font-extrabold text-[15px] text-zinc-900">
            PAVILLION<span className="text-blue-600">HUB</span>
          </span>
          <span className="ml-1 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">ERP</span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-zinc-50">
          {children}
        </main>
      </div>
    </div>
  );
}
