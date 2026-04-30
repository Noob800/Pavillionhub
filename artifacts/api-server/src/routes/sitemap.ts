import { Router, type IRouter } from "express";
import { db, productsTable, categoriesTable } from "@workspace/db";

const router: IRouter = Router();

const DOMAIN = "https://pavillionhub.co.ke";
const TODAY = new Date().toISOString().split("T")[0];

function url(loc: string, priority: string, changefreq = "weekly", lastmod = TODAY) {
  return `  <url>
    <loc>${DOMAIN}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

router.get("/sitemap.xml", async (req, res): Promise<void> => {
  const STATIC_URLS = [
    url("/", "1.0", "daily"),
    url("/laptops", "1.0", "daily"),
    url("/desktops", "0.9", "weekly"),
    url("/accessories", "0.8", "weekly"),
    url("/repairs-nairobi", "0.9", "weekly"),
    url("/it-upgrades", "0.8", "weekly"),
    url("/business-it", "0.8", "weekly"),
    url("/products", "0.9", "daily"),
    url("/deals", "0.8", "daily"),
    url("/compare", "0.7", "weekly"),
    url("/support", "0.6", "monthly"),
    url("/services/repairs", "0.8", "weekly"),
    url("/services/upgrades", "0.8", "weekly"),
    url("/services/trade-in", "0.7", "weekly"),
    url("/services/business", "0.7", "weekly"),
    // Collections
    url("/collections/gaming-laptops", "0.8", "weekly"),
    url("/collections/student-laptops", "0.8", "weekly"),
    url("/collections/business-laptops", "0.7", "weekly"),
    url("/collections/budget-laptops", "0.7", "weekly"),
    url("/collections/new-arrivals", "0.8", "daily"),
    url("/collections/bestsellers", "0.7", "weekly"),
    // Programmatic
    url("/best/laptops-for-students-kenya", "0.8", "weekly"),
    url("/best/gaming-laptops-kenya", "0.8", "weekly"),
    url("/best/laptops-under-50000", "0.8", "weekly"),
    url("/best/laptops-for-programming", "0.7", "weekly"),
    url("/best/business-laptops-kenya", "0.7", "weekly"),
    url("/best/laptops-under-100000", "0.7", "weekly"),
  ];

  let productUrls: string[] = [];
  try {
    const products = await db
      .select({ id: productsTable.id, slug: productsTable.slug, updatedAt: productsTable.updatedAt })
      .from(productsTable);
    productUrls = products.map(p =>
      url(`/products/${p.slug || p.id}`, "0.7", "weekly", p.updatedAt.toISOString().split("T")[0])
    );
  } catch {
    // DB unavailable — continue without product URLs
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
          http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${[...STATIC_URLS, ...productUrls].join("\n")}
</urlset>`;

  res.set("Content-Type", "application/xml; charset=utf-8");
  res.set("Cache-Control", "public, max-age=3600");
  res.send(xml);
});

export default router;
