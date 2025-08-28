import {
  users, brands, cases, documents, analyses, legalDocuments, payments, notifications,
  type User, type InsertUser, type Brand, type InsertBrand, type Case, type InsertCase,
  type Document, type InsertDocument, type Analysis, type InsertAnalysis,
  type LegalDocument, type InsertLegalDocument, type Payment, type InsertPayment,
  type Notification, type InsertNotification
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, like } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Brand operations
  getBrand(id: string): Promise<Brand | undefined>;
  getBrandByDomain(domain: string): Promise<Brand | undefined>;
  getAllBrands(): Promise<Brand[]>;
  createBrand(brand: InsertBrand): Promise<Brand>;

  // Case operations
  getCase(id: string): Promise<Case | undefined>;
  getCasesByUser(userId: string): Promise<Case[]>;
  getCasesByOperator(operatorId: string): Promise<Case[]>;
  getPendingCases(): Promise<Case[]>;
  createCase(caseData: InsertCase): Promise<Case>;
  updateCase(id: string, caseData: Partial<InsertCase>): Promise<Case | undefined>;

  // Document operations
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByCase(caseId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: string, document: Partial<InsertDocument>): Promise<Document | undefined>;

  // Analysis operations
  getAnalysis(id: string): Promise<Analysis | undefined>;
  getAnalysisByCase(caseId: string): Promise<Analysis | undefined>;
  createAnalysis(analysis: InsertAnalysis): Promise<Analysis>;
  updateAnalysis(id: string, analysis: Partial<InsertAnalysis>): Promise<Analysis | undefined>;

  // Legal Document operations
  getLegalDocument(id: string): Promise<LegalDocument | undefined>;
  getLegalDocumentsByCase(caseId: string): Promise<LegalDocument[]>;
  createLegalDocument(document: InsertLegalDocument): Promise<LegalDocument>;
  updateLegalDocument(id: string, document: Partial<InsertLegalDocument>): Promise<LegalDocument | undefined>;

  // Payment operations
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentsByUser(userId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment | undefined>;

  // Notification operations
  getNotification(id: string): Promise<Notification | undefined>;
  getNotificationsByUser(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationRead(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...userData, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Brand operations
  async getBrand(id: string): Promise<Brand | undefined> {
    const [brand] = await db.select().from(brands).where(eq(brands.id, id));
    return brand || undefined;
  }

  async getBrandByDomain(domain: string): Promise<Brand | undefined> {
    const [brand] = await db.select().from(brands).where(eq(brands.domain, domain));
    return brand || undefined;
  }

  async getAllBrands(): Promise<Brand[]> {
    return await db.select().from(brands).where(eq(brands.isActive, true));
  }

  async createBrand(brandData: InsertBrand): Promise<Brand> {
    const [brand] = await db.insert(brands).values(brandData).returning();
    return brand;
  }

  // Case operations
  async getCase(id: string): Promise<Case | undefined> {
    const [caseRecord] = await db.select().from(cases).where(eq(cases.id, id));
    return caseRecord || undefined;
  }

  async getCasesByUser(userId: string): Promise<Case[]> {
    return await db.select().from(cases)
      .where(eq(cases.userId, userId))
      .orderBy(desc(cases.createdAt));
  }

  async getCasesByOperator(operatorId: string): Promise<Case[]> {
    return await db.select().from(cases)
      .where(eq(cases.operatorId, operatorId))
      .orderBy(desc(cases.createdAt));
  }

  async getPendingCases(): Promise<Case[]> {
    return await db.select().from(cases)
      .where(or(eq(cases.status, "pending"), eq(cases.status, "analyzing")))
      .orderBy(desc(cases.createdAt));
  }

  async createCase(caseData: InsertCase): Promise<Case> {
    const [caseRecord] = await db.insert(cases).values(caseData).returning();
    return caseRecord;
  }

  async updateCase(id: string, caseData: Partial<InsertCase>): Promise<Case | undefined> {
    const [caseRecord] = await db
      .update(cases)
      .set({ ...caseData, updatedAt: new Date() })
      .where(eq(cases.id, id))
      .returning();
    return caseRecord || undefined;
  }

  // Document operations
  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || undefined;
  }

  async getDocumentsByCase(caseId: string): Promise<Document[]> {
    return await db.select().from(documents)
      .where(eq(documents.caseId, caseId))
      .orderBy(desc(documents.uploadedAt));
  }

  async createDocument(documentData: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents).values(documentData).returning();
    return document;
  }

  async updateDocument(id: string, documentData: Partial<InsertDocument>): Promise<Document | undefined> {
    const [document] = await db
      .update(documents)
      .set(documentData)
      .where(eq(documents.id, id))
      .returning();
    return document || undefined;
  }

  // Analysis operations
  async getAnalysis(id: string): Promise<Analysis | undefined> {
    const [analysis] = await db.select().from(analyses).where(eq(analyses.id, id));
    return analysis || undefined;
  }

  async getAnalysisByCase(caseId: string): Promise<Analysis | undefined> {
    const [analysis] = await db.select().from(analyses).where(eq(analyses.caseId, caseId));
    return analysis || undefined;
  }

  async createAnalysis(analysisData: InsertAnalysis): Promise<Analysis> {
    const [analysis] = await db.insert(analyses).values(analysisData).returning();
    return analysis;
  }

  async updateAnalysis(id: string, analysisData: Partial<InsertAnalysis>): Promise<Analysis | undefined> {
    const [analysis] = await db
      .update(analyses)
      .set(analysisData)
      .where(eq(analyses.id, id))
      .returning();
    return analysis || undefined;
  }

  // Legal Document operations
  async getLegalDocument(id: string): Promise<LegalDocument | undefined> {
    const [document] = await db.select().from(legalDocuments).where(eq(legalDocuments.id, id));
    return document || undefined;
  }

  async getLegalDocumentsByCase(caseId: string): Promise<LegalDocument[]> {
    return await db.select().from(legalDocuments)
      .where(eq(legalDocuments.caseId, caseId))
      .orderBy(desc(legalDocuments.createdAt));
  }

  async createLegalDocument(documentData: InsertLegalDocument): Promise<LegalDocument> {
    const [document] = await db.insert(legalDocuments).values(documentData).returning();
    return document;
  }

  async updateLegalDocument(id: string, documentData: Partial<InsertLegalDocument>): Promise<LegalDocument | undefined> {
    const [document] = await db
      .update(legalDocuments)
      .set(documentData)
      .where(eq(legalDocuments.id, id))
      .returning();
    return document || undefined;
  }

  // Payment operations
  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment || undefined;
  }

  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return await db.select().from(payments)
      .where(eq(payments.userId, userId))
      .orderBy(desc(payments.createdAt));
  }

  async createPayment(paymentData: InsertPayment): Promise<Payment> {
    const [payment] = await db.insert(payments).values(paymentData).returning();
    return payment;
  }

  async updatePayment(id: string, paymentData: Partial<InsertPayment>): Promise<Payment | undefined> {
    const [payment] = await db
      .update(payments)
      .set(paymentData)
      .where(eq(payments.id, id))
      .returning();
    return payment || undefined;
  }

  // Notification operations
  async getNotification(id: string): Promise<Notification | undefined> {
    const [notification] = await db.select().from(notifications).where(eq(notifications.id, id));
    return notification || undefined;
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    return await db.select().from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async createNotification(notificationData: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(notificationData).returning();
    return notification;
  }

  async markNotificationRead(id: string): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id));
  }
}

export const storage = new DatabaseStorage();
