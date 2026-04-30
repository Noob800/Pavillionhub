import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";

const config: SEOPageConfig = {
  seo: {
    title: "Tech Accessories in Kenya | Monitors, Bags, Keyboards — Pavillion Hub Nairobi",
    description: "Shop tech accessories in Kenya — monitors, laptop bags, keyboards, mice, headsets, cables, and more. KES pricing, free delivery in Nairobi on orders over KES 50,000.",
    canonical: "/accessories",
  },
  breadcrumbs: [{ name: "Accessories", href: "/accessories" }],
  hero: {
    eyebrow: "Tech Accessories Nairobi 🇰🇪",
    title: "Complete Your",
    titleHighlight: "Tech Setup.",
    description: "Monitors, laptop bags, mechanical keyboards, gaming mice, webcams, docking stations and more — all stocked in Westlands, Nairobi.",
    cta: { label: "Shop Accessories", href: "/products?category=accessories" },
  },
  filter: { category: "accessories", limit: 12 },
  useCases: [
    { icon: "🖥️", title: "External Monitors", description: "4K, ultrawide, and curved displays from LG, Samsung, and ASUS for productivity and gaming." },
    { icon: "🎒", title: "Laptop Bags & Cases", description: "Stylish and protective carry cases, sleeves, and backpacks for all laptop sizes." },
    { icon: "⌨️", title: "Keyboards & Mice", description: "Mechanical keyboards, wireless mice, and ergonomic accessories for comfortable working." },
    { icon: "🎧", title: "Headsets & Audio", description: "Conference headsets, noise-cancelling headphones, and webcams for remote work and calls." },
    { icon: "🔌", title: "Hubs & Docking Stations", description: "Expand your ports with USB-C hubs and docking stations compatible with all laptops." },
    { icon: "🔋", title: "Power & Cables", description: "Power banks, chargers, HDMI cables, and adapters. Never run out of power again." },
  ],
  faqs: [
    { question: "Where can I buy laptop accessories in Nairobi?", answer: "Pavillion Hub in Westlands stocks a wide range of genuine laptop accessories including monitors, keyboard, mice, bags, chargers, and cables with KES pricing and warranty." },
    { question: "Are the accessories at Pavillion Hub genuine?", answer: "Yes. We stock only genuine products from authorised distributors. All accessories come with manufacturer warranty and receipts for proof of purchase." },
  ],
  relatedLinksTitle: "Related Guides",
  relatedLinks: [
    { href: "/laptops", label: "Laptops in Kenya" },
    { href: "/desktops", label: "Desktop Computers" },
    { href: "/it-upgrades", label: "Upgrade Your PC" },
  ],
};

export default function AccessoriesPage() {
  return <SEOPageLayout config={config} />;
}
