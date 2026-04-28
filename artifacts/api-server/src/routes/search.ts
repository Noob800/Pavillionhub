import { Router, type IRouter } from "express";
import { ilike, or, desc, eq } from "drizzle-orm";
import { db, productsTable, categoriesTable } from "@workspace/db";
import { SearchProductsQueryParams, GetSearchSuggestionsQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

function formatProduct(p: any, categoryName?: string | null) {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    shortDescription: p.shortDescription,
    price: parseFloat(p.price),
    compareAtPrice: p.compareAtPrice ? parseFloat(p.compareAtPrice) : null,
    brand: p.brand,
    sku: p.sku,
    categoryId: p.categoryId,
    categoryName: categoryName ?? null,
    imageUrl: p.imageUrl,
    imageUrls: p.imageUrls || [],
    specs: p.specs,
    tags: p.tags || [],
    isFeatured: p.isFeatured,
    isNew: p.isNew,
    stockQty: p.stockQty,
    averageRating: p.averageRating ? parseFloat(p.averageRating) : null,
    reviewCount: p.reviewCount,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

router.get("/search", async (req, res): Promise<void> => {
  const params = SearchProductsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { q, limit = 20 } = params.data;

  const products = await db.select().from(productsTable)
    .where(or(
      ilike(productsTable.name, `%${q}%`),
      ilike(productsTable.brand, `%${q}%`),
      ilike(productsTable.description, `%${q}%`),
    ))
    .orderBy(desc(productsTable.averageRating))
    .limit(Number(limit));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json({
    results: products.map(p => formatProduct(p, catMap[p.categoryId])),
    total: products.length,
    query: q,
  });
});

router.get("/search/suggestions", async (req, res): Promise<void> => {
  const params = GetSearchSuggestionsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { q } = params.data;

  const products = await db.select({ name: productsTable.name, brand: productsTable.brand })
    .from(productsTable)
    .where(or(
      ilike(productsTable.name, `%${q}%`),
      ilike(productsTable.brand, `%${q}%`),
    ))
    .limit(8);

  const suggestions = [...new Set([
    ...products.map(p => p.name),
    ...products.map(p => p.brand),
  ])].slice(0, 8);

  res.json(suggestions);
});

router.post("/compare", async (req, res): Promise<void> => {
  const { productIds } = req.body;
  if (!Array.isArray(productIds) || productIds.length === 0) {
    res.status(400).json({ error: "productIds required" });
    return;
  }

  const products = await db.select().from(productsTable)
    .where(or(...productIds.map((id: number) => eq(productsTable.id, id))));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(products.map(p => formatProduct(p, catMap[p.categoryId])));
});

export default router;
