import { Router, type IRouter } from "express";
import { eq, like, or, and, gte, lte, desc, asc, sql } from "drizzle-orm";
import { db, productsTable, categoriesTable, reviewsTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
  GetRelatedProductsParams,
  GetRelatedProductsQueryParams,
  GetProductBundleSuggestionsParams,
  GetFeaturedProductsQueryParams,
  GetNewArrivalsQueryParams,
  GetBestsellersQueryParams,
} from "@workspace/api-zod";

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

router.get("/products", async (req, res): Promise<void> => {
  const params = ListProductsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { category, brand, minPrice, maxPrice, inStock, featured, sortBy, page = 1, limit = 20 } = params.data;

  const conditions: any[] = [];
  if (brand) conditions.push(eq(productsTable.brand, brand));
  if (inStock) conditions.push(gte(productsTable.stockQty, 1));
  if (featured) conditions.push(eq(productsTable.isFeatured, true));
  if (minPrice != null) conditions.push(gte(sql`${productsTable.price}::numeric`, minPrice));
  if (maxPrice != null) conditions.push(lte(sql`${productsTable.price}::numeric`, maxPrice));

  let categoryId: number | undefined;
  if (category) {
    const cat = await db.select().from(categoriesTable).where(eq(categoriesTable.slug, category)).limit(1);
    if (cat[0]) {
      categoryId = cat[0].id;
      conditions.push(eq(productsTable.categoryId, cat[0].id));
    }
  }

  const orderBy = sortBy === "price_asc" ? asc(productsTable.price)
    : sortBy === "price_desc" ? desc(productsTable.price)
    : sortBy === "popular" ? desc(productsTable.reviewCount)
    : sortBy === "rating" ? desc(productsTable.averageRating)
    : desc(productsTable.createdAt);

  const offset = (Number(page) - 1) * Number(limit);

  const [products, countResult] = await Promise.all([
    db.select().from(productsTable)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(orderBy)
      .limit(Number(limit))
      .offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(productsTable)
      .where(conditions.length ? and(...conditions) : undefined),
  ]);

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  const total = countResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / Number(limit));

  res.json({
    products: products.map(p => formatProduct(p, catMap[p.categoryId])),
    total,
    page: Number(page),
    limit: Number(limit),
    totalPages,
  });
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [product] = await db.insert(productsTable).values({
    ...parsed.data,
    price: String(parsed.data.price),
    compareAtPrice: parsed.data.compareAtPrice ? String(parsed.data.compareAtPrice) : null,
    imageUrls: parsed.data.imageUrls || [],
    tags: parsed.data.tags || [],
    isFeatured: parsed.data.isFeatured ?? false,
    isNew: parsed.data.isNew ?? true,
    stockQty: parsed.data.stockQty ?? 0,
  }).returning();

  const cat = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  res.status(201).json(formatProduct(product, cat[0]?.name));
});

router.get("/products/featured", async (req, res): Promise<void> => {
  const params = GetFeaturedProductsQueryParams.safeParse(req.query);
  const limit = params.success ? (params.data.limit ?? 8) : 8;

  const products = await db.select().from(productsTable)
    .where(eq(productsTable.isFeatured, true))
    .orderBy(desc(productsTable.createdAt))
    .limit(Number(limit));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(products.map(p => formatProduct(p, catMap[p.categoryId])));
});

router.get("/products/new-arrivals", async (req, res): Promise<void> => {
  const params = GetNewArrivalsQueryParams.safeParse(req.query);
  const limit = params.success ? (params.data.limit ?? 8) : 8;

  const products = await db.select().from(productsTable)
    .where(eq(productsTable.isNew, true))
    .orderBy(desc(productsTable.createdAt))
    .limit(Number(limit));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(products.map(p => formatProduct(p, catMap[p.categoryId])));
});

router.get("/products/bestsellers", async (req, res): Promise<void> => {
  const params = GetBestsellersQueryParams.safeParse(req.query);
  const limit = params.success ? (params.data.limit ?? 8) : 8;
  const categoryId = params.success ? params.data.categoryId : null;

  const conditions = categoryId ? [eq(productsTable.categoryId, Number(categoryId))] : [];

  const products = await db.select().from(productsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(productsTable.reviewCount), desc(productsTable.averageRating))
    .limit(Number(limit));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(products.map(p => formatProduct(p, catMap[p.categoryId])));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, params.data.id));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const cat = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  res.json(formatProduct(product, cat[0]?.name));
});

router.patch("/products/:id", async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const body = UpdateProductBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const updateData: any = { ...body.data };
  if (updateData.price != null) updateData.price = String(updateData.price);
  if (updateData.compareAtPrice != null) updateData.compareAtPrice = String(updateData.compareAtPrice);
  updateData.updatedAt = new Date();

  const [product] = await db.update(productsTable)
    .set(updateData)
    .where(eq(productsTable.id, params.data.id))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const cat = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  res.json(formatProduct(product, cat[0]?.name));
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db.delete(productsTable).where(eq(productsTable.id, params.data.id)).returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.sendStatus(204);
});

router.get("/products/:id/related", async (req, res): Promise<void> => {
  const params = GetRelatedProductsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const qp = GetRelatedProductsQueryParams.safeParse(req.query);
  const limit = qp.success ? (qp.data.limit ?? 6) : 6;

  const product = await db.select().from(productsTable).where(eq(productsTable.id, params.data.id)).limit(1);
  if (!product[0]) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const related = await db.select().from(productsTable)
    .where(and(
      eq(productsTable.categoryId, product[0].categoryId),
      sql`${productsTable.id} != ${params.data.id}`
    ))
    .orderBy(desc(productsTable.averageRating))
    .limit(Number(limit));

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(related.map(p => formatProduct(p, catMap[p.categoryId])));
});

router.get("/products/:id/bundle-suggestions", async (req, res): Promise<void> => {
  const params = GetProductBundleSuggestionsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const accessoryCategories = await db.select().from(categoriesTable)
    .where(or(
      like(categoriesTable.name, "%Accessories%"),
      like(categoriesTable.name, "%Components%"),
      like(categoriesTable.name, "%Peripherals%"),
    ));

  const catIds = accessoryCategories.map(c => c.id);
  let suggestions;

  if (catIds.length > 0) {
    suggestions = await db.select().from(productsTable)
      .where(sql`${productsTable.categoryId} = ANY(ARRAY[${sql.join(catIds.map(id => sql`${id}`), sql`, `)}]::int[])`)
      .orderBy(desc(productsTable.averageRating))
      .limit(4);
  } else {
    suggestions = await db.select().from(productsTable)
      .where(sql`${productsTable.id} != ${params.data.id}`)
      .orderBy(desc(productsTable.averageRating))
      .limit(4);
  }

  const categories = await db.select().from(categoriesTable);
  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]));

  res.json(suggestions.map(p => formatProduct(p, catMap[p.categoryId])));
});

export default router;
