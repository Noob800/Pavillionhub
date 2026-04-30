import { Link } from "wouter";
import { SEOHead } from "@/components/seo/SEOHead";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";
import { FAQSection } from "@/components/seo/FAQSection";
import { InternalLinks } from "@/components/seo/InternalLinks";
import { Building2, Shield, Headphones, Package, ArrowRight, CheckCircle2 } from "lucide-react";

const SOLUTIONS = [
  { icon: Building2, title: "Fleet Procurement", desc: "Bulk laptop and desktop purchasing for offices, schools, and enterprises with volume pricing in KES." },
  { icon: Package, title: "Device Deployment", desc: "Pre-configured Windows imaging, software installation, and asset tagging for your fleet." },
  { icon: Headphones, title: "Managed IT Support", desc: "Ongoing IT support contract: help desk, hardware maintenance, and on-site visits in Nairobi." },
  { icon: Shield, title: "Warranty & AMC", desc: "Annual Maintenance Contracts (AMC) covering repairs, upgrades, and guaranteed response times." },
];

const FAQS = [
  { question: "Do you offer bulk pricing for businesses in Kenya?", answer: "Yes. Pavillion Hub offers volume pricing for orders of 5 or more units. Contact our business team for a custom quote — the more units, the better the per-unit price." },
  { question: "Can you supply and configure laptops for our entire office?", answer: "Yes. We handle end-to-end fleet procurement: sourcing, Windows imaging, software deployment, asset tagging, and delivery to your Nairobi office." },
  { question: "Do you offer IT support contracts for businesses?", answer: "Yes. Our managed IT support contracts provide dedicated helpdesk access, monthly preventive maintenance visits, and priority repair turnaround for business clients." },
  { question: "Can I get an LPO (Local Purchase Order) invoice?", answer: "Yes. Pavillion Hub is fully LPO-compliant. We provide official invoices, delivery notes, and ETR receipts. We are also registered with major Kenyan companies and parastatals." },
];

export default function BusinessITPage() {
  return (
    <>
      <SEOHead
        title="Business IT Solutions Nairobi | Laptop Fleet & IT Support — Pavillion Hub"
        description="Business IT procurement in Kenya. Bulk laptops, PC deployment, managed IT support, and Annual Maintenance Contracts. LPO accepted. Volume pricing in KES."
        canonical="/business-it"
        breadcrumbs={[
          { name: "Pavillion Hub", url: "/" },
          { name: "Business IT Solutions", url: "/business-it" },
        ]}
        faqSchema={FAQS}
      />

      <div className="relative bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
          <BreadcrumbNav crumbs={[{ name: "Home", href: "/" }, { name: "Business IT Solutions" }]} light className="mb-5" />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold tracking-wider uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            Business IT Kenya 🇰🇪
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 max-w-2xl">
            IT Solutions for<br />
            <span className="text-blue-400">Kenyan Businesses.</span>
          </h1>
          <p className="text-base md:text-lg text-zinc-400 max-w-xl mb-6 leading-relaxed">
            Fleet procurement, device deployment, managed IT support, and AMC contracts — serving SMEs, corporates, NGOs, and schools across Nairobi and Kenya.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/business">
              <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-[14px] cursor-pointer">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-zinc-800">
            {["LPO Accepted", "Volume Pricing", "Same-Day Delivery", "On-Site Support"].map(label => (
              <div key={label} className="flex items-center gap-2 text-zinc-300 text-[13px] font-medium">
                <CheckCircle2 className="h-4 w-4 text-blue-400 flex-shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 bg-zinc-50">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Our Business Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOLUTIONS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-white border border-blue-100 rounded-xl p-5 flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-zinc-900 mb-1">{s.title}</p>
                    <p className="text-[13px] text-zinc-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <div className="bg-white border-t border-zinc-100">
        <InternalLinks
          title="Related Pages"
          links={[
            { href: "/services/business", label: "Submit an RFQ", badge: "Fast" },
            { href: "/laptops", label: "Browse Laptop Catalogue" },
            { href: "/desktops", label: "Desktop Computers" },
            { href: "/repairs-nairobi", label: "Laptop Repair Nairobi" },
            { href: "/it-upgrades", label: "Fleet Upgrades" },
          ]}
        />
      </div>
    </>
  );
}
