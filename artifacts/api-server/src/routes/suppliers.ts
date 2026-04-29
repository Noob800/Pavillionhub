import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, suppliersTable, purchaseOrdersTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/suppliers", async (req, res): Promise<void> => {
  const rows = await db.select().from(suppliersTable).orderBy(desc(suppliersTable.createdAt));
  res.json({ suppliers: rows.map(s => ({ ...s, totalPurchased: parseFloat(s.totalPurchased) })), total: rows.length });
});

router.post("/suppliers", async (req, res): Promise<void> => {
  const [row] = await db.insert(suppliersTable).values(req.body).returning();
  res.status(201).json(row);
});

router.patch("/suppliers/:id", async (req, res): Promise<void> => {
  const [row] = await db.update(suppliersTable).set(req.body).where(eq(suppliersTable.id, parseInt(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row);
});

router.get("/procurement", async (req, res): Promise<void> => {
  const { status } = req.query as Record<string, string>;
  const rows = await db.select().from(purchaseOrdersTable)
    .where(status ? eq(purchaseOrdersTable.status, status) : undefined)
    .orderBy(desc(purchaseOrdersTable.createdAt));
  res.json({ purchaseOrders: rows.map(po => ({
    ...po,
    subtotal: parseFloat(po.subtotal),
    taxAmount: parseFloat(po.taxAmount),
    total: parseFloat(po.total),
    createdAt: po.createdAt.toISOString(),
    updatedAt: po.updatedAt.toISOString(),
    expectedDelivery: po.expectedDelivery?.toISOString() ?? null,
    receivedAt: po.receivedAt?.toISOString() ?? null,
  })), total: rows.length });
});

router.post("/procurement", async (req, res): Promise<void> => {
  const poNumber = `PO-${Date.now().toString().slice(-6)}`;
  const [row] = await db.insert(purchaseOrdersTable).values({ ...req.body, poNumber }).returning();
  res.status(201).json(row);
});

router.patch("/procurement/:id", async (req, res): Promise<void> => {
  const update = { ...req.body };
  if (req.body.status === "received" && !req.body.receivedAt) update.receivedAt = new Date();
  const [row] = await db.update(purchaseOrdersTable).set(update).where(eq(purchaseOrdersTable.id, parseInt(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row);
});

export default router;
