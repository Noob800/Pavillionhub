import { Helmet } from "react-helmet-async";

const SITE_NAME = "Pavillion Hub";
const DOMAIN = "https://pavillionhub.co.ke";
const DEFAULT_IMAGE = `${DOMAIN}/opengraph.jpg`;

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: string;
  ogType?: "website" | "product" | "article";
  breadcrumbs?: Array<{ name: string; url: string }>;
  productSchema?: ProductSchemaData;
  faqSchema?: Array<{ question: string; answer: string }>;
  collectionSchema?: boolean;
}

interface ProductSchemaData {
  name: string;
  description: string;
  image: string;
  priceKES: number;
  sku: string;
  brand: string;
  inStock: boolean;
  rating?: number;
  reviewCount?: number;
  url: string;
}

function buildBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": b.name,
      "item": b.url.startsWith("http") ? b.url : `${DOMAIN}${b.url}`,
    })),
  };
}

function buildProductSchema(p: ProductSchemaData) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": p.name,
    "description": p.description,
    "image": p.image,
    "sku": p.sku,
    "brand": { "@type": "Brand", "name": p.brand },
    "url": p.url.startsWith("http") ? p.url : `${DOMAIN}${p.url}`,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "KES",
      "price": p.priceKES,
      "availability": p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      "seller": { "@type": "Organization", "name": SITE_NAME },
    },
    ...(p.rating && p.reviewCount ? {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": p.rating,
        "reviewCount": p.reviewCount,
        "bestRating": 5,
      },
    } : {}),
  };
}

function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };
}

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Pavillion Hub",
  "@id": `${DOMAIN}/#organization`,
  "url": DOMAIN,
  "logo": `${DOMAIN}/pavillion-logo.png`,
  "image": DEFAULT_IMAGE,
  "description": "Kenya's premier technology marketplace. Laptops, desktops, repairs, upgrades, and trade-ins in Nairobi, Westlands.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Westlands",
    "addressLocality": "Nairobi",
    "addressCountry": "KE",
  },
  "geo": { "@type": "GeoCoordinates", "latitude": -1.2669, "longitude": 36.8027 },
  "telephone": "+254700123456",
  "priceRange": "KES",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "16:00" },
  ],
  "sameAs": ["https://facebook.com/pavillionhub", "https://instagram.com/pavillionhub"],
};

export function SEOHead({
  title,
  description,
  canonical,
  noindex = false,
  ogImage = DEFAULT_IMAGE,
  ogType = "website",
  breadcrumbs,
  productSchema,
  faqSchema,
}: SEOHeadProps) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = canonical
    ? (canonical.startsWith("http") ? canonical : `${DOMAIN}${canonical}`)
    : undefined;

  const schemas: object[] = [];
  if (breadcrumbs?.length) schemas.push(buildBreadcrumbSchema(breadcrumbs));
  if (productSchema) schemas.push(buildProductSchema(productSchema));
  if (faqSchema?.length) schemas.push(buildFAQSchema(faqSchema));

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE_NAME} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Geo */}
      <meta name="geo.region" content="KE-30" />
      <meta name="geo.placename" content="Nairobi" />

      {/* Structured data */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
