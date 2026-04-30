import { Helmet } from "react-helmet-async";
import { useLocation } from "wouter";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MrP } from "@/components/ai/MrP";
import { ORGANIZATION_SCHEMA } from "@/components/seo/SEOHead";
import { CartDrawerProvider } from "@/components/cart/CartDrawer";

interface LayoutProps {
  children: React.ReactNode;
}

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Pavillion Hub",
  "url": "https://pavillionhub.co.ke",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://pavillionhub.co.ke/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  return (
    <CartDrawerProvider>
      <div className="relative flex min-h-screen flex-col">
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(ORGANIZATION_SCHEMA)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(WEBSITE_SCHEMA)}
          </script>
        </Helmet>
        <Navbar />
        <main className="flex-1">{children}</main>
        {!isAdmin && <Footer />}
        <MrP />
      </div>
    </CartDrawerProvider>
  );
}
