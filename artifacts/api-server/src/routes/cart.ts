import { Router, type IRouter } from "express";
import { eq, and, sql } from "drizzle-orm";
import { db, cartItemsTable, productsTable } from "@workspace/db";
import {
  GetCartParams,
  AddToCartParams,
  AddToCartBody,
  UpdateCartItemParams,
  UpdateCartItemBody,
  RemoveCartItemParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function buildCart(sessionId: string) {
  const items = await db.select({
    id: cartItemsTable.id,
    productId: cartItemsTable.productId,
    quantity: cartItemsTable.quantity,
    price: cartItemsTable.price,
    productName: productsTable.name,
    productImageUrl: productsTable.imageUrl,
  })
    .from(cartItemsTable)
    .innerJoin(productsTable, eq(cartItemsTable.productId, productsTable.id))
    .where(eq(cartItemsTable.sessionId, sessionId));

  const cartItems = items.map(item => ({
    id: item.id,
    productId: item.productId,
    productName: item.productName,
    productImageUrl: item.productImageUrl,
    price: parseFloat(item.price as string),
    quantity: item.quantity,
    subtotal: parseFloat(item.price as string) * item.quantity,
  }));

  const subtotal = cartItems.reduce((sum, i) => sum + i.subtotal, 0);

  return {
    sessionId,
    items: cartItems,
    subtotal: Math.round(subtotal * 100) / 100,
    itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
  };
}

router.get("/cart/:sessionId", async (req, res): Promise<void> => {
  const params = GetCartParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  res.json(await buildCart(params.data.sessionId));
});

router.post("/cart/:sessionId/items", async (req, res): Promise<void> => {
  const params = AddToCartParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = AddToCartBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, body.data.productId));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const existing = await db.select().from(cartItemsTable)
    .where(and(
      eq(cartItemsTable.sessionId, params.data.sessionId),
      eq(cartItemsTable.productId, body.data.productId),
    ))
    .limit(1);

  if (existing[0]) {
    await db.update(cartItemsTable)
      .set({ quantity: existing[0].quantity + body.data.quantity })
      .where(eq(cartItemsTable.id, existing[0].id));
  } else {
    await db.insert(cartItemsTable).values({
      sessionId: params.data.sessionId,
      productId: body.data.productId,
      quantity: body.data.quantity,
      price: product.price,
    });
  }

  res.json(await buildCart(params.data.sessionId));
});

router.patch("/cart/:sessionId/items/:itemId", async (req, res): Promise<void> => {
  const params = UpdateCartItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateCartItemBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  if (body.data.quantity <= 0) {
    await db.delete(cartItemsTable).where(eq(cartItemsTable.id, params.data.itemId));
  } else {
    await db.update(cartItemsTable)
      .set({ quantity: body.data.quantity })
      .where(eq(cartItemsTable.id, params.data.itemId));
  }

  res.json(await buildCart(params.data.sessionId));
});

router.delete("/cart/:sessionId/items/:itemId", async (req, res): Promise<void> => {
  const params = RemoveCartItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(cartItemsTable).where(eq(cartItemsTable.id, params.data.itemId));
  res.json(await buildCart(params.data.sessionId));
});

export default router;
