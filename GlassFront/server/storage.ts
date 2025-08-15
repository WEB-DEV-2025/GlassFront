import { type Document, type InsertDocument, type ProcessingStage, type InsertProcessingStage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Document operations
  createDocument(document: InsertDocument): Promise<Document>;
  getDocument(id: string): Promise<Document | undefined>;
  updateDocument(id: string, updates: Partial<Document>): Promise<Document>;
  deleteDocument(id: string): Promise<boolean>;
  getAllDocuments(): Promise<Document[]>;
  
  // Processing stage operations
  createProcessingStage(stage: InsertProcessingStage): Promise<ProcessingStage>;
  getProcessingStages(documentId: string): Promise<ProcessingStage[]>;
  updateProcessingStage(id: string, updates: Partial<ProcessingStage>): Promise<ProcessingStage>;
}

export class MemStorage implements IStorage {
  private documents: Map<string, Document>;
  private processingStages: Map<string, ProcessingStage>;

  constructor() {
    this.documents = new Map();
    this.processingStages = new Map();
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const id = randomUUID();
    const document: Document = {
      ...insertDocument,
      id,
      status: "uploaded",
      results: null,
      jsonOutput: null,
      markdownOutput: null,
      confidence: null,
      languagesDetected: null,
      errorMessage: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.documents.set(id, document);
    return document;
  }

  async getDocument(id: string): Promise<Document | undefined> {
    return this.documents.get(id);
  }

  async updateDocument(id: string, updates: Partial<Document>): Promise<Document> {
    const existing = this.documents.get(id);
    if (!existing) {
      throw new Error(`Document with id ${id} not found`);
    }
    
    const updated: Document = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.documents.set(id, updated);
    return updated;
  }

  async deleteDocument(id: string): Promise<boolean> {
    return this.documents.delete(id);
  }

  async getAllDocuments(): Promise<Document[]> {
    return Array.from(this.documents.values()).sort(
      (a, b) => b.createdAt!.getTime() - a.createdAt!.getTime()
    );
  }

  async createProcessingStage(insertStage: InsertProcessingStage): Promise<ProcessingStage> {
    const id = randomUUID();
    const stage: ProcessingStage = {
      ...insertStage,
      id,
      progress: insertStage.progress || 0,
      status: insertStage.status || "pending",
      startedAt: null,
      completedAt: null,
      errorMessage: null,
    };
    this.processingStages.set(id, stage);
    return stage;
  }

  async getProcessingStages(documentId: string): Promise<ProcessingStage[]> {
    return Array.from(this.processingStages.values()).filter(
      stage => stage.documentId === documentId
    );
  }

  async updateProcessingStage(id: string, updates: Partial<ProcessingStage>): Promise<ProcessingStage> {
    const existing = this.processingStages.get(id);
    if (!existing) {
      throw new Error(`Processing stage with id ${id} not found`);
    }
    
    const updated: ProcessingStage = {
      ...existing,
      ...updates,
    };
    this.processingStages.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
