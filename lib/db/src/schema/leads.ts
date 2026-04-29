import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const whatsappLeadsTable = pgTable("whatsapp_leads", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  source: text("source").notNull().default("whatsapp"),
  interest: text("interest").notNull(),
  budget: numeric("budget", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("new"),
  assignedTo: text("assigned_to"),
  quotationId: integer("quotation_id"),
  orderId: integer("order_id"),
  followUpAt: timestamp("follow_up_at", { withTimezone: true }),
  lastContactedAt: timestamp("last_contacted_at", { withTimezone: true }),
  convertedAt: timestamp("converted_at", { withTimezone: true }),
  lostReason: text("lost_reason"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertLeadSchema = createInsertSchema(whatsappLeadsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof whatsappLeadsTable.$inferSelect;
