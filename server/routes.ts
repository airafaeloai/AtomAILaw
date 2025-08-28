import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertCaseSchema, insertDocumentSchema, insertAnalysisSchema, insertLegalDocumentSchema, insertPaymentSchema, insertBrandSchema } from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";

const JWT_SECRET = process.env.JWT_SECRET || "your-jwt-secret-key-change-in-production";

// File upload configuration
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, and PNG files are allowed.'));
    }
  },
});

// Middleware to verify JWT token
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize default brands
  try {
    const existingBrands = await storage.getAllBrands();
    if (existingBrands.length === 0) {
      // Create default brands
      await storage.createBrand({
        name: "AtomAI",
        domain: "atomai.pl",
        primaryColor: "#1D4ED8",
        accentColor: "#F59E0B",
        description: "Kancelaria Prawna",
        isActive: true,
      });

      await storage.createBrand({
        name: "Pismo od Komornika",
        domain: "pismoodkomornika.pl",
        primaryColor: "#DC2626",
        accentColor: "#F97316",
        description: "Profesjonalna pomoc w sprawach komorniczych",
        isActive: true,
      });

      await storage.createBrand({
        name: "Pismo z Sądu",
        domain: "pismzsadu.pl",
        primaryColor: "#7C3AED",
        accentColor: "#EC4899",
        description: "Wsparcie prawne w sprawach sądowych",
        isActive: true,
      });
    }
  } catch (error) {
    console.error("Failed to initialize default brands:", error);
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // Hash password
      if (userData.password) {
        userData.password = await bcrypt.hash(userData.password, 12);
      }

      const user = await storage.createUser(userData);
      
      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      const { password, ...userWithoutPassword } = user;
      res.status(201).json({ user: userWithoutPassword, token });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ message: "Registration failed", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user || !user.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // Brand routes
  app.get("/api/brands", async (req, res) => {
    try {
      const brands = await storage.getAllBrands();
      res.json(brands);
    } catch (error) {
      console.error("Failed to fetch brands:", error);
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.get("/api/brands/by-domain/:domain", async (req, res) => {
    try {
      const brand = await storage.getBrandByDomain(req.params.domain);
      if (!brand) {
        return res.status(404).json({ message: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      console.error("Failed to fetch brand:", error);
      res.status(500).json({ message: "Failed to fetch brand" });
    }
  });

  // Case routes (protected)
  app.get("/api/cases", authenticateToken, async (req: any, res) => {
    try {
      const cases = await storage.getCasesByUser(req.user.userId);
      res.json(cases);
    } catch (error) {
      console.error("Failed to fetch cases:", error);
      res.status(500).json({ message: "Failed to fetch cases" });
    }
  });

  app.get("/api/cases/:id", authenticateToken, async (req: any, res) => {
    try {
      const caseRecord = await storage.getCase(req.params.id);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }
      
      // Check if user owns the case or is an operator
      if (caseRecord.userId !== req.user.userId && req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(caseRecord);
    } catch (error) {
      console.error("Failed to fetch case:", error);
      res.status(500).json({ message: "Failed to fetch case" });
    }
  });

  app.post("/api/cases", authenticateToken, async (req: any, res) => {
    try {
      // Get default brand or use brand from request
      const brands = await storage.getAllBrands();
      const defaultBrand = brands.find(b => b.domain.includes('atomai')) || brands[0];
      
      const caseData = insertCaseSchema.parse({
        ...req.body,
        userId: req.user.userId,
        brandId: req.body.brandId || defaultBrand?.id,
      });

      const newCase = await storage.createCase(caseData);
      
      // Create a notification for the new case
      await storage.createNotification({
        userId: req.user.userId,
        title: "Nowa sprawa utworzona",
        message: `Sprawa "${newCase.title}" została utworzona i oczekuje na analizę.`,
        type: "info",
      });

      res.status(201).json(newCase);
    } catch (error) {
      console.error("Case creation error:", error);
      res.status(400).json({ message: "Failed to create case", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.patch("/api/cases/:id", authenticateToken, async (req: any, res) => {
    try {
      const caseRecord = await storage.getCase(req.params.id);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }

      // Check permissions
      if (caseRecord.userId !== req.user.userId && req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const updatedCase = await storage.updateCase(req.params.id, req.body);
      
      // Send notification if case status changed
      if (req.body.status && req.body.status !== caseRecord.status) {
        let notificationTitle = "Status sprawy zmieniony";
        let notificationMessage = `Status sprawy "${caseRecord.title}" został zmieniony na ${req.body.status}.`;
        
        if (req.body.status === 'completed') {
          notificationTitle = "Analiza zakończona";
          notificationMessage = `Analiza sprawy "${caseRecord.title}" została zakończona. Sprawdź wyniki w swoim panelu.`;
        }
        
        await storage.createNotification({
          userId: caseRecord.userId,
          title: notificationTitle,
          message: notificationMessage,
          type: req.body.status === 'completed' ? 'success' : 'info',
        });
      }

      res.json(updatedCase);
    } catch (error) {
      console.error("Failed to update case:", error);
      res.status(500).json({ message: "Failed to update case" });
    }
  });

  // Document upload routes (protected)
  app.post("/api/documents", authenticateToken, upload.single('document'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { caseId } = req.body;
      if (!caseId) {
        return res.status(400).json({ message: "Case ID is required" });
      }

      // Verify case ownership
      const caseRecord = await storage.getCase(caseId);
      if (!caseRecord || (caseRecord.userId !== req.user.userId && req.user.role !== 'operator')) {
        return res.status(403).json({ message: "Access denied" });
      }

      const documentData = {
        caseId,
        fileName: req.file.originalname,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
        filePath: req.file.path,
      };

      const document = await storage.createDocument(documentData);
      
      // Update case status to analyzing if it was pending
      if (caseRecord.status === 'pending') {
        await storage.updateCase(caseId, { status: 'analyzing' });
      }

      res.status(201).json(document);
    } catch (error) {
      console.error("Document upload error:", error);
      res.status(500).json({ message: "Failed to upload document" });
    }
  });

  app.get("/api/cases/:caseId/documents", authenticateToken, async (req: any, res) => {
    try {
      const caseRecord = await storage.getCase(req.params.caseId);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }

      if (caseRecord.userId !== req.user.userId && req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const documents = await storage.getDocumentsByCase(req.params.caseId);
      res.json(documents);
    } catch (error) {
      console.error("Failed to fetch documents:", error);
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });

  // Analysis routes (protected)
  app.get("/api/cases/:caseId/analysis", authenticateToken, async (req: any, res) => {
    try {
      const caseRecord = await storage.getCase(req.params.caseId);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }

      if (caseRecord.userId !== req.user.userId && req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const analysis = await storage.getAnalysisByCase(req.params.caseId);
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }

      res.json(analysis);
    } catch (error) {
      console.error("Failed to fetch analysis:", error);
      res.status(500).json({ message: "Failed to fetch analysis" });
    }
  });

  app.post("/api/cases/:caseId/analysis", authenticateToken, async (req: any, res) => {
    try {
      // Only operators and admins can create analyses
      if (req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Only operators can create analyses" });
      }

      const analysisData = insertAnalysisSchema.parse({
        ...req.body,
        caseId: req.params.caseId,
        operatorId: req.user.userId
      });

      const analysis = await storage.createAnalysis(analysisData);
      
      // Update case status
      const updatedCase = await storage.updateCase(req.params.caseId, {
        status: 'completed',
        analysisCompleted: true
      });

      // Send notification to case owner
      if (updatedCase) {
        await storage.createNotification({
          userId: updatedCase.userId,
          title: "Analiza gotowa",
          message: `Analiza sprawy "${updatedCase.title}" została ukończona i jest dostępna do pobrania.`,
          type: "success",
        });
      }

      res.status(201).json(analysis);
    } catch (error) {
      console.error("Analysis creation error:", error);
      res.status(500).json({ message: "Failed to create analysis" });
    }
  });

  // Legal documents routes (protected)
  app.get("/api/cases/:caseId/legal-documents", authenticateToken, async (req: any, res) => {
    try {
      const caseRecord = await storage.getCase(req.params.caseId);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }

      if (caseRecord.userId !== req.user.userId && req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const documents = await storage.getLegalDocumentsByCase(req.params.caseId);
      res.json(documents);
    } catch (error) {
      console.error("Failed to fetch legal documents:", error);
      res.status(500).json({ message: "Failed to fetch legal documents" });
    }
  });

  app.post("/api/cases/:caseId/legal-documents", authenticateToken, async (req: any, res) => {
    try {
      // Only operators and admins can create legal documents
      if (req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Only operators can create legal documents" });
      }

      const documentData = insertLegalDocumentSchema.parse({
        ...req.body,
        caseId: req.params.caseId
      });

      const document = await storage.createLegalDocument(documentData);
      
      // Send notification to case owner
      const caseRecord = await storage.getCase(req.params.caseId);
      if (caseRecord) {
        await storage.createNotification({
          userId: caseRecord.userId,
          title: "Nowe pismo dostępne",
          message: `Nowe pismo "${document.title}" jest dostępne w Twojej sprawie.`,
          type: "info",
        });
      }

      res.status(201).json(document);
    } catch (error) {
      console.error("Legal document creation error:", error);
      res.status(500).json({ message: "Failed to create legal document" });
    }
  });

  app.patch("/api/legal-documents/:id/purchase", authenticateToken, async (req: any, res) => {
    try {
      const document = await storage.getLegalDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }

      // Verify ownership through case
      const caseRecord = await storage.getCase(document.caseId);
      if (!caseRecord || caseRecord.userId !== req.user.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      const updatedDocument = await storage.updateLegalDocument(req.params.id, {
        isPurchased: true,
        purchasedAt: new Date(),
      });

      // Create payment record
      await storage.createPayment({
        userId: req.user.userId,
        caseId: document.caseId,
        amount: document.price,
        currency: "PLN",
        status: "completed",
        paymentMethod: "card", // This would come from actual payment gateway
      });

      res.json(updatedDocument);
    } catch (error) {
      console.error("Document purchase error:", error);
      res.status(500).json({ message: "Failed to purchase document" });
    }
  });

  // Operator routes (protected)
  app.get("/api/operator/cases/pending", authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const pendingCases = await storage.getPendingCases();
      res.json(pendingCases);
    } catch (error) {
      console.error("Failed to fetch pending cases:", error);
      res.status(500).json({ message: "Failed to fetch pending cases" });
    }
  });

  app.get("/api/operator/cases/assigned", authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const assignedCases = await storage.getCasesByOperator(req.user.userId);
      res.json(assignedCases);
    } catch (error) {
      console.error("Failed to fetch assigned cases:", error);
      res.status(500).json({ message: "Failed to fetch assigned cases" });
    }
  });

  app.post("/api/operator/cases/:id/assign", authenticateToken, async (req: any, res) => {
    try {
      if (req.user.role !== 'operator' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied" });
      }

      const caseRecord = await storage.getCase(req.params.id);
      if (!caseRecord) {
        return res.status(404).json({ message: "Case not found" });
      }

      const updatedCase = await storage.updateCase(req.params.id, {
        operatorId: req.user.userId,
        status: 'analyzing',
      });

      res.json(updatedCase);
    } catch (error) {
      console.error("Failed to assign case:", error);
      res.status(500).json({ message: "Failed to assign case" });
    }
  });

  // Payment routes (protected)
  app.post("/api/payments", authenticateToken, async (req: any, res) => {
    try {
      const paymentData = insertPaymentSchema.parse({
        ...req.body,
        userId: req.user.userId
      });

      const payment = await storage.createPayment(paymentData);
      res.status(201).json(payment);
    } catch (error) {
      console.error("Payment creation error:", error);
      res.status(500).json({ message: "Failed to create payment" });
    }
  });

  app.get("/api/payments", authenticateToken, async (req: any, res) => {
    try {
      const payments = await storage.getPaymentsByUser(req.user.userId);
      res.json(payments);
    } catch (error) {
      console.error("Failed to fetch payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  // Notification routes (protected)
  app.get("/api/notifications", authenticateToken, async (req: any, res) => {
    try {
      const notifications = await storage.getNotificationsByUser(req.user.userId);
      res.json(notifications);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.patch("/api/notifications/:id/read", authenticateToken, async (req: any, res) => {
    try {
      await storage.markNotificationRead(req.params.id);
      res.json({ message: "Notification marked as read" });
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
