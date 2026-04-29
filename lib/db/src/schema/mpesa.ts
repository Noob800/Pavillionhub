import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const mpesaTransactionsTable = pgTable("mpesa_transactions", {
  id: serial("id").primaryKey(),
  mpesaRef: text("mpesa_ref").notNull().unique(),
  transactionDate: timestamp("transaction_date", { withTimezone: true }).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  phoneNumber: text("phone_number").notNull(),
  accountName: text("account_name"),
  transactionType: text("transaction_type").notNull().default("paybill"),
  status: text("status").notNull().default("unmatched"),
  linkedOrderId: integer("linked_order_id"),
  linkedRepairId: integer("linked_repair_id"),
  linkedQuotationId: integer("linked_quotation_id"),
  linkedPosSaleId: integer("linked_pos_sale_id"),
  notes: text("notes"),
  reconciledBy: text("reconciled_by"),
  reconciledAt: timestamp("reconciled_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMpesaTransactionSchema = createInsertSchema(mpesaTransactionsTable).omit({ id: true, createdAt: true });
export type InsertMpesaTransaction = z.infer<typeof insertMpesaTransactionSchema>;
export type MpesaTransaction = typeof mpesaTransactionsTable.$inferSelect;
