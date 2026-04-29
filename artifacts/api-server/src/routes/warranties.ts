import { Router, type IRouter } from "express";
import { desc, eq, like, sql } from "drizzle-orm";
import { db, warrantiesTable } from "@workspace/db";

const router: IRouter = Router();

function fmt(w: any) {
  return {
    ...w,
    purchaseAmount: w.purchaseAmount ? parseFloat(w.purchaseAmount) : null,
    purchaseDate: w.purchaseDate.toISOString(),
    expiryDate: w.expiryDate.toISOString(),
    createdAt: w.createdAt.toISOString(),
    updatedAt: w.updatedAt.toISOString(),
    isExpired: new Date(w.expiryDate) < new Date(),
    daysRemaining: Math.ceil((new Date(w.expiryDate).getTime() - Date.now()) / 86400000),
  };
}

router.get("/warranties", async (req, res): Promise<void> => {
  const { status, q } = req.query as Record<string, string>;
  const rows = await db.select().from(warrantiesTable)
    .where(status ? eq(warrantiesTable.status, status) : undefined)
    .orderBy(desc(warrantiesTable.createdAt));
  const filtered = q ? rows.filter(r =>
    r.customerName.toLowerCase().includes(q.toLowerCase()) ||
    r.customerPhone.includes(q) ||
    r.warrantyNumber.includes(q) ||
    r.productName.toLowerCase().includes(q.toLowerCase())
  ) : rows;
  res.json({ warranties: filtered.map(fmt), total: filtered.length });
});

router.post("/warranties", async (req, res): Promise<void> => {
  const warrantyNumber = `WRN-${Date.now().toString().slice(-6)}`;
  const [row] = await db.insert(warrantiesTable).values({ ...req.body, warrantyNumber }).returning();
  res.status(201).json(fmt(row));
});

router.patch("/warranties/:id", async (req, res): Promise<void> => {
  const [row] = await db.update(warrantiesTable).set(req.body).where(eq(warrantiesTable.id, parseInt(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(fmt(row));
});

export default router;
