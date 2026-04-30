import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Box, FileText,
  Monitor, Tag, BarChart3, ChevronDown, Menu, Wrench,
  ArrowLeftRight, Smartphone, MessageCircle, Truck,
  ShieldCheck, Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_GROUPS = [
  {
    label: "Command",
    items: [
      { href: "/admin",     icon: LayoutDashboard, label: "Dashboard" },
      { href: "/admin/pos", icon: Monitor,          label: "POS & Sales" },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/admin/repairs",    icon: Wrench,         label: "Repairs" },
      { href: "/admin/trade-in",   icon: ArrowLeftRight, label: "Trade-In" },
      { href: "/admin/leads",      icon: MessageCircle,  label: "Leads" },
      { href: "/admin/warranties", icon: ShieldCheck,    label: "Warranties" },
    ],
  },
  {
    label: "Commerce",
    items: [
      { href: "/admin/orders",     icon: ShoppingCart, label: "Orders" },
      { href: "/admin/customers",  icon: Users,        label: "Customers" },
      { href: "/admin/quotations", icon: FileText,     label: "Quotations" },
    ],
  },
  {
    label: "Finance",
    items: [
      { href: "/admin/mpesa",     icon: Smartphone, label: "M-Pesa" },
      { href: "/admin/analytics", icon: BarChart3,  label: "Analytics" },
    ],
  },
  {
    label: "Supply",
    items: [
      { href: "/admin/inventory",   icon: Box,   label: "Inventory" },
      { href: "/admin/procurement", icon: Truck, label: "Procurement" },
    ],
  },
  {
    label: "Catalogue",
    items: [
      { href: "/admin/products",   icon: Package, label: "Products" },
      { href: "/admin/promotions", icon: Tag,     label: "Promotions" },
      { href: "/admin/seo",        icon: Globe,   label: "SEO Manager" },
    ],
  },
];

function NavItem({ href, icon: Icon, label, active }: {
  href: string; icon: React.ElementType; label: string; active: boolean;
}) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center gap-2.5 px-3 py-[7px] rounded-md text-[13px] font-medium transition-colors cursor-pointer select-none",
        active
          ? "bg-white/10 text-white"
          : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
      )}>
        <Icon className="h-[15px] w-[15px] flex-shrink-0" />
        <span className="truncate leading-none">{label}</span>
        {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0" />}
      </div>
    </Link>
  );
}

function SidebarContent({ location }: { location: string }) {
  return (
    <div className="flex flex-col h-full bg-zinc-950">
      <div className="flex items-center gap-2.5 h-14 px-4 border-b border-zinc-800/80 flex-shrink-0">
        <img src="/pavillion-icon.png" alt="" className="h-7 w-7 object-contain flex-shrink-0" />
        <div>
          <p className="text-[13px] font-bold text-white tracking-tight leading-none">
            PAVILLION<span className="text-blue-400">HUB</span>
          </p>
          <p className="text-[10px] text-zinc-600 font-medium mt-0.5 leading-none">Business ERP</p>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <nav className="p-2 space-y-4 pt-3">
          {NAV_GROUPS.map(group => (
            <div key={group.label}>
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map(item => (
                  <NavItem key={item.href} {...item} active={location === item.href} />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="flex-shrink-0 border-t border-zinc-800/80 p-2">
        <Link href="/">
          <div className="flex items-center gap-2.5 px-3 py-[7px] rounded-md text-[13px] font-medium text-zinc-500 hover:bg-white/5 hover:text-zinc-300 transition-colors cursor-pointer">
            <Globe className="h-[15px] w-[15px] flex-shrink-0" />
            <span>View Store</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-50">
      <aside className="hidden lg:flex flex-col w-[210px] flex-shrink-0 border-r border-zinc-800">
        <SidebarContent location={location} />
      </aside>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="lg:hidden flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 flex-shrink-0">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[210px] border-r-0">
              <SidebarContent location={location} />
            </SheetContent>
          </Sheet>
          <img src="/pavillion-icon.png" alt="" className="h-6 w-6 object-contain" />
          <span className="font-bold text-sm text-zinc-900">
            PAVILLION<span className="text-blue-600">HUB</span>
          </span>
        </header>

        <main className="flex-1 overflow-auto bg-zinc-50">
          {children}
        </main>
      </div>
    </div>
  );
}
