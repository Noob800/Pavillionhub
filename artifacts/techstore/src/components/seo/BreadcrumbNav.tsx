import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface Crumb {
  name: string;
  href?: string;
}

interface BreadcrumbNavProps {
  crumbs: Crumb[];
  className?: string;
  light?: boolean;
}

export function BreadcrumbNav({ crumbs, className, light = false }: BreadcrumbNavProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1 text-[12px] font-medium flex-wrap",
        light ? "text-zinc-300" : "text-zinc-500",
        className
      )}
    >
      <Link href="/">
        <span className={cn(
          "flex items-center gap-1 transition-colors cursor-pointer",
          light ? "hover:text-white" : "hover:text-zinc-900"
        )}>
          <Home className="h-3 w-3" />
          <span className="sr-only">Home</span>
        </span>
      </Link>

      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className={cn("h-3 w-3 flex-shrink-0", light ? "text-zinc-500" : "text-zinc-300")} />
          {crumb.href && i < crumbs.length - 1 ? (
            <Link href={crumb.href}>
              <span className={cn("cursor-pointer transition-colors", light ? "hover:text-white" : "hover:text-zinc-900")}>
                {crumb.name}
              </span>
            </Link>
          ) : (
            <span className={cn(i === crumbs.length - 1 ? (light ? "text-white" : "text-zinc-900") : "")}>
              {crumb.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
