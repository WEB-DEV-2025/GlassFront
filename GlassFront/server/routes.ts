import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { documentProcessor } from "./services/document-processor";
import { insertDocumentSchema, processingOptionsSchema } from "@shared/schema";
import multer from "multer";
import { z } from "zod";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'image/jpeg',
      'image/png',
      'image/tiff',
      'image/jpg'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Please upload PDF, DOCX, PPTX, or image files.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all documents
  app.get("/api/documents", async (req, res) => {
    try {
      const documents = await storage.getAllDocuments();
      res.json(documents);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch documents" 
      });
    }
  });

  // Get single document
  app.get("/api/documents/:id", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch document" 
      });
    }
  });

  // Get processing stages for a document
  app.get("/api/documents/:id/stages", async (req, res) => {
    try {
      const stages = await storage.getProcessingStages(req.params.id);
      res.json(stages);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch processing stages" 
      });
    }
  });

  // Upload and process document
  app.post("/api/parse", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Parse processing options
      let processingOptions;
      try {
        processingOptions = processingOptionsSchema.parse(
          req.body.options ? JSON.parse(req.body.options) : {}
        );
      } catch (parseError) {
        return res.status(400).json({ 
          message: "Invalid processing options",
          details: parseError instanceof Error ? parseError.message : "Unknown parsing error"
        });
      }

      // Create document record
      const documentData = {
        filename: req.file.filename || `upload_${Date.now()}_${req.file.originalname}`,
        originalName: req.file.originalname,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
        processingOptions
      };

      const document = await storage.createDocument(documentData);

      // Start processing asynchronously
      setImmediate(async () => {
        try {
          await documentProcessor.processDocument(
            document.id,
            req.file!.buffer,
            req.file!.originalname,
            processingOptions
          );
        } catch (processingError) {
          console.error(`Processing failed for document ${document.id}:`, processingError);
        }
      });

      res.json({ 
        documentId: document.id,
        message: "Document uploaded successfully. Processing started.",
        document
      });

    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to process document" 
      });
    }
  });

  // Download JSON output
  app.get("/api/documents/:id/download/json", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      
      if (!document.jsonOutput) {
        return res.status(400).json({ message: "JSON output not available" });
      }

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="${document.originalName}_output.json"`);
      res.send(JSON.stringify(document.jsonOutput, null, 2));
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to download JSON" 
      });
    }
  });

  // Download Markdown output
  app.get("/api/documents/:id/download/markdown", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      
      if (!document.markdownOutput) {
        return res.status(400).json({ message: "Markdown output not available" });
      }

      res.setHeader('Content-Type', 'text/markdown');
      res.setHeader('Content-Disposition', `attachment; filename="${document.originalName}_output.md"`);
      res.send(document.markdownOutput);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to download Markdown" 
      });
    }
  });

  // Delete document
  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const success = await storage.deleteDocument(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Document not found" });
      }
      res.json({ message: "Document deleted successfully" });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to delete document" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
