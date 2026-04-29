import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, whatsappLeadsTable } from "@workspace/db";

const router: IRouter = Router();

function fmt(l: any) {
  return {
    ...l,
    budget: l.budget ? parseFloat(l.budget) : null,
    createdAt: l.createdAt.toISOString(),
    updatedAt: l.updatedAt.toISOString(),
    followUpAt: l.followUpAt?.toISOString() ?? null,
    lastContactedAt: l.lastContactedAt?.toISOString() ?? null,
    convertedAt: l.convertedAt?.toISOString() ?? null,
  };
}

router.get("/leads", async (req, res): Promise<void> => {
  const { status } = req.query as Record<string, string>;
  const rows = await db.select().from(whatsappLeadsTable)
    .where(status ? eq(whatsappLeadsTable.status, status) : undefined)
    .orderBy(desc(whatsappLeadsTable.createdAt));
  const pipeline = {
    new: rows.filter(r => r.status === "new").length,
    contacted: rows.filter(r => r.status === "contacted").length,
    quoted: rows.filter(r => r.status === "quoted").length,
    converted: rows.filter(r => r.status === "converted").length,
    lost: rows.filter(r => r.status === "lost").length,
  };
  res.json({ leads: rows.map(fmt), pipeline, total: rows.length });
});

router.post("/leads", async (req, res): Promise<void> => {
  const [row] = await db.insert(whatsappLeadsTable).values(req.body).returning();
  res.status(201).json(fmt(row));
});

router.patch("/leads/:id", async (req, res): Promise<void> => {
  const update = { ...req.body };
  if (req.body.status === "converted" && !req.body.convertedAt) update.convertedAt = new Date();
  const [row] = await db.update(whatsappLeadsTable).set(update).where(eq(whatsappLeadsTable.id, parseInt(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(fmt(row));
});

export default router;
