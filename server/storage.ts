import { 
  type User, 
  type InsertUser, 
  type AnalysisSession, 
  type InsertAnalysisSession,
  type UpdateAnalysisResult 
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Analysis session methods
  createAnalysisSession(session: InsertAnalysisSession): Promise<AnalysisSession>;
  getAnalysisSession(id: string): Promise<AnalysisSession | undefined>;
  updateAnalysisResult(id: string, result: UpdateAnalysisResult): Promise<AnalysisSession | undefined>;
  getAnalysisSessions(limit?: number): Promise<AnalysisSession[]>;
  updateAnalysisStatus(id: string, status: "pending" | "processing" | "completed" | "error"): Promise<AnalysisSession | undefined>;
  updateAnalysisError(id: string, errorMessage: string): Promise<AnalysisSession | undefined>;
  markAnalysisComplete(id: string): Promise<AnalysisSession | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private analysisSessions: Map<string, AnalysisSession>;

  constructor() {
    this.users = new Map();
    this.analysisSessions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createAnalysisSession(insertSession: InsertAnalysisSession): Promise<AnalysisSession> {
    const id = randomUUID();
    const session: AnalysisSession = {
      id,
      ...insertSession,
      duration: insertSession.duration ?? null,
      uploadedAt: new Date(),
      analysisStatus: "pending",
      fraudProbability: null,
      confidence: null,
      riskLevel: null,
      analysisDetails: null,
      errorMessage: null,
      completedAt: null,
    };
    this.analysisSessions.set(id, session);
    return session;
  }

  async getAnalysisSession(id: string): Promise<AnalysisSession | undefined> {
    return this.analysisSessions.get(id);
  }

  async updateAnalysisResult(id: string, result: UpdateAnalysisResult): Promise<AnalysisSession | undefined> {
    const session = this.analysisSessions.get(id);
    if (!session) return undefined;

    const updatedSession: AnalysisSession = {
      ...session,
      ...result,
    };
    
    this.analysisSessions.set(id, updatedSession);
    return updatedSession;
  }

  async getAnalysisSessions(limit = 50): Promise<AnalysisSession[]> {
    const sessions = Array.from(this.analysisSessions.values())
      .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
      .slice(0, limit);
    return sessions;
  }

  async updateAnalysisStatus(id: string, status: "pending" | "processing" | "completed" | "error"): Promise<AnalysisSession | undefined> {
    const session = this.analysisSessions.get(id);
    if (!session) return undefined;

    const updatedSession: AnalysisSession = {
      ...session,
      analysisStatus: status,
    };
    
    this.analysisSessions.set(id, updatedSession);
    return updatedSession;
  }

  async updateAnalysisError(id: string, errorMessage: string): Promise<AnalysisSession | undefined> {
    const session = this.analysisSessions.get(id);
    if (!session) return undefined;

    const updatedSession: AnalysisSession = {
      ...session,
      analysisStatus: "error",
      errorMessage,
      completedAt: new Date(),
    };
    
    this.analysisSessions.set(id, updatedSession);
    return updatedSession;
  }

  async markAnalysisComplete(id: string): Promise<AnalysisSession | undefined> {
    const session = this.analysisSessions.get(id);
    if (!session) return undefined;

    const updatedSession: AnalysisSession = {
      ...session,
      analysisStatus: "completed",
      completedAt: new Date(),
    };
    
    this.analysisSessions.set(id, updatedSession);
    return updatedSession;
  }
}

export const storage = new MemStorage();
