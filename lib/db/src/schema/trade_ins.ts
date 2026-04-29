import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tradeInsTable = pgTable("trade_ins", {
  id: serial("id").primaryKey(),
  tradeInNumber: text("trade_in_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  deviceType: text("device_type").notNull(),
  deviceBrand: text("device_brand").notNull(),
  deviceModel: text("device_model").notNull(),
  storageGb: integer("storage_gb"),
  ramGb: integer("ram_gb"),
  condition: text("condition").notNull().default("good"),
  conditionNotes: text("condition_notes"),
  imei: text("imei"),
  serialNumber: text("serial_number"),
  offeredValue: numeric("offered_value", { precision: 10, scale: 2 }),
  agreedValue: numeric("agreed_value", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("assessment"),
  assessedBy: text("assessed_by"),
  linkedOrderId: integer("linked_order_id"),
  paymentMethod: text("payment_method"),
  paymentRef: text("payment_ref"),
  notes: text("notes"),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertTradeInSchema = createInsertSchema(tradeInsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertTradeIn = z.infer<typeof insertTradeInSchema>;
export type TradeIn = typeof tradeInsTable.$inferSelect;
