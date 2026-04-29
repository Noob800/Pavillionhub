import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const warrantiesTable = pgTable("warranties", {
  id: serial("id").primaryKey(),
  warrantyNumber: text("warranty_number").notNull().unique(),
  customerId: integer("customer_id"),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  productId: integer("product_id"),
  productName: text("product_name").notNull(),
  serialNumber: text("serial_number"),
  orderId: integer("order_id"),
  repairId: integer("repair_id"),
  saleType: text("sale_type").notNull().default("product"),
  purchaseDate: timestamp("purchase_date", { withTimezone: true }).notNull(),
  expiryDate: timestamp("expiry_date", { withTimezone: true }).notNull(),
  purchaseAmount: numeric("purchase_amount", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("active"),
  claimsCount: integer("claims_count").notNull().default(0),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertWarrantySchema = createInsertSchema(warrantiesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertWarranty = z.infer<typeof insertWarrantySchema>;
export type Warranty = typeof warrantiesTable.$inferSelect;
