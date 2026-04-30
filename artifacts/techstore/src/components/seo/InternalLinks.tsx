import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InternalLink {
  href: string;
  label: string;
  description?: string;
  badge?: string;
}

interface InternalLinksProps {
  title?: string;
  links: InternalLink[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function InternalLinks({ title, links, columns = 3, className }: InternalLinksProps) {
  const colClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <section className={cn("py-10", className)}>
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="text-xl font-bold text-zinc-900 mb-6">{title}</h2>
        )}
        <div className={cn("grid gap-3", colClass)}>
          {links.map((link, i) => (
            <Link key={i} href={link.href}>
              <div className="group flex items-center justify-between gap-3 bg-white border border-blue-100 hover:border-blue-400 rounded-xl px-4 py-3.5 transition-all duration-200 cursor-pointer hover:shadow-sm">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-zinc-900 group-hover:text-blue-700 transition-colors truncate">
                      {link.label}
                    </span>
                    {link.badge && (
                      <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full flex-shrink-0">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  {link.description && (
                    <p className="text-[12px] text-zinc-500 mt-0.5 truncate">{link.description}</p>
                  )}
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export const SEO_LINKS = {
  authorityPages: [
    { href: "/laptops", label: "Laptops in Kenya", description: "Full laptop catalogue with KES pricing" },
    { href: "/desktops", label: "Desktop Computers", description: "Custom builds & brand desktops" },
    { href: "/accessories", label: "Tech Accessories", description: "Bags, monitors, keyboards & more" },
    { href: "/repairs-nairobi", label: "Laptop Repairs Nairobi", description: "Same-day walk-in repairs" },
    { href: "/it-upgrades", label: "RAM & SSD Upgrades", description: "Speed up your current device" },
    { href: "/business-it", label: "Business IT Solutions", description: "Fleet pricing & procurement" },
  ],
  collections: [
    { href: "/collections/gaming-laptops", label: "Gaming Laptops", badge: "RTX Ready" },
    { href: "/collections/student-laptops", label: "Student Laptops", badge: "Under KES 80k" },
    { href: "/collections/business-laptops", label: "Business Laptops", description: "Professional grade" },
    { href: "/collections/budget-laptops", label: "Budget Laptops", badge: "Under KES 50k" },
    { href: "/collections/new-arrivals", label: "New Arrivals", description: "Latest stock" },
    { href: "/collections/bestsellers", label: "Bestsellers", description: "Most popular" },
  ],
  programmatic: [
    { href: "/best/laptops-for-students-kenya", label: "Best Laptops for Students in Kenya 2025" },
    { href: "/best/gaming-laptops-kenya", label: "Best Gaming Laptops in Kenya 2025" },
    { href: "/best/laptops-under-50000", label: "Best Laptops Under KES 50,000" },
    { href: "/best/laptops-for-programming", label: "Best Laptops for Programming Kenya" },
    { href: "/best/business-laptops-kenya", label: "Best Business Laptops Kenya" },
    { href: "/best/laptops-under-100000", label: "Best Laptops Under KES 100,000" },
  ],
};
