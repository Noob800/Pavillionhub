import { pgTable, text, serial, timestamp, numeric, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const repairsTable = pgTable("repairs", {
  id: serial("id").primaryKey(),
  repairNumber: text("repair_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  deviceType: text("device_type").notNull(),
  deviceBrand: text("device_brand").notNull(),
  deviceModel: text("device_model").notNull(),
  serialNumber: text("serial_number"),
  problemDescription: text("problem_description").notNull(),
  diagnosis: text("diagnosis"),
  status: text("status").notNull().default("intake"),
  priority: text("priority").notNull().default("normal"),
  technicianId: text("technician_id"),
  technicianName: text("technician_name"),
  estimatedCost: numeric("estimated_cost", { precision: 10, scale: 2 }),
  finalCost: numeric("final_cost", { precision: 10, scale: 2 }),
  partsUsed: jsonb("parts_used").notNull().default([]),
  paymentStatus: text("payment_status").notNull().default("pending"),
  paymentMethod: text("payment_method"),
  mpesaRef: text("mpesa_ref"),
  warrantyDays: integer("warranty_days").notNull().default(30),
  notes: text("notes"),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  collectedAt: timestamp("collected_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertRepairSchema = createInsertSchema(repairsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertRepair = z.infer<typeof insertRepairSchema>;
export type Repair = typeof repairsTable.$inferSelect;
