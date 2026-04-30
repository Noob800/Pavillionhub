import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";

const config: SEOPageConfig = {
  seo: {
    title: "Desktop Computers in Kenya | Custom PCs & Workstations — Pavillion Hub",
    description: "Buy desktop computers in Kenya with KES pricing. Gaming PCs, workstations, all-in-ones, and custom builds. Free delivery in Nairobi. 1-year warranty included.",
    canonical: "/desktops",
  },
  breadcrumbs: [{ name: "Desktops", href: "/desktops" }],
  hero: {
    eyebrow: "Desktop Computers Kenya 🇰🇪",
    title: "Powerful Desktop PCs",
    titleHighlight: "Built for Kenya.",
    description: "Gaming rigs, professional workstations, home office PCs, and custom builds — all with KES pricing and full warranty support in Nairobi.",
    cta: { label: "Shop Desktops", href: "/products?category=desktops" },
    stats: [
      { value: "100+", label: "Desktop models" },
      { value: "Custom", label: "Build service" },
      { value: "1-Year", label: "Warranty" },
      { value: "Same-day", label: "Nairobi delivery" },
    ],
  },
  filter: { category: "desktops", limit: 12 },
  useCases: [
    { icon: "🎮", title: "Gaming PCs", description: "RTX 4070/4080 builds, fast DDR5 RAM, NVMe SSD. Dominate every game title.", href: "/collections/gaming-laptops" },
    { icon: "🎬", title: "Video Editing Workstations", description: "Dual-monitor ready, 64GB RAM, massive storage for 4K video and post-production work." },
    { icon: "🏢", title: "Office Desktop PCs", description: "Reliable, budget-friendly desktops for everyday business tasks. Windows 11 Pro included." },
    { icon: "🖥️", title: "All-in-One Computers", description: "Space-saving all-in-ones ideal for reception desks, home offices, and schools." },
    { icon: "🔬", title: "Research & Engineering", description: "High-core-count Ryzen Threadripper or Intel Xeon workstations for demanding computation." },
    { icon: "🛠️", title: "Custom Builds", description: "Tell us your spec and budget; we'll build and configure your perfect machine." },
  ],
  faqs: [
    { question: "Can I get a custom PC built in Nairobi?", answer: "Yes! Pavillion Hub offers custom PC builds. Tell us your budget in KES and intended use, and our technicians will source components and assemble your ideal machine, fully tested with warranty." },
    { question: "Is a desktop or laptop better value in Kenya?", answer: "Desktops typically offer more performance per shilling. For the same budget, a desktop will have a faster processor, more RAM, larger storage, and a better GPU than an equivalent laptop. If you need mobility, a laptop is necessary; otherwise, a desktop is better value." },
    { question: "What brands of desktop computers are available in Kenya?", answer: "Pavillion Hub stocks HP, Dell, Lenovo, ASUS, and Acer desktops alongside custom-built gaming and workstation PCs using Intel, AMD, and NVIDIA components." },
    { question: "Do desktop computers come with Windows in Kenya?", answer: "Most brand desktops come with Windows 11 Home or Pro pre-installed. Some come without an OS — we can install genuine Windows for you at an additional cost." },
  ],
  relatedLinksTitle: "Related Pages",
  relatedLinks: [
    { href: "/laptops", label: "Laptops in Kenya" },
    { href: "/accessories", label: "Monitors & Accessories" },
    { href: "/it-upgrades", label: "PC Upgrades" },
    { href: "/repairs-nairobi", label: "PC Repair Nairobi" },
    { href: "/business-it", label: "Business IT Solutions" },
  ],
};

export default function DesktopsPage() {
  return <SEOPageLayout config={config} />;
}
