import { Router, type IRouter } from "express";
import { desc, eq, like, or, sql } from "drizzle-orm";
import { db, repairsTable } from "@workspace/db";

const router: IRouter = Router();

function formatRepair(r: any) {
  return {
    ...r,
    estimatedCost: r.estimatedCost ? parseFloat(r.estimatedCost) : null,
    finalCost: r.finalCost ? parseFloat(r.finalCost) : null,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    completedAt: r.completedAt?.toISOString() ?? null,
    collectedAt: r.collectedAt?.toISOString() ?? null,
  };
}

router.get("/repairs", async (req, res): Promise<void> => {
  const { status, q, limit = "50", offset = "0" } = req.query as Record<string, string>;
  let query = db.select().from(repairsTable).$dynamic();
  const conditions = [];
  if (status) conditions.push(eq(repairsTable.status, status));
  if (q) conditions.push(or(
    like(repairsTable.repairNumber, `%${q}%`),
    like(repairsTable.customerName, `%${q}%`),
    like(repairsTable.customerPhone, `%${q}%`),
    like(repairsTable.deviceModel, `%${q}%`),
  )!);
  const repairs = await db.select().from(repairsTable)
    .where(conditions.length ? (conditions.length === 1 ? conditions[0] : sql`${conditions[0]}`) : undefined)
    .orderBy(desc(repairsTable.createdAt))
    .limit(parseInt(limit))
    .offset(parseInt(offset));
  res.json({ repairs: repairs.map(formatRepair), total: repairs.length });
});

router.get("/repairs/:id", async (req, res): Promise<void> => {
  const { id } = req.params;
  const [repair] = await db.select().from(repairsTable).where(eq(repairsTable.id, parseInt(id)));
  if (!repair) { res.status(404).json({ error: "Repair not found" }); return; }
  res.json(formatRepair(repair));
});

router.post("/repairs", async (req, res): Promise<void> => {
  const body = req.body;
  const repairNumber = `RPR-${Date.now().toString().slice(-6)}`;
  const [repair] = await db.insert(repairsTable).values({ ...body, repairNumber }).returning();
  res.status(201).json(formatRepair(repair));
});

router.patch("/repairs/:id", async (req, res): Promise<void> => {
  const { id } = req.params;
  const body = req.body;
  const now = new Date();
  const update: Record<string, any> = { ...body };
  if (body.status === "completed" && !body.completedAt) update.completedAt = now;
  if (body.status === "collected" && !body.collectedAt) update.collectedAt = now;
  const [repair] = await db.update(repairsTable).set(update).where(eq(repairsTable.id, parseInt(id))).returning();
  if (!repair) { res.status(404).json({ error: "Repair not found" }); return; }
  res.json(formatRepair(repair));
});

router.delete("/repairs/:id", async (req, res): Promise<void> => {
  const { id } = req.params;
  await db.delete(repairsTable).where(eq(repairsTable.id, parseInt(id)));
  res.json({ success: true });
});

export default router;
