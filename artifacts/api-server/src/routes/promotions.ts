import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, promotionsTable } from "@workspace/db";
import {
  CreatePromotionBody,
  ValidateCouponBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function formatPromotion(p: any) {
  return {
    id: p.id,
    name: p.name,
    code: p.code ?? null,
    type: p.type,
    value: parseFloat(p.value),
    minOrderAmount: p.minOrderAmount ? parseFloat(p.minOrderAmount) : null,
    maxUses: p.maxUses ?? null,
    usedCount: p.usedCount,
    isActive: p.isActive,
    startsAt: p.startsAt?.toISOString() ?? null,
    expiresAt: p.expiresAt?.toISOString() ?? null,
    createdAt: p.createdAt.toISOString(),
  };
}

router.get("/promotions", async (_req, res): Promise<void> => {
  const promotions = await db.select().from(promotionsTable).where(eq(promotionsTable.isActive, true));
  res.json(promotions.map(formatPromotion));
});

router.post("/promotions", async (req, res): Promise<void> => {
  const parsed = CreatePromotionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [promotion] = await db.insert(promotionsTable).values({
    ...parsed.data,
    value: String(parsed.data.value),
    minOrderAmount: parsed.data.minOrderAmount ? String(parsed.data.minOrderAmount) : null,
    startsAt: parsed.data.startsAt ? new Date(parsed.data.startsAt) : null,
    expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
  }).returning();

  res.status(201).json(formatPromotion(promotion));
});

router.post("/promotions/validate", async (req, res): Promise<void> => {
  const parsed = ValidateCouponBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { code, orderAmount } = parsed.data;
  const [promo] = await db.select().from(promotionsTable).where(eq(promotionsTable.code, code));

  if (!promo || !promo.isActive) {
    res.json({ valid: false, discount: null, message: "Invalid or expired coupon code" });
    return;
  }

  if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
    res.json({ valid: false, discount: null, message: "This coupon has expired" });
    return;
  }

  if (promo.minOrderAmount && orderAmount < parseFloat(promo.minOrderAmount as string)) {
    res.json({ valid: false, discount: null, message: `Minimum order of $${promo.minOrderAmount} required` });
    return;
  }

  if (promo.maxUses && promo.usedCount >= promo.maxUses) {
    res.json({ valid: false, discount: null, message: "Coupon usage limit reached" });
    return;
  }

  let discount = 0;
  if (promo.type === "percentage") {
    discount = orderAmount * (parseFloat(promo.value as string) / 100);
  } else if (promo.type === "fixed") {
    discount = parseFloat(promo.value as string);
  }

  res.json({
    valid: true,
    discount: Math.round(discount * 100) / 100,
    message: `Coupon applied: ${promo.type === "percentage" ? promo.value + "% off" : "$" + promo.value + " off"}`,
    promotion: formatPromotion(promo),
  });
});

export default router;
