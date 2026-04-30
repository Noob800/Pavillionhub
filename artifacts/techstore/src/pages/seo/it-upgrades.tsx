import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";

const config: SEOPageConfig = {
  seo: {
    title: "RAM & SSD Upgrades Nairobi | Laptop & PC Upgrade Service — Pavillion Hub",
    description: "Upgrade your laptop or PC in Nairobi. RAM upgrade, SSD replacement, battery swap, and cooling service. Fast same-day service in Westlands. KES pricing with warranty.",
    canonical: "/it-upgrades",
  },
  breadcrumbs: [{ name: "IT Upgrades", href: "/it-upgrades" }],
  hero: {
    eyebrow: "Upgrade Services Nairobi 🇰🇪",
    title: "Double Your Speed.",
    titleHighlight: "Upgrade Today.",
    description: "RAM, SSD, battery, and cooling upgrades for laptops and desktops. Faster than buying new — same-day service in Westlands, Nairobi.",
    cta: { label: "Book an Upgrade", href: "/services/upgrades" },
    stats: [
      { value: "2×", label: "Speed boost typical" },
      { value: "Same-day", label: "Service available" },
      { value: "3-Month", label: "Parts warranty" },
      { value: "KES 3,500", label: "RAM upgrade from" },
    ],
  },
  filter: { category: "components", limit: 8 },
  useCases: [
    { icon: "🚀", title: "RAM Upgrade (4GB → 16GB)", description: "Eliminate lag and multitask smoothly. RAM upgrades are the most cost-effective performance boost.", href: "/services/upgrades" },
    { icon: "💾", title: "HDD to SSD Upgrade", description: "Replace your slow hard drive with a fast NVMe SSD. Boot in under 10 seconds.", href: "/services/upgrades" },
    { icon: "🔋", title: "Battery Replacement", description: "Restore all-day battery life to your laptop without buying a new one.", href: "/services/upgrades" },
    { icon: "🌡️", title: "Thermal Upgrade & Cleaning", description: "New thermal paste, cleaned fans — fix overheating and unlock hidden performance." },
    { icon: "🖥️", title: "Desktop Component Upgrades", description: "GPU upgrade, CPU replacement, PSU swap — make your desktop relevant again." },
    { icon: "🌐", title: "Network Card Upgrade", description: "Add WiFi 6 or upgrade from Ethernet to high-speed wireless in desktops." },
  ],
  faqs: [
    { question: "How much does a RAM upgrade cost in Nairobi?", answer: "RAM upgrades at Pavillion Hub start from KES 3,500 for 8GB DDR4. Upgrading from 4GB to 16GB typically costs KES 5,000–8,000 including installation and testing." },
    { question: "Is upgrading RAM worth it in 2025?", answer: "Absolutely. If your laptop or PC feels slow when running Chrome, Office, or multiple apps simultaneously, upgrading from 4GB or 8GB to 16GB RAM is one of the best-value improvements you can make." },
    { question: "How long does an SSD upgrade take?", answer: "An SSD upgrade with data migration takes approximately 1–2 hours at our Westlands centre. The difference in boot speed and app launch times is immediately noticeable." },
    { question: "Will upgrading my laptop void the warranty?", answer: "In most cases, user-accessible components like RAM and SSD can be upgraded without voiding the manufacturer warranty. Our technicians follow manufacturer guidelines to ensure your warranty remains intact." },
  ],
  relatedLinksTitle: "Related Services",
  relatedLinks: [
    { href: "/repairs-nairobi", label: "Laptop Repair Nairobi" },
    { href: "/services/upgrades", label: "Book an Upgrade", badge: "Fast" },
    { href: "/laptops", label: "Buy a New Laptop" },
    { href: "/business-it", label: "Business IT Solutions" },
  ],
};

export default function ItUpgradesPage() {
  return <SEOPageLayout config={config} />;
}
