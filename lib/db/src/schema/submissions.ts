import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const submissionsTable = pgTable("submissions", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  businessName: text("business_name").notNull(),
  businessType: text("business_type").notNull(),
  businessDescription: text("business_description").notNull(),
  services: jsonb("services").notNull().$type<string[]>(),
  features: jsonb("features").$type<string[]>(),
  budget: text("budget"),
  timeline: text("timeline"),
  aiProposal: text("ai_proposal"),
  status: text("status", {
    enum: ["new", "in_review", "contacted", "completed"],
  })
    .notNull()
    .default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSubmissionSchema = createInsertSchema(submissionsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type Submission = typeof submissionsTable.$inferSelect;
