import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, tradeInsTable } from "@workspace/db";

const router: IRouter = Router();

function fmt(t: any) {
  return {
    ...t,
    offeredValue: t.offeredValue ? parseFloat(t.offeredValue) : null,
    agreedValue: t.agreedValue ? parseFloat(t.agreedValue) : null,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
    completedAt: t.completedAt?.toISOString() ?? null,
  };
}

router.get("/trade-ins", async (req, res): Promise<void> => {
  const { status } = req.query as Record<string, string>;
  const rows = await db.select().from(tradeInsTable)
    .where(status ? eq(tradeInsTable.status, status) : undefined)
    .orderBy(desc(tradeInsTable.createdAt));
  res.json({ tradeIns: rows.map(fmt), total: rows.length });
});

router.get("/trade-ins/:id", async (req, res): Promise<void> => {
  const [row] = await db.select().from(tradeInsTable).where(eq(tradeInsTable.id, parseInt(req.params.id)));
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(fmt(row));
});

router.post("/trade-ins", async (req, res): Promise<void> => {
  const tradeInNumber = `TIN-${Date.now().toString().slice(-6)}`;
  const [row] = await db.insert(tradeInsTable).values({ ...req.body, tradeInNumber }).returning();
  res.status(201).json(fmt(row));
});

router.patch("/trade-ins/:id", async (req, res): Promise<void> => {
  const update = { ...req.body };
  if (req.body.status === "completed" && !req.body.completedAt) update.completedAt = new Date();
  const [row] = await db.update(tradeInsTable).set(update).where(eq(tradeInsTable.id, parseInt(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(fmt(row));
});

export default router;
