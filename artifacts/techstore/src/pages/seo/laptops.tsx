import { SEOPageLayout, SEOPageConfig } from "@/components/seo/SEOPageLayout";

const config: SEOPageConfig = {
  seo: {
    title: "Buy Laptops in Kenya | Best Laptop Prices in Nairobi — Pavillion Hub",
    description: "Shop the best laptops in Kenya with KES pricing. MacBook, Dell, HP, Lenovo, ASUS and more. Free delivery in Nairobi for orders over KES 50,000. Same-day pick-up in Westlands.",
    canonical: "/laptops",
    faqSchema: [
      { question: "Where can I buy a laptop in Nairobi?", answer: "Pavillion Hub in Westlands, Nairobi stocks hundreds of laptops from top brands including Apple, Dell, HP, Lenovo, and ASUS. We offer same-day walk-in collection, free delivery within Nairobi on orders over KES 50,000, and 1-year warranty on all products." },
      { question: "What is the price of a laptop in Kenya?", answer: "Laptop prices in Kenya range from KES 25,000 for entry-level Chromebooks to KES 500,000+ for professional-grade MacBook Pro or workstation laptops. Mid-range business laptops typically cost between KES 60,000 and KES 120,000." },
      { question: "Which laptop brand is best in Kenya?", answer: "The most popular laptop brands in Kenya are Dell (known for reliability), HP (great value), Lenovo (excellent keyboards and durability), ASUS (gaming and creative), and Apple MacBook (premium performance and longevity). Your best choice depends on your budget and use case." },
      { question: "Do I get a warranty when I buy a laptop from Pavillion Hub?", answer: "Yes. All laptops sold at Pavillion Hub come with a minimum 1-year warranty. Manufacturer warranties may extend up to 3 years. We also offer in-house extended warranty plans." },
      { question: "Can I trade in my old laptop for a discount?", answer: "Yes! Our trade-in programme lets you exchange your old laptop for a discount on your new purchase. Visit our Trade-In page or bring your device to our Westlands store for an instant valuation." },
    ],
  },
  breadcrumbs: [{ name: "Laptops", href: "/laptops" }],
  hero: {
    eyebrow: "Laptops in Kenya 🇰🇪",
    title: "Find the Perfect Laptop",
    titleHighlight: "at Kenyan Prices.",
    description: "Hundreds of laptops from Apple, Dell, HP, Lenovo, ASUS and more — all with KES pricing, 1-year warranty, and free Nairobi delivery on orders over KES 50,000.",
    cta: { label: "Shop All Laptops", href: "/products?category=laptops" },
    stats: [
      { value: "200+", label: "Laptop models" },
      { value: "1-Year", label: "Warranty included" },
      { value: "Free", label: "Nairobi delivery 50k+" },
      { value: "Same-day", label: "Walk-in repairs" },
    ],
  },
  filter: { category: "laptops", limit: 12 },
  useCases: [
    { icon: "🎓", title: "Student Laptops", description: "Lightweight, durable, and affordable laptops for university and college students. Battery life matters most.", href: "/collections/student-laptops" },
    { icon: "💼", title: "Business Laptops", description: "Secure, fast, and reliable laptops for professionals. Dell Latitude, HP EliteBook, Lenovo ThinkPad.", href: "/collections/business-laptops" },
    { icon: "🎮", title: "Gaming Laptops", description: "High-performance RTX GPUs, fast refresh displays, and powerful CPUs for gaming.", href: "/collections/gaming-laptops" },
    { icon: "🎨", title: "Creative & Design", description: "MacBook Pro, ASUS ProArt, and Dell XPS for graphic designers, photographers, and video editors." },
    { icon: "💻", title: "Programming & Dev", description: "Fast processors, ample RAM, and Unix-friendly OS. MacBook, ThinkPad, and Dell XPS are top picks.", href: "/best/laptops-for-programming" },
    { icon: "🏥", title: "Budget Picks", description: "Under KES 50,000 laptops that still deliver solid performance for everyday tasks.", href: "/collections/budget-laptops" },
  ],
  buyingGuide: [
    { step: "1", title: "Set Your Budget in KES", body: "Determine how much you want to spend in Kenyan Shillings. Budget: under KES 50k. Mid-range: KES 50k–100k. Premium: over KES 100k. This immediately narrows your options significantly." },
    { step: "2", title: "Choose Your Primary Use Case", body: "Students need battery life and portability. Gamers need a powerful GPU (RTX 4060 minimum). Professionals need reliability and security features. Creatives need colour-accurate displays and RAM." },
    { step: "3", title: "Pick the Right Processor", body: "Intel Core i5 13th Gen or AMD Ryzen 5 7000 series is the sweet spot for most users. For heavy workloads, go i7/Ryzen 7. Apple M-series chips are extremely efficient for MacBook users." },
    { step: "4", title: "RAM and Storage", body: "8GB RAM is minimum; 16GB is recommended. For storage, 256GB SSD is the baseline — opt for 512GB if you work with large files. Avoid HDD-only laptops in 2025." },
    { step: "5", title: "Verify Warranty and After-Sales", body: "All Pavillion Hub laptops include a 1-year warranty. Ask about the brand's Kenya service centre network and whether our in-house repair team can service the model." },
  ],
  faqs: [
    { question: "Where can I buy a laptop in Nairobi?", answer: "Pavillion Hub in Westlands, Nairobi stocks hundreds of laptops from top brands including Apple, Dell, HP, Lenovo, and ASUS. We offer same-day walk-in collection, free delivery within Nairobi on orders over KES 50,000, and 1-year warranty on all products." },
    { question: "What is the price of a laptop in Kenya?", answer: "Laptop prices in Kenya range from KES 25,000 for entry-level Chromebooks to KES 500,000+ for professional-grade MacBook Pro or workstation laptops. Mid-range business laptops typically cost between KES 60,000 and KES 120,000." },
    { question: "Which laptop brand is best in Kenya?", answer: "The most popular laptop brands in Kenya are Dell (known for reliability), HP (great value), Lenovo (excellent keyboards and durability), ASUS (gaming and creative), and Apple MacBook (premium performance and longevity). Your best choice depends on your budget and use case." },
    { question: "Do I get a warranty when I buy a laptop from Pavillion Hub?", answer: "Yes. All laptops sold at Pavillion Hub come with a minimum 1-year warranty. Manufacturer warranties may extend up to 3 years. We also offer in-house extended warranty plans." },
    { question: "Can I trade in my old laptop for a discount?", answer: "Yes! Our trade-in programme lets you exchange your old laptop for a discount on your new purchase. Visit our Trade-In page or bring your device to our Westlands store for an instant valuation." },
  ],
  relatedLinksTitle: "Explore Laptop Categories & Guides",
  relatedLinks: [
    { href: "/collections/gaming-laptops", label: "Gaming Laptops", badge: "RTX Ready" },
    { href: "/collections/student-laptops", label: "Student Laptops", description: "Under KES 80,000" },
    { href: "/collections/business-laptops", label: "Business Laptops", description: "ThinkPad, EliteBook, XPS" },
    { href: "/collections/budget-laptops", label: "Budget Laptops", badge: "Under 50k" },
    { href: "/best/laptops-for-students-kenya", label: "Best Laptops for Students in Kenya 2025" },
    { href: "/best/laptops-for-programming", label: "Best Laptops for Programming Kenya" },
    { href: "/best/laptops-under-50000", label: "Best Laptops Under KES 50,000" },
    { href: "/best/gaming-laptops-kenya", label: "Best Gaming Laptops Kenya 2025" },
    { href: "/desktops", label: "Desktop Computers" },
    { href: "/repairs-nairobi", label: "Laptop Repair in Nairobi" },
    { href: "/it-upgrades", label: "RAM & SSD Upgrades" },
    { href: "/compare", label: "Compare Products" },
  ],
};

export default function LaptopsPage() {
  return <SEOPageLayout config={config} />;
}
