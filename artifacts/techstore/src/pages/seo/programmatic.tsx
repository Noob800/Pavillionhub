import { useRoute } from "wouter";
import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";
import NotFound from "@/pages/not-found";

interface ProgrammaticPage {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroHighlight?: string;
  heroDesc: string;
  eyebrow: string;
  filter: SEOPageConfig["filter"];
  buyingGuide?: SEOPageConfig["buyingGuide"];
  faqs: SEOPageConfig["faqs"];
  relatedLinks: SEOPageConfig["relatedLinks"];
}

const PAGES: ProgrammaticPage[] = [
  {
    slug: "laptops-for-students-kenya",
    seoTitle: "Best Laptops for Students in Kenya 2025 | University & College — Pavillion Hub",
    seoDescription: "Best laptops for students in Kenya in 2025. Top picks for university, college, and high school — lightweight, long battery life, KES pricing. HP, Dell, Lenovo, ASUS, MacBook.",
    eyebrow: "Best Laptops for Students Kenya 🎓",
    heroTitle: "Best Laptops for",
    heroHighlight: "Students in Kenya 2025.",
    heroDesc: "Hand-picked laptops for university and college students in Kenya. We focus on battery life, portability, and value for money in KES.",
    filter: { category: "laptops", tag: "student", maxPriceKES: 90000, limit: 8 },
    buyingGuide: [
      { step: "1", title: "Prioritise Battery Life", body: "Students carry their laptops all day. Aim for 8+ hours of real-world battery life. Apple M-series laptops lead the pack, followed by Lenovo IdeaPad Slim 5 and HP Spectre." },
      { step: "2", title: "Get at Least 16GB RAM", body: "In 2025, 8GB RAM is the bare minimum. 16GB ensures you can have Chrome, Word, Zoom, and Spotify open simultaneously without slowdowns." },
      { step: "3", title: "Choose SSD Over HDD", body: "Avoid any laptop with a spinning hard drive. A 256GB SSD is significantly faster and more durable than a 1TB HDD. Go for 512GB if your budget allows." },
      { step: "4", title: "Check Port Selection", body: "Make sure the laptop has at least 1 USB-A, 1 USB-C, HDMI, and a headphone jack. Students often need to present to projectors and connect peripherals." },
      { step: "5", title: "Consider University Software Requirements", body: "Engineering students may need Windows for AutoCAD or MATLAB. Design students may prefer MacOS. Check your department's software requirements before choosing." },
    ],
    faqs: [
      { question: "What is the best laptop for students in Kenya in 2025?", answer: "The best student laptops in Kenya in 2025 are: HP 14s AMD (KES 38,000 — best budget), Lenovo IdeaPad 3 Gen 8 (KES 55,000 — best mid-range), Dell XPS 13 (KES 120,000 — best premium), and Apple MacBook Air M2 (KES 145,000 — best overall if budget allows)." },
      { question: "What laptop is best for university students in Kenya?", answer: "For Kenyan university students, the Lenovo IdeaPad 3 or HP 15 with AMD Ryzen 5 processor, 16GB RAM, and 512GB SSD offers the best balance of performance and value. For those studying data science, engineering, or design, consider 16GB RAM as the minimum." },
      { question: "How much should a student spend on a laptop in Kenya?", answer: "A decent student laptop in Kenya costs between KES 35,000 and KES 75,000. Students on tight budgets can get a reliable HP or Lenovo at KES 35,000–45,000. Those who can stretch to KES 60,000–80,000 get significantly better performance and battery life." },
      { question: "Is MacBook worth buying for students in Kenya?", answer: "The MacBook Air M2 (KES 135,000–160,000) is excellent for students who can afford it — outstanding battery life, fast performance, and a premium build that lasts 5+ years. For most Kenyan students, however, a KES 50,000–80,000 Windows laptop offers better value." },
      { question: "Where can I buy a student laptop on HELB or MPesa in Nairobi?", answer: "Pavillion Hub in Westlands, Nairobi accepts M-Pesa, card payments, and can arrange payment plans for eligible customers. Visit our store or contact us on WhatsApp for flexible payment options." },
    ],
    relatedLinks: [
      { href: "/collections/student-laptops", label: "Student Laptop Collection", badge: "Under 80k" },
      { href: "/best/laptops-under-50000", label: "Best Laptops Under KES 50,000" },
      { href: "/best/laptops-for-programming", label: "Best Laptops for Programming Kenya" },
      { href: "/collections/budget-laptops", label: "Budget Laptops Collection" },
      { href: "/laptops", label: "All Laptops in Kenya" },
      { href: "/compare", label: "Compare Laptops" },
    ],
  },
  {
    slug: "gaming-laptops-kenya",
    seoTitle: "Best Gaming Laptops in Kenya 2025 | RTX 4060–4090 — Pavillion Hub Nairobi",
    seoDescription: "Best gaming laptops in Kenya 2025. RTX 4060, 4070, 4080 options from ASUS ROG, Lenovo Legion, HP OMEN. KES pricing, 1-year warranty, free delivery Nairobi.",
    eyebrow: "Best Gaming Laptops Kenya 🎮",
    heroTitle: "Best Gaming Laptops",
    heroHighlight: "in Kenya 2025.",
    heroDesc: "RTX 4060 to RTX 4090 gaming laptops available now in Kenya with KES pricing. We compare performance, thermals, display quality, and value.",
    filter: { category: "laptops", tag: "gaming", limit: 8 },
    faqs: [
      { question: "What is the best gaming laptop to buy in Kenya in 2025?", answer: "The best gaming laptops in Kenya in 2025 are: ASUS ROG Zephyrus G14 (RTX 4060, KES 120k — best value), Lenovo Legion 5 Pro (RTX 4070, KES 165k — best mid-range), and ASUS ROG Strix SCAR 17 (RTX 4090, KES 380k — best performance)." },
      { question: "Is a gaming laptop worth buying in Kenya?", answer: "Yes — gaming laptops in Kenya are versatile workhorses. They handle gaming, video editing, 3D rendering, and programming equally well. The RTX GPU and fast display make them useful beyond gaming." },
      { question: "What's the cheapest gaming laptop in Kenya?", answer: "Entry-level gaming laptops in Kenya start from around KES 90,000–110,000 for models with NVIDIA GTX 1650 or RTX 4050. For a proper gaming experience, budget at least KES 115,000 for an RTX 4060 laptop." },
    ],
    relatedLinks: [
      { href: "/collections/gaming-laptops", label: "Gaming Laptop Collection" },
      { href: "/best/laptops-under-100000", label: "Best Laptops Under KES 100,000" },
      { href: "/compare", label: "Compare Gaming Laptops" },
      { href: "/laptops", label: "All Laptops" },
    ],
  },
  {
    slug: "laptops-under-50000",
    seoTitle: "Best Laptops Under KES 50,000 in Kenya 2025 — Pavillion Hub Nairobi",
    seoDescription: "Best laptops under KES 50,000 in Kenya 2025. HP, Lenovo, ASUS, and Acer with 8GB RAM, SSD storage, and warranty. Budget laptops available in Nairobi Westlands.",
    eyebrow: "Under KES 50,000 💰",
    heroTitle: "Best Laptops",
    heroHighlight: "Under KES 50,000.",
    heroDesc: "You don't need to spend big to get a reliable laptop. These are the best laptops under KES 50,000 in Kenya in 2025 — tested and verified.",
    filter: { category: "laptops", maxPriceKES: 50000, sortBy: "price_asc", limit: 8 },
    faqs: [
      { question: "What laptop can I buy for under KES 50,000 in Kenya?", answer: "Under KES 50,000, strong options include the HP 240 G10 (AMD Ryzen 5, KES 39,000), Lenovo IdeaPad 1 15 (KES 35,000), and ASUS VivoBook 15 (KES 45,000). All include 8GB RAM, 256GB SSD, and Windows 11." },
      { question: "Is KES 50,000 enough for a decent laptop in Kenya?", answer: "Yes — KES 50,000 in 2025 buys you a perfectly capable laptop for office work, web browsing, video calls, and light programming. You won't be running AAA games or heavy video editing, but everyday tasks run smoothly." },
    ],
    relatedLinks: [
      { href: "/collections/budget-laptops", label: "Budget Laptop Collection" },
      { href: "/best/laptops-for-students-kenya", label: "Best Laptops for Students Kenya" },
      { href: "/laptops", label: "All Laptops" },
    ],
  },
  {
    slug: "laptops-for-programming",
    seoTitle: "Best Laptops for Programming in Kenya 2025 | Python, Web Dev, Data Science — Pavillion Hub",
    seoDescription: "Best laptops for programming in Kenya 2025. Top picks for Python, web development, data science, and computer science students. 16GB RAM, fast SSD. KES pricing.",
    eyebrow: "Laptops for Programming Kenya 💻",
    heroTitle: "Best Laptops for",
    heroHighlight: "Programming in Kenya.",
    heroDesc: "Whether you're coding Python, building web apps, or studying computer science in Kenya, these laptops handle it all. 16GB RAM and fast SSDs are non-negotiable.",
    filter: { category: "laptops", tag: "programming", minPriceKES: 55000, limit: 8 },
    buyingGuide: [
      { step: "1", title: "RAM is King for Developers", body: "16GB RAM minimum — 32GB if your budget stretches. Running a local server, database, IDE, and browser tabs simultaneously needs memory." },
      { step: "2", title: "CPU Matters More Than GPU", body: "For programming, a fast multi-core CPU (Intel Core i7 or AMD Ryzen 7) matters more than the GPU. MacBook M-series chips offer exceptional compile times." },
      { step: "3", title: "SSD Speed Impacts Build Times", body: "An NVMe SSD dramatically reduces build times, project indexing, and Docker container start times. Avoid SATA SSDs if possible." },
      { step: "4", title: "Display Quality for Long Coding Sessions", body: "A 1080p display with good colour accuracy reduces eye strain. MacBook Retina and Dell XPS OLED displays are among the best for extended coding." },
      { step: "5", title: "MacOS vs Windows vs Linux", body: "MacOS has the best Unix environment out of the box. Windows needs WSL2. Most Linux distros work natively on ThinkPad and Dell machines if preferred." },
    ],
    faqs: [
      { question: "What is the best laptop for programming in Kenya?", answer: "The best programming laptops in Kenya are: MacBook Air M3 (KES 155,000 — best overall for Mac developers), Lenovo ThinkPad X1 Carbon (KES 145,000 — best Windows for pro devs), Dell XPS 15 (KES 190,000 — best for data science), and HP Dev One (KES 75,000 — best value)." },
      { question: "Is 16GB RAM enough for programming in Kenya?", answer: "16GB RAM comfortably handles web development, Python/Node.js projects, and running local databases. For data science, machine learning, or running multiple Docker containers simultaneously, 32GB is recommended." },
      { question: "Can I use a MacBook for programming in Kenya?", answer: "Absolutely — MacBooks are the most popular laptops among developers in Kenya due to the UNIX-based OS, excellent terminal experience, battery life, and the speed of Apple Silicon chips for code compilation." },
    ],
    relatedLinks: [
      { href: "/collections/business-laptops", label: "Business Laptops" },
      { href: "/best/laptops-for-students-kenya", label: "Best Student Laptops Kenya" },
      { href: "/laptops", label: "All Laptops" },
      { href: "/compare", label: "Compare Laptops" },
    ],
  },
  {
    slug: "business-laptops-kenya",
    seoTitle: "Best Business Laptops in Kenya 2025 | ThinkPad, EliteBook, XPS — Pavillion Hub",
    seoDescription: "Best business laptops in Kenya 2025. Lenovo ThinkPad, HP EliteBook, Dell Latitude, Dell XPS, and MacBook Pro. Secure, durable, and enterprise-ready. KES pricing.",
    eyebrow: "Best Business Laptops Kenya 💼",
    heroTitle: "Best Business Laptops",
    heroHighlight: "in Kenya 2025.",
    heroDesc: "The most reliable and secure business laptops for Kenyan professionals. We rank ThinkPad, EliteBook, Dell Latitude, XPS, and MacBook Pro head-to-head.",
    filter: { category: "laptops", tag: "business", limit: 8 },
    faqs: [
      { question: "What is the best business laptop for professionals in Kenya?", answer: "The Lenovo ThinkPad X1 Carbon (KES 130,000–160,000) and HP EliteBook 840 G10 (KES 120,000–145,000) are the gold standard for business in Kenya. They offer military-grade durability, fingerprint readers, IR cameras, and exceptional keyboards." },
      { question: "Is a MacBook Pro good for business in Kenya?", answer: "The MacBook Pro M3 or M4 is excellent for creative professionals, consultants, and executives — superb battery life, excellent display, and the Apple ecosystem. At KES 200,000–350,000, it commands a premium but delivers 5+ years of productivity." },
    ],
    relatedLinks: [
      { href: "/collections/business-laptops", label: "Business Laptop Collection" },
      { href: "/business-it", label: "Business IT Solutions" },
      { href: "/best/laptops-for-programming", label: "Programming Laptops Kenya" },
      { href: "/laptops", label: "All Laptops" },
    ],
  },
  {
    slug: "laptops-under-100000",
    seoTitle: "Best Laptops Under KES 100,000 in Kenya 2025 — Pavillion Hub Nairobi",
    seoDescription: "Best laptops under KES 100,000 in Kenya 2025. Mid-range picks from Dell, HP, Lenovo, ASUS and Apple. Great performance for work, school, and gaming. KES pricing.",
    eyebrow: "Under KES 100,000 🏷️",
    heroTitle: "Best Laptops",
    heroHighlight: "Under KES 100,000.",
    heroDesc: "The KES 60,000–100,000 range is the sweet spot for laptops in Kenya — you get a fast processor, 16GB RAM, and SSD without paying premium prices.",
    filter: { category: "laptops", maxPriceKES: 100000, minPriceKES: 55000, sortBy: "price_asc", limit: 8 },
    faqs: [
      { question: "What laptop can I buy for under KES 100,000 in Kenya?", answer: "The KES 60,000–100,000 range in Kenya offers excellent options including Dell XPS 13 (KES 88,000), HP Spectre x360 14 (KES 95,000), Lenovo ThinkPad E14 Gen 5 (KES 78,000), and ASUS ZenBook 14 (KES 72,000)." },
    ],
    relatedLinks: [
      { href: "/best/laptops-under-50000", label: "Laptops Under KES 50,000" },
      { href: "/collections/business-laptops", label: "Business Laptops" },
      { href: "/laptops", label: "All Laptops" },
    ],
  },
];

export default function ProgrammaticPage() {
  const [, params] = useRoute("/best/:slug");
  const slug = params?.slug ?? "";
  const page = PAGES.find(p => p.slug === slug);

  if (!page) return <NotFound />;

  const config: SEOPageConfig = {
    seo: {
      title: page.seoTitle,
      description: page.seoDescription,
      canonical: `/best/${page.slug}`,
      faqSchema: page.faqs,
    },
    breadcrumbs: [
      { name: "Laptops", href: "/laptops" },
      { name: page.heroTitle },
    ],
    hero: {
      eyebrow: page.eyebrow,
      title: page.heroTitle,
      titleHighlight: page.heroHighlight,
      description: page.heroDesc,
    },
    filter: page.filter,
    buyingGuide: page.buyingGuide,
    faqs: page.faqs,
    relatedLinks: page.relatedLinks,
    relatedLinksTitle: "Related Guides & Collections",
  };

  return <SEOPageLayout config={config} />;
}
