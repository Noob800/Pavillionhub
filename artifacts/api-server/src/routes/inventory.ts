import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  GetInventoryItemParams,
  UpdateInventoryBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function formatInventoryRecord(p: any) {
  const reserved = 0;
  const reorderPoint = 5;
  return {
    productId: p.id,
    productName: p.name,
    sku: p.sku,
    stockQty: p.stockQty,
    reservedQty: reserved,
    availableQty: Math.max(0, p.stockQty - reserved),
    reorderPoint,
    updatedAt: p.updatedAt.toISOString(),
  };
}

router.get("/inventory", async (_req, res): Promise<void> => {
  const products = await db.select().from(productsTable);
  res.json(products.map(formatInventoryRecord));
});

router.get("/inventory/:productId", async (req, res): Promise<void> => {
  const params = GetInventoryItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, params.data.productId));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(formatInventoryRecord(product));
});

router.patch("/inventory/:productId", async (req, res): Promise<void> => {
  const params = GetInventoryItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateInventoryBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, params.data.productId));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  let newQty = product.stockQty;
  if (body.data.stockQty != null) {
    newQty = body.data.stockQty;
  } else if (body.data.adjustment != null) {
    newQty = product.stockQty + body.data.adjustment;
  }

  const [updated] = await db.update(productsTable)
    .set({ stockQty: newQty, updatedAt: new Date() })
    .where(eq(productsTable.id, params.data.productId))
    .returning();

  res.json(formatInventoryRecord(updated));
});

export default router;
