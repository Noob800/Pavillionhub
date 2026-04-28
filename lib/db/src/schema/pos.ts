import { pgTable, text, serial, timestamp, numeric, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const posSalesTable = pgTable("pos_sales", {
  id: serial("id").primaryKey(),
  saleNumber: text("sale_number").notNull().unique(),
  cashierId: text("cashier_id"),
  cashierName: text("cashier_name"),
  customerName: text("customer_name"),
  items: jsonb("items").notNull().default([]),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  discount: numeric("discount", { precision: 10, scale: 2 }).notNull().default("0"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method").notNull().default("cash"),
  amountTendered: numeric("amount_tendered", { precision: 10, scale: 2 }),
  change: numeric("change", { precision: 10, scale: 2 }),
  receiptNote: text("receipt_note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPosSaleSchema = createInsertSchema(posSalesTable).omit({ id: true, createdAt: true });
export type InsertPosSale = z.infer<typeof insertPosSaleSchema>;
export type PosSale = typeof posSalesTable.$inferSelect;
