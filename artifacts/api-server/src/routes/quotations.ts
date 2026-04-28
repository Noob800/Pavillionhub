import { Router, type IRouter } from "express";
import { eq, desc, sql } from "drizzle-orm";
import { db, quotationsTable, productsTable } from "@workspace/db";
import {
  ListQuotationsQueryParams,
  CreateQuotationBody,
  GetQuotationParams,
  UpdateQuotationParams,
  UpdateQuotationBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function generateQuoteNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `QUO-${ts}-${rand}`;
}

function formatQuotation(q: any) {
  return {
    id: q.id,
    quoteNumber: q.quoteNumber,
    customerId: q.customerId ?? null,
    customerName: q.customerName,
    customerEmail: q.customerEmail,
    customerPhone: q.customerPhone ?? null,
    status: q.status,
    items: q.items || [],
    subtotal: parseFloat(q.subtotal),
    discount: parseFloat(q.discount || "0"),
    total: parseFloat(q.total),
    validUntil: q.validUntil?.toISOString() ?? null,
    notes: q.notes ?? null,
    whatsappSent: q.whatsappSent,
    createdAt: q.createdAt.toISOString(),
    updatedAt: q.updatedAt.toISOString(),
  };
}

router.get("/quotations", async (req, res): Promise<void> => {
  const params = ListQuotationsQueryParams.safeParse(req.query);
  const page = params.success ? (params.data.page ?? 1) : 1;
  const limit = params.success ? (params.data.limit ?? 20) : 20;
  const status = params.success ? params.data.status : null;

  const offset = (Number(page) - 1) * Number(limit);
  const condition = status ? eq(quotationsTable.status, status) : undefined;

  const [quotations, countResult] = await Promise.all([
    db.select().from(quotationsTable)
      .where(condition)
      .orderBy(desc(quotationsTable.createdAt))
      .limit(Number(limit))
      .offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(quotationsTable).where(condition),
  ]);

  const total = countResult[0]?.count ?? 0;
  res.json({
    quotations: quotations.map(formatQuotation),
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
  });
});

router.post("/quotations", async (req, res): Promise<void> => {
  const parsed = CreateQuotationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, discount, validDays, ...rest } = parsed.data;

  const quoteItems = await Promise.all(items.map(async (item) => {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId));
    const unitPrice = parseFloat(product?.price ?? "0");
    const itemDiscount = item.discount ?? 0;
    const subtotal = unitPrice * item.quantity * (1 - itemDiscount / 100);
    return {
      productId: item.productId,
      productName: product?.name ?? "Unknown",
      unitPrice,
      quantity: item.quantity,
      discount: itemDiscount,
      subtotal: Math.round(subtotal * 100) / 100,
    };
  }));

  const subtotal = quoteItems.reduce((sum, i) => sum + i.subtotal, 0);
  const discountAmount = discount ?? 0;
  const total = subtotal - discountAmount;

  const validUntil = validDays ? new Date(Date.now() + validDays * 24 * 60 * 60 * 1000) : null;

  const [quotation] = await db.insert(quotationsTable).values({
    quoteNumber: generateQuoteNumber(),
    ...rest,
    items: quoteItems as any,
    subtotal: String(Math.round(subtotal * 100) / 100),
    discount: String(discountAmount),
    total: String(Math.round(total * 100) / 100),
    status: "draft",
    validUntil: validUntil ?? undefined,
  }).returning();

  res.status(201).json(formatQuotation(quotation));
});

router.get("/quotations/:id", async (req, res): Promise<void> => {
  const params = GetQuotationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [quotation] = await db.select().from(quotationsTable).where(eq(quotationsTable.id, params.data.id));
  if (!quotation) {
    res.status(404).json({ error: "Quotation not found" });
    return;
  }

  res.json(formatQuotation(quotation));
});

router.patch("/quotations/:id", async (req, res): Promise<void> => {
  const params = UpdateQuotationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateQuotationBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const updateData: any = { updatedAt: new Date() };
  if (body.data.status) updateData.status = body.data.status;
  if (body.data.notes != null) updateData.notes = body.data.notes;
  if (body.data.whatsappSent != null) updateData.whatsappSent = body.data.whatsappSent;

  const [quotation] = await db.update(quotationsTable)
    .set(updateData)
    .where(eq(quotationsTable.id, params.data.id))
    .returning();

  if (!quotation) {
    res.status(404).json({ error: "Quotation not found" });
    return;
  }

  res.json(formatQuotation(quotation));
});

export default router;
