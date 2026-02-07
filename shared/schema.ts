import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const analysisSessions = pgTable("analysis_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  duration: real("duration"), // in seconds
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
  analysisStatus: text("analysis_status", { enum: ["pending", "processing", "completed", "error"] }).default("pending").notNull(),
  fraudProbability: real("fraud_probability"), // 0-100
  confidence: real("confidence"), // 0-100
  riskLevel: text("risk_level", { enum: ["low", "medium", "high"] }),
  analysisDetails: json("analysis_details"), // detailed analysis results from ML model
  errorMessage: text("error_message"),
  completedAt: timestamp("completed_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAnalysisSessionSchema = createInsertSchema(analysisSessions).pick({
  filename: true,
  fileSize: true,
  mimeType: true,
  duration: true,
});

export const updateAnalysisResultSchema = createInsertSchema(analysisSessions).pick({
  fraudProbability: true,
  confidence: true,
  riskLevel: true,
  analysisDetails: true,
  errorMessage: true,
}).partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type AnalysisSession = typeof analysisSessions.$inferSelect;
export type InsertAnalysisSession = z.infer<typeof insertAnalysisSessionSchema>;
export type UpdateAnalysisResult = z.infer<typeof updateAnalysisResultSchema>;
