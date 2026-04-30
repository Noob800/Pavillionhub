import { useRoute } from "wouter";
import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";
import NotFound from "@/pages/not-found";

interface CollectionDef {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroHighlight?: string;
  heroDesc: string;
  eyebrow?: string;
  filter: SEOPageConfig["filter"];
  useCases?: SEOPageConfig["useCases"];
  faqs?: SEOPageConfig["faqs"];
  relatedLinks?: SEOPageConfig["relatedLinks"];
}

const COLLECTIONS: CollectionDef[] = [
  {
    slug: "gaming-laptops",
    seoTitle: "Gaming Laptops in Kenya 2025 | RTX 4060, 4070, 4080 — Pavillion Hub Nairobi",
    seoDescription: "Buy gaming laptops in Kenya with RTX 4060, 4070, and 4080 GPUs. High refresh rate displays, fast DDR5 RAM, NVMe SSD. KES pricing, 1-year warranty, free Nairobi delivery.",
    eyebrow: "Gaming Laptops Kenya 🎮",
    heroTitle: "Gaming Laptops",
    heroHighlight: "Built for Performance.",
    heroDesc: "RTX 4060/4070/4080 powered gaming laptops with fast refresh displays, DDR5 RAM, and NVMe SSDs. All with KES pricing and 1-year warranty.",
    filter: { category: "laptops", tag: "gaming", limit: 12 },
    useCases: [
      { icon: "🎮", title: "AAA Gaming", description: "Ultra settings at 1080p and 1440p on all latest game titles with RTX 4070 and above." },
      { icon: "🎬", title: "Game Streaming", description: "OBS-ready CPU + GPU combinations for streaming while playing without frame drops." },
      { icon: "🏆", title: "Esports Competitive", description: "144Hz+ displays and fast CPUs for competitive titles like Valorant, CS2, and FIFA." },
      { icon: "🎨", title: "Creative Work", description: "RTX GPUs accelerate 3D rendering, video editing, and AI creative tools." },
    ],
    faqs: [
      { question: "What gaming laptops are available in Kenya?", answer: "Pavillion Hub stocks ASUS ROG, Lenovo Legion, HP OMEN, MSI, and Acer Nitro gaming laptops. GPU options range from RTX 4060 to RTX 4090 with prices from KES 110,000 to KES 450,000." },
      { question: "What's a good gaming laptop budget in Kenya in 2025?", answer: "KES 110,000–150,000 gets you a solid RTX 4060 gaming laptop that handles all modern games at 1080p/high settings. For 1440p ultra settings, budget KES 200,000+ for RTX 4070 Ti or above." },
      { question: "Is an RTX 4060 good enough for gaming in Kenya?", answer: "Yes — the RTX 4060 is excellent value in Kenya in 2025, delivering 60+ FPS at 1080p ultra settings in all current game titles and 1440p high settings in many games." },
    ],
    relatedLinks: [
      { href: "/best/gaming-laptops-kenya", label: "Best Gaming Laptops Kenya 2025" },
      { href: "/collections/student-laptops", label: "Student Laptops" },
      { href: "/laptops", label: "All Laptops" },
      { href: "/compare", label: "Compare Gaming Laptops" },
      { href: "/it-upgrades", label: "Upgrade Your Gaming Laptop" },
    ],
  },
  {
    slug: "student-laptops",
    seoTitle: "Student Laptops in Kenya 2025 | Under KES 80,000 for University — Pavillion Hub",
    seoDescription: "Best student laptops in Kenya under KES 80,000. Lightweight, long battery life, durable. HP, Dell, Lenovo, ASUS. Free delivery in Nairobi, 1-year warranty.",
    eyebrow: "Student Laptops Kenya 🎓",
    heroTitle: "Student Laptops",
    heroHighlight: "Learn Without Limits.",
    heroDesc: "Lightweight, long-battery laptops ideal for university and college students in Kenya. From KES 35,000 to KES 80,000 with full warranty.",
    filter: { category: "laptops", tag: "student", maxPriceKES: 85000, limit: 12 },
    useCases: [
      { icon: "📚", title: "Research & Essays", description: "Reliable laptops for writing assignments, research, and Google Docs/Word processing." },
      { icon: "💻", title: "Online Classes & Zoom", description: "Adequate webcam, mic, and RAM for smooth video conferencing on Zoom, Teams, and Google Meet." },
      { icon: "📊", title: "Data Science & Programming", description: "Laptops with 16GB RAM and fast SSD for Python, R, and data science coursework." },
      { icon: "🎨", title: "Graphic Design (KUCCPS)", description: "Colour-accurate displays for art and design students at KCA, Strathmore, and Multimedia University." },
    ],
    faqs: [
      { question: "What is the best student laptop in Kenya under KES 50,000?", answer: "The HP 14 (AMD Ryzen 5), Lenovo IdeaPad 3 Gen 8, and ASUS VivoBook 15 are excellent student laptops under KES 50,000 in Kenya. They offer 8–16GB RAM, 256–512GB SSD, and good battery life." },
      { question: "Is 8GB RAM enough for a student laptop in Kenya?", answer: "8GB RAM is the minimum for 2025. It handles web browsing, Office, and Zoom comfortably. If your course involves programming, data science, or design, opt for 16GB RAM." },
      { question: "Which laptop has the best battery life for students in Kenya?", answer: "Apple MacBook Air M2/M3 leads with 18+ hours, followed by the HP Spectre x360 (14h) and Dell XPS 13 (12h). Among budget options, the Lenovo IdeaPad Slim 5 offers 10+ hours." },
    ],
    relatedLinks: [
      { href: "/best/laptops-for-students-kenya", label: "Best Laptops for Students in Kenya 2025" },
      { href: "/collections/budget-laptops", label: "Budget Laptops Under KES 50k" },
      { href: "/best/laptops-for-programming", label: "Best Laptops for Programming Kenya" },
      { href: "/laptops", label: "All Laptops" },
    ],
  },
  {
    slug: "business-laptops",
    seoTitle: "Business Laptops in Kenya | ThinkPad, EliteBook, XPS — Pavillion Hub Nairobi",
    seoDescription: "Professional business laptops in Kenya. Dell Latitude, HP EliteBook, Lenovo ThinkPad, and MacBook Pro. Secure, fast, and durable. KES pricing, 1-year warranty.",
    eyebrow: "Business Laptops Kenya 💼",
    heroTitle: "Business Laptops",
    heroHighlight: "Professional Grade.",
    heroDesc: "Dell Latitude, HP EliteBook, Lenovo ThinkPad, and MacBook Pro — the most reliable business laptops in Kenya. Built for security, durability, and all-day productivity.",
    filter: { category: "laptops", tag: "business", limit: 12 },
    useCases: [
      { icon: "🔒", title: "Enterprise Security", description: "TPM 2.0, fingerprint readers, IR cameras, and vPro for corporate security compliance." },
      { icon: "✈️", title: "Business Travel", description: "Thin, light, and tough chassis built to MIL-SPEC standards for frequent travellers." },
      { icon: "📊", title: "Finance & Analytics", description: "Fast processors and expandable RAM for Excel, Power BI, and financial modelling." },
      { icon: "🖥️", title: "Multi-monitor Setup", description: "Thunderbolt 4 and USB-C docking station support for dual-monitor office setups." },
    ],
    faqs: [
      { question: "Which business laptop is most popular in Kenya offices?", answer: "Lenovo ThinkPad, Dell Latitude, and HP EliteBook are the most popular business laptops in Kenyan offices. They are known for reliability, security features, and excellent keyboard quality." },
      { question: "Is a MacBook worth it for business in Kenya?", answer: "The MacBook Pro M3/M4 is an excellent business laptop — fast, reliable, and with 15–18 hours of battery life. At KES 180,000–350,000, it's premium but offers unmatched performance and longevity." },
    ],
    relatedLinks: [
      { href: "/best/business-laptops-kenya", label: "Best Business Laptops Kenya 2025" },
      { href: "/business-it", label: "Business IT Solutions" },
      { href: "/laptops", label: "All Laptops" },
      { href: "/compare", label: "Compare Business Laptops" },
    ],
  },
  {
    slug: "budget-laptops",
    seoTitle: "Budget Laptops in Kenya Under KES 50,000 | Best Value 2025 — Pavillion Hub",
    seoDescription: "Best budget laptops in Kenya under KES 50,000. HP, Lenovo, ASUS, and Acer laptops with warranty and free delivery in Nairobi. Find great value at Pavillion Hub.",
    eyebrow: "Budget Laptops Kenya 💰",
    heroTitle: "Great Laptops",
    heroHighlight: "Under KES 50,000.",
    heroDesc: "You don't need to break the bank for a reliable laptop. Our budget picks under KES 50,000 deliver solid performance for school, work, and everyday use.",
    filter: { category: "laptops", maxPriceKES: 50000, sortBy: "price_asc", limit: 12 },
    faqs: [
      { question: "What's a good budget laptop in Kenya?", answer: "The HP 240 G10, Lenovo IdeaPad 1, and ASUS VivoBook Go 14 are excellent budget laptops under KES 40,000 in Kenya. For under KES 50,000, the Lenovo IdeaPad 3 and HP 14s AMD offer better specs." },
      { question: "Should I buy a Chromebook in Kenya?", answer: "Chromebooks are the most affordable laptops in Kenya (from KES 25,000) and work well for online tasks. However, they run ChromeOS rather than Windows, so they won't run Windows-specific software like AutoCAD, Premiere Pro, or most games." },
    ],
    relatedLinks: [
      { href: "/best/laptops-under-50000", label: "Best Laptops Under KES 50,000" },
      { href: "/best/laptops-for-students-kenya", label: "Best Laptops for Students" },
      { href: "/laptops", label: "All Laptops" },
      { href: "/it-upgrades", label: "Upgrade a Secondhand Laptop" },
    ],
  },
  {
    slug: "new-arrivals",
    seoTitle: "New Laptops & Tech Arrivals in Kenya 2025 — Pavillion Hub Nairobi",
    seoDescription: "Shop the latest tech arrivals at Pavillion Hub Nairobi. New laptops, desktops, and accessories with KES pricing. MacBook M4, Dell XPS, and more.",
    eyebrow: "Latest Arrivals 🆕",
    heroTitle: "Fresh Stock.",
    heroHighlight: "Just Arrived.",
    heroDesc: "The newest laptops, desktops, and accessories just landed at Pavillion Hub. Be the first to own the latest tech in Kenya.",
    filter: { sortBy: "newest", limit: 12 },
    relatedLinks: [
      { href: "/laptops", label: "All Laptops" },
      { href: "/desktops", label: "Desktops" },
      { href: "/accessories", label: "Accessories" },
    ],
  },
  {
    slug: "bestsellers",
    seoTitle: "Best-Selling Tech in Kenya 2025 | Most Popular Laptops & Computers — Pavillion Hub",
    seoDescription: "Kenya's most popular laptops and tech products. See what other Kenyans are buying at Pavillion Hub — proven bestsellers with KES pricing and warranty.",
    eyebrow: "Bestsellers Kenya 🏆",
    heroTitle: "Kenya's Most",
    heroHighlight: "Popular Tech.",
    heroDesc: "See what other Kenyans are buying — our top-selling laptops, desktops, and accessories. All tried, tested, and loved.",
    filter: { sortBy: "bestseller", limit: 12 },
    relatedLinks: [
      { href: "/laptops", label: "All Laptops" },
      { href: "/desktops", label: "Desktops" },
      { href: "/accessories", label: "Accessories" },
    ],
  },
];

export default function CollectionPage() {
  const [, params] = useRoute("/collections/:slug");
  const slug = params?.slug ?? "";
  const collection = COLLECTIONS.find(c => c.slug === slug);

  if (!collection) return <NotFound />;

  const config: SEOPageConfig = {
    seo: {
      title: collection.seoTitle,
      description: collection.seoDescription,
      canonical: `/collections/${collection.slug}`,
      faqSchema: collection.faqs,
    },
    breadcrumbs: [
      { name: "Products", href: "/products" },
      { name: collection.heroTitle },
    ],
    hero: {
      eyebrow: collection.eyebrow,
      title: collection.heroTitle,
      titleHighlight: collection.heroHighlight,
      description: collection.heroDesc,
    },
    filter: collection.filter,
    useCases: collection.useCases,
    faqs: collection.faqs,
    relatedLinks: collection.relatedLinks,
    relatedLinksTitle: "Related Guides & Pages",
  };

  return <SEOPageLayout config={config} />;
}
