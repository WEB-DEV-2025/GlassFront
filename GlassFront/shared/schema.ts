import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: real("file_size").notNull(),
  status: text("status").notNull().default("uploaded"), // uploaded, processing, completed, failed
  processingOptions: json("processing_options"),
  results: json("results"),
  jsonOutput: json("json_output"),
  markdownOutput: text("markdown_output"),
  confidence: real("confidence"),
  languagesDetected: json("languages_detected"),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const processingStages = pgTable("processing_stages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  documentId: varchar("document_id").references(() => documents.id).notNull(),
  stageName: text("stage_name").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  progress: real("progress").default(0),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  errorMessage: text("error_message"),
});

export const insertDocumentSchema = createInsertSchema(documents).pick({
  filename: true,
  originalName: true,
  fileType: true,
  fileSize: true,
  processingOptions: true,
});

export const insertProcessingStageSchema = createInsertSchema(processingStages).pick({
  documentId: true,
  stageName: true,
  status: true,
  progress: true,
});

export const processingOptionsSchema = z.object({
  autoDetectLanguage: z.boolean().default(true),
  extractText: z.boolean().default(true),
  extractTables: z.boolean().default(true),
  extractImages: z.boolean().default(true),
  extractCharts: z.boolean().default(true),
  extractForms: z.boolean().default(false),
  redactPII: z.boolean().default(false),
  languages: z.array(z.string()).optional(),
});

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;
export type InsertProcessingStage = z.infer<typeof insertProcessingStageSchema>;
export type ProcessingStage = typeof processingStages.$inferSelect;
export type ProcessingOptions = z.infer<typeof processingOptionsSchema>;

export interface DocumentBlock {
  id: string;
  type: 'text' | 'heading' | 'table' | 'image' | 'chart' | 'form' | 'equation' | 'caption' | 'reference' | 'header' | 'footer' | 'list';
  text?: string;
  bbox: [number, number, number, number];
  page: number;
  confidence: number;
  language?: string;
  metadata?: Record<string, any>;
}

export interface KeyPoint {
  id: string;
  title: string;
  description: string;
  category: 'summary' | 'insight' | 'data' | 'action' | 'warning';
  confidence: number;
  pageReferences: number[];
}

export interface ProcessingResult {
  document: {
    id: string;
    pages: number;
    languages: string[];
    confidence: number;
    blocks: DocumentBlock[];
    tables?: any[];
    images?: any[];
    charts?: any[];
    forms?: any[];
    keyPoints?: KeyPoint[];
  };
  metadata: {
    processingTime: number;
    stages: string[];
    fileInfo: {
      name: string;
      size: number;
      type: string;
    };
  };
}
