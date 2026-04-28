import { Router, type IRouter } from "express";
import { eq, desc, sql, ilike, or } from "drizzle-orm";
import { db, ordersTable, productsTable, customersTable } from "@workspace/db";
import {
  ListOrdersQueryParams,
  CreateOrderBody,
  GetOrderParams,
  UpdateOrderStatusParams,
  UpdateOrderStatusBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function generateOrderNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${ts}-${rand}`;
}

function formatOrder(o: any) {
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    customerId: o.customerId ?? null,
    customerName: o.customerName,
    customerEmail: o.customerEmail,
    customerPhone: o.customerPhone ?? null,
    status: o.status,
    items: o.items || [],
    subtotal: parseFloat(o.subtotal),
    discount: parseFloat(o.discount || "0"),
    total: parseFloat(o.total),
    paymentMethod: o.paymentMethod ?? null,
    paymentStatus: o.paymentStatus,
    shippingAddress: o.shippingAddress ?? null,
    notes: o.notes ?? null,
    createdAt: o.createdAt.toISOString(),
    updatedAt: o.updatedAt.toISOString(),
  };
}

router.get("/orders", async (req, res): Promise<void> => {
  const params = ListOrdersQueryParams.safeParse(req.query);
  const page = params.success ? (params.data.page ?? 1) : 1;
  const limit = params.success ? (params.data.limit ?? 20) : 20;
  const status = params.success ? params.data.status : null;

  const conditions = status ? [eq(ordersTable.status, status)] : [];
  const offset = (Number(page) - 1) * Number(limit);

  const [orders, countResult] = await Promise.all([
    db.select().from(ordersTable)
      .where(conditions.length ? conditions[0] : undefined)
      .orderBy(desc(ordersTable.createdAt))
      .limit(Number(limit))
      .offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(ordersTable)
      .where(conditions.length ? conditions[0] : undefined),
  ]);

  const total = countResult[0]?.count ?? 0;
  res.json({
    orders: orders.map(formatOrder),
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
  });
});

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, couponCode, discount, ...rest } = parsed.data;

  const orderItems = await Promise.all(items.map(async (item) => {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId));
    return {
      productId: item.productId,
      productName: product?.name ?? "Unknown",
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    };
  }));

  const subtotal = orderItems.reduce((sum, i) => sum + i.subtotal, 0);
  const discountAmount = discount ?? 0;
  const total = subtotal - discountAmount;

  const [order] = await db.insert(ordersTable).values({
    orderNumber: generateOrderNumber(),
    ...rest,
    items: orderItems as any,
    subtotal: String(subtotal),
    discount: String(discountAmount),
    total: String(total),
    status: "pending",
    paymentStatus: "pending",
  }).returning();

  res.status(201).json(formatOrder(order));
});

router.get("/orders/:id", async (req, res): Promise<void> => {
  const params = GetOrderParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, params.data.id));
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json(formatOrder(order));
});

router.patch("/orders/:id", async (req, res): Promise<void> => {
  const params = UpdateOrderStatusParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateOrderStatusBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const updateData: any = { updatedAt: new Date() };
  if (body.data.status) updateData.status = body.data.status;
  if (body.data.paymentStatus) updateData.paymentStatus = body.data.paymentStatus;
  if (body.data.notes != null) updateData.notes = body.data.notes;

  const [order] = await db.update(ordersTable)
    .set(updateData)
    .where(eq(ordersTable.id, params.data.id))
    .returning();

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json(formatOrder(order));
});

export default router;
