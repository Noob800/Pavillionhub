import { Router, type IRouter } from "express";
import { desc, eq, and, like } from "drizzle-orm";
import { db, mpesaTransactionsTable } from "@workspace/db";

const router: IRouter = Router();

function fmt(t: any) {
  return {
    ...t,
    amount: parseFloat(t.amount),
    transactionDate: t.transactionDate.toISOString(),
    createdAt: t.createdAt.toISOString(),
    reconciledAt: t.reconciledAt?.toISOString() ?? null,
  };
}

router.get("/mpesa", async (req, res): Promise<void> => {
  const { status, q, limit = "100" } = req.query as Record<string, string>;
  const conditions = [];
  if (status) conditions.push(eq(mpesaTransactionsTable.status, status));
  if (q) conditions.push(like(mpesaTransactionsTable.mpesaRef, `%${q}%`));
  const rows = await db.select().from(mpesaTransactionsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(mpesaTransactionsTable.transactionDate))
    .limit(parseInt(limit));
  const summary = {
    total: rows.reduce((s, r) => s + parseFloat(r.amount), 0),
    count: rows.length,
    matched: rows.filter(r => r.status === "matched").length,
    unmatched: rows.filter(r => r.status === "unmatched").length,
  };
  res.json({ transactions: rows.map(fmt), summary });
});

router.post("/mpesa", async (req, res): Promise<void> => {
  const [row] = await db.insert(mpesaTransactionsTable).values(req.body).returning();
  res.status(201).json(fmt(row));
});

router.patch("/mpesa/:id/reconcile", async (req, res): Promise<void> => {
  const { linkedOrderId, linkedRepairId, linkedQuotationId, reconciledBy } = req.body;
  const [row] = await db.update(mpesaTransactionsTable)
    .set({ status: "matched", linkedOrderId, linkedRepairId, linkedQuotationId, reconciledBy, reconciledAt: new Date() })
    .where(eq(mpesaTransactionsTable.id, parseInt(req.params.id)))
    .returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(fmt(row));
});

export default router;
