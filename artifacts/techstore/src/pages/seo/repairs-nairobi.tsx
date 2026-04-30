import { Link } from "wouter";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";
import { FAQSection } from "@/components/seo/FAQSection";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { Wrench, Clock, ShieldCheck, Star, Phone, CheckCircle2, ArrowRight } from "lucide-react";

const SERVICES = [
  { icon: "💻", title: "Screen Replacement", desc: "Cracked or broken laptop screen? Same-day replacement available for most models.", price: "From KES 5,500" },
  { icon: "🔋", title: "Battery Replacement", desc: "Laptop not holding charge? We replace batteries for all major brands.", price: "From KES 3,500" },
  { icon: "🔧", title: "Keyboard Repair", desc: "Sticky, missing, or unresponsive keys — full keyboard replacement service.", price: "From KES 4,000" },
  { icon: "⚡", title: "Charging Port Repair", desc: "Laptop won't charge? We diagnose and fix charging ports and power boards.", price: "From KES 3,000" },
  { icon: "🖥️", title: "Desktop PC Repair", desc: "Motherboard, PSU, GPU, and component-level repairs for desktop PCs.", price: "From KES 2,500" },
  { icon: "💾", title: "Data Recovery", desc: "Recover files from crashed hard drives, formatted drives, and dead laptops.", price: "From KES 6,000" },
  { icon: "🦠", title: "Virus & Malware Removal", desc: "Full system clean, antivirus installation, and Windows reinstallation.", price: "From KES 2,000" },
  { icon: "🧹", title: "Thermal Cleaning", desc: "Overheating? Deep clean and thermal paste replacement for peak performance.", price: "From KES 2,500" },
];

const FAQS = [
  { question: "Where can I repair my laptop in Nairobi?", answer: "Pavillion Hub in Westlands, Nairobi offers same-day laptop repair services including screen replacement, battery replacement, keyboard repair, charging port repair, and data recovery. Walk in or book online." },
  { question: "How long does a laptop repair take in Nairobi?", answer: "Most common repairs like screen replacement, battery change, or virus removal are completed same-day (within 2–4 hours). Complex motherboard repairs or data recovery may take 24–48 hours. We provide a quote and timeline upfront." },
  { question: "How much does laptop repair cost in Kenya?", answer: "Laptop repair costs in Kenya range from KES 2,000 for virus removal to KES 15,000+ for screen replacement on premium models. We provide free diagnosis — you only pay if we fix it." },
  { question: "Do you repair all laptop brands?", answer: "Yes. We repair all major brands including Apple MacBook, Dell, HP, Lenovo, ASUS, Acer, Samsung, and Huawei. We have certified technicians for MacBook logic board repairs." },
  { question: "Do you offer a warranty on repairs?", answer: "Yes. All repairs come with a 3-month warranty on parts and labour. If the same fault recurs within that period, we fix it at no charge." },
  { question: "Can I get my laptop repaired the same day?", answer: "Yes, same-day repair is available for most common issues. Bring your laptop to our Westlands walk-in service centre Monday to Saturday and we'll give you a diagnosis within 30 minutes." },
];

export default function RepairsNairobiPage() {
  return (
    <>
      <SEOHead
        title="Laptop Repair Nairobi | Same-Day Screen, Battery & Keyboard Repairs — Pavillion Hub"
        description="Professional laptop repair in Nairobi Westlands. Screen replacement, battery replacement, keyboard repair, virus removal, and data recovery. Same-day service. Free diagnosis."
        canonical="/repairs-nairobi"
        breadcrumbs={[
          { name: "Pavillion Hub", url: "/" },
          { name: "Laptop Repair Nairobi", url: "/repairs-nairobi" },
        ]}
        faqSchema={FAQS}
      />

      {/* Hero */}
      <div className="relative bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
          <BreadcrumbNav crumbs={[{ name: "Home", href: "/" }, { name: "Laptop Repair Nairobi" }]} light className="mb-5" />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold tracking-wider uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            Same-Day Repair Service 🇰🇪
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 max-w-2xl">
            Laptop Repair in Nairobi.<br />
            <span className="text-blue-400">Fast, Guaranteed, Affordable.</span>
          </h1>
          <p className="text-base md:text-lg text-zinc-400 max-w-xl mb-6 leading-relaxed">
            Walk-in laptop repair centre in Westlands, Nairobi. Free diagnosis, same-day service on most repairs, and a 3-month warranty on all parts and labour.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/repairs">
              <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-[14px] transition-colors cursor-pointer">
                <Wrench className="h-4 w-4" /> Book a Repair
              </span>
            </Link>
            <a href="tel:+254700123456">
              <span className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 font-semibold px-6 py-3 rounded-xl text-[14px] transition-colors cursor-pointer">
                <Phone className="h-4 w-4" /> 0700 123 456
              </span>
            </a>
          </div>
          <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-zinc-800">
            {[
              { icon: Clock, label: "Same-day service" },
              { icon: ShieldCheck, label: "3-month warranty" },
              { icon: Star, label: "Free diagnosis" },
              { icon: CheckCircle2, label: "Certified technicians" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-zinc-300 text-[13px] font-medium">
                <Icon className="h-4 w-4 text-blue-400" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services grid */}
      <section className="py-12 bg-zinc-50">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Repair Services & Pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s, i) => (
              <div key={i} className="bg-white border border-blue-100 hover:border-blue-400 rounded-xl p-4 transition-all">
                <span className="text-2xl mb-3 block">{s.icon}</span>
                <p className="text-[14px] font-bold text-zinc-900 mb-1">{s.title}</p>
                <p className="text-[12px] text-zinc-500 mb-3 leading-relaxed">{s.desc}</p>
                <p className="text-[13px] font-bold text-blue-600">{s.price}</p>
              </div>
            ))}
          </div>
          <p className="text-[12px] text-zinc-400 mt-4">* Prices are indicative. Final quote provided after free diagnosis.</p>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 bg-white border-y border-zinc-100">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-xl font-bold text-zinc-900 mb-7">How Our Repair Process Works</h2>
          <div className="space-y-5">
            {[
              { n: "1", t: "Walk In or Book Online", b: "Visit our Westlands centre or book a repair slot online. No appointment needed for walk-ins." },
              { n: "2", t: "Free Diagnosis (30 min)", b: "Our certified technician diagnoses your device at no charge and provides a written quote." },
              { n: "3", t: "Approve & Repair", b: "Once you approve the quote, we begin the repair immediately. Most jobs complete same-day." },
              { n: "4", t: "Collect & Pay", b: "Pick up your fully repaired device, pay only on successful completion, and receive a 3-month warranty card." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-[12px] font-bold flex items-center justify-center">{s.n}</div>
                <div><p className="text-[15px] font-semibold text-zinc-900 mb-1">{s.t}</p><p className="text-[14px] text-zinc-600">{s.b}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <div className="bg-white border-t border-zinc-100">
        <InternalLinks
          title="Related Services & Products"
          links={[
            { href: "/services/repairs", label: "Book a Repair Online", badge: "Fast" },
            { href: "/it-upgrades", label: "RAM & SSD Upgrades", description: "Speed up your device" },
            { href: "/laptops", label: "Buy a New Laptop", description: "If repair isn't worth it" },
            { href: "/services/trade-in", label: "Trade-In Programme", description: "Swap your old device" },
            { href: "/business-it", label: "Business IT Support" },
            { href: "/warranties", label: "Warranty Plans" },
          ]}
        />
      </div>
    </>
  );
}
