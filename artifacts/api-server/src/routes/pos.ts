import { Router, type IRouter } from "express";
import { desc, sql, gte, eq, ilike } from "drizzle-orm";
import { db, posSalesTable, productsTable } from "@workspace/db";
import {
  CreatePosSaleBody,
  ListPosSalesQueryParams,
  GetPosSummaryQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function generateSaleNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `POS-${ts}-${rand}`;
}

function formatPosSale(s: any) {
  return {
    id: s.id,
    saleNumber: s.saleNumber,
    cashierId: s.cashierId ?? null,
    cashierName: s.cashierName ?? null,
    customerName: s.customerName ?? null,
    items: s.items || [],
    subtotal: parseFloat(s.subtotal),
    discount: parseFloat(s.discount || "0"),
    total: parseFloat(s.total),
    paymentMethod: s.paymentMethod,
    amountTendered: s.amountTendered ? parseFloat(s.amountTendered) : null,
    change: s.change ? parseFloat(s.change) : null,
    receiptNote: s.receiptNote ?? null,
    createdAt: s.createdAt.toISOString(),
  };
}

router.get("/pos/products", async (req, res): Promise<void> => {
  const { q } = req.query as { q?: string };
  const products = q
    ? await db.select().from(productsTable)
        .where(ilike(productsTable.name, `%${q}%`))
        .orderBy(productsTable.name)
        .limit(40)
    : await db.select().from(productsTable)
        .where(gte(productsTable.stockQty, 1))
        .orderBy(productsTable.name)
        .limit(40);

  res.json(products.map(p => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    price: parseFloat(p.price),
    imageUrl: p.imageUrl,
    stockQty: p.stockQty,
    brand: p.brand,
  })));
});

router.post("/pos/sale", async (req, res): Promise<void> => {
  const parsed = CreatePosSaleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, discount, paymentMethod, amountTendered, ...rest } = parsed.data;

  const saleItems = await Promise.all(items.map(async (item) => {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId));
    return {
      productId: item.productId,
      productName: product?.name ?? "Unknown",
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    };
  }));

  const subtotal = saleItems.reduce((sum, i) => sum + i.subtotal, 0);
  const discountAmount = discount ?? 0;
  const total = subtotal - discountAmount;
  const change = amountTendered ? amountTendered - total : null;

  const [sale] = await db.insert(posSalesTable).values({
    saleNumber: generateSaleNumber(),
    ...rest,
    items: saleItems as any,
    subtotal: String(subtotal),
    discount: String(discountAmount),
    total: String(total),
    paymentMethod,
    amountTendered: amountTendered ? String(amountTendered) : null,
    change: change != null ? String(Math.max(0, change)) : null,
  }).returning();

  for (const item of items) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId));
    if (product) {
      await db.update(productsTable)
        .set({ stockQty: Math.max(0, product.stockQty - item.quantity), updatedAt: new Date() })
        .where(eq(productsTable.id, item.productId));
    }
  }

  res.status(201).json(formatPosSale(sale));
});

router.get("/pos/sales", async (req, res): Promise<void> => {
  const params = ListPosSalesQueryParams.safeParse(req.query);
  const page = params.success ? (params.data.page ?? 1) : 1;
  const limit = params.success ? (params.data.limit ?? 20) : 20;

  const offset = (Number(page) - 1) * Number(limit);

  const [sales, countResult] = await Promise.all([
    db.select().from(posSalesTable)
      .orderBy(desc(posSalesTable.createdAt))
      .limit(Number(limit))
      .offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(posSalesTable),
  ]);

  const total = countResult[0]?.count ?? 0;
  res.json({
    sales: sales.map(formatPosSale),
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
  });
});

router.get("/pos/summary", async (req, res): Promise<void> => {
  const params = GetPosSummaryQueryParams.safeParse(req.query);
  const dateStr = params.success ? params.data.date : null;

  const date = dateStr ? new Date(dateStr) : new Date();
  const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

  const sales = await db.select().from(posSalesTable)
    .where(sql`created_at >= ${startOfDay} and created_at < ${endOfDay}`);

  const totalRevenue = sales.reduce((sum, s) => sum + parseFloat(s.total as string), 0);
  const totalSales = sales.length;

  const byMethod = sales.reduce((acc, s) => {
    acc[s.paymentMethod] = (acc[s.paymentMethod] || 0) + parseFloat(s.total as string);
    return acc;
  }, {} as Record<string, number>);

  res.json({
    date: startOfDay.toISOString().split("T")[0],
    totalSales,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    cashSales: Math.round((byMethod.cash || 0) * 100) / 100,
    cardSales: Math.round((byMethod.card || 0) * 100) / 100,
    mobileSales: Math.round((byMethod.mobile || 0) * 100) / 100,
    bankTransferSales: Math.round((byMethod.bank_transfer || 0) * 100) / 100,
    topProducts: [],
  });
});

export default router;
