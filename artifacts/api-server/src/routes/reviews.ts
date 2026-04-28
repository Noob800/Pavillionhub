import { Router, type IRouter } from "express";
import { eq, desc, sql } from "drizzle-orm";
import { db, reviewsTable, productsTable } from "@workspace/db";
import {
  GetProductReviewsParams,
  CreateProductReviewBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function formatReview(r: any) {
  return {
    id: r.id,
    productId: r.productId,
    customerName: r.customerName,
    rating: r.rating,
    title: r.title ?? null,
    body: r.body,
    isVerified: r.isVerified,
    createdAt: r.createdAt.toISOString(),
  };
}

router.get("/products/:id/reviews", async (req, res): Promise<void> => {
  const params = GetProductReviewsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const reviews = await db.select().from(reviewsTable)
    .where(eq(reviewsTable.productId, params.data.id))
    .orderBy(desc(reviewsTable.createdAt));

  res.json(reviews.map(formatReview));
});

router.post("/products/:id/reviews", async (req, res): Promise<void> => {
  const params = GetProductReviewsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = CreateProductReviewBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [review] = await db.insert(reviewsTable).values({
    ...body.data,
    productId: params.data.id,
  }).returning();

  const allReviews = await db.select().from(reviewsTable).where(eq(reviewsTable.productId, params.data.id));
  const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

  await db.update(productsTable)
    .set({
      averageRating: String(Math.round(avgRating * 100) / 100),
      reviewCount: allReviews.length,
      updatedAt: new Date(),
    })
    .where(eq(productsTable.id, params.data.id));

  res.status(201).json(formatReview(review));
});

export default router;
