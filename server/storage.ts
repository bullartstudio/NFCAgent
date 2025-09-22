import { eq, desc } from "drizzle-orm";
import { db } from "./db";
import { 
  type User, 
  type InsertUser, 
  type AgentProfile, 
  type InsertAgentProfile,
  type Lead,
  type InsertLead,
  type PixelConfig,
  type InsertPixelConfig,
  type AnalyticsEvent,
  type InsertAnalyticsEvent,
  users,
  agentProfiles,
  leads,
  pixelConfigs,
  analyticsEvents
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Agent Profile operations
  getAgentProfile(id: string): Promise<AgentProfile | undefined>;
  getAgentProfileByUserId(userId: string): Promise<AgentProfile | undefined>;
  getAgentProfileByUrl(profileUrl: string): Promise<AgentProfile | undefined>;
  createAgentProfile(userId: string, profile: InsertAgentProfile): Promise<AgentProfile>;
  updateAgentProfile(id: string, profile: Partial<InsertAgentProfile>): Promise<AgentProfile | undefined>;
  updateAgentProfileMeta(id: string, updates: { qrCodeUrl?: string; profileUrl?: string }): Promise<AgentProfile | undefined>;
  deleteAgentProfile(id: string): Promise<boolean>;
  
  // Lead operations
  getLeadsByAgentId(agentId: string): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(agentId: string, lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined>;
  deleteLead(id: string): Promise<boolean>;
  
  // Pixel Configuration operations
  getPixelConfigsByAgentId(agentId: string): Promise<PixelConfig[]>;
  createPixelConfig(agentId: string, config: InsertPixelConfig): Promise<PixelConfig>;
  updatePixelConfig(id: string, config: Partial<InsertPixelConfig>): Promise<PixelConfig | undefined>;
  deletePixelConfig(id: string): Promise<boolean>;
  
  // Analytics operations
  createAnalyticsEvent(agentId: string, event: InsertAnalyticsEvent): Promise<AnalyticsEvent>;
  getAnalyticsEventsByAgentId(agentId: string, limit?: number): Promise<AnalyticsEvent[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  // Agent Profile operations
  async getAgentProfile(id: string): Promise<AgentProfile | undefined> {
    const result = await db.select().from(agentProfiles).where(eq(agentProfiles.id, id)).limit(1);
    return result[0];
  }

  async getAgentProfileByUserId(userId: string): Promise<AgentProfile | undefined> {
    const result = await db.select().from(agentProfiles).where(eq(agentProfiles.userId, userId)).limit(1);
    return result[0];
  }

  async getAgentProfileByUrl(profileUrl: string): Promise<AgentProfile | undefined> {
    const result = await db.select().from(agentProfiles).where(eq(agentProfiles.profileUrl, profileUrl)).limit(1);
    return result[0];
  }

  async createAgentProfile(userId: string, profile: InsertAgentProfile): Promise<AgentProfile> {
    const profileUrl = `https://agentlink.pl/p/${profile.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    const result = await db.insert(agentProfiles).values({
      ...profile,
      userId,
      profileUrl
    }).returning();
    return result[0];
  }

  async updateAgentProfile(id: string, profile: Partial<InsertAgentProfile>): Promise<AgentProfile | undefined> {
    const result = await db.update(agentProfiles)
      .set({ ...profile, updatedAt: new Date() })
      .where(eq(agentProfiles.id, id))
      .returning();
    return result[0];
  }
  
  async updateAgentProfileMeta(id: string, updates: { qrCodeUrl?: string; profileUrl?: string }): Promise<AgentProfile | undefined> {
    const result = await db.update(agentProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(agentProfiles.id, id))
      .returning();
    return result[0];
  }

  async deleteAgentProfile(id: string): Promise<boolean> {
    const result = await db.delete(agentProfiles).where(eq(agentProfiles.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Lead operations
  async getLeadsByAgentId(agentId: string): Promise<Lead[]> {
    return await db.select().from(leads).where(eq(leads.agentId, agentId)).orderBy(desc(leads.createdAt));
  }

  async getLead(id: string): Promise<Lead | undefined> {
    const result = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    return result[0];
  }

  async createLead(agentId: string, lead: InsertLead): Promise<Lead> {
    const result = await db.insert(leads).values({
      ...lead,
      agentId
    }).returning();
    return result[0];
  }

  async updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined> {
    const result = await db.update(leads)
      .set({ ...lead, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return result[0];
  }

  async deleteLead(id: string): Promise<boolean> {
    const result = await db.delete(leads).where(eq(leads.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Pixel Configuration operations
  async getPixelConfigsByAgentId(agentId: string): Promise<PixelConfig[]> {
    return await db.select().from(pixelConfigs).where(eq(pixelConfigs.agentId, agentId));
  }

  async createPixelConfig(agentId: string, config: InsertPixelConfig): Promise<PixelConfig> {
    const result = await db.insert(pixelConfigs).values({
      ...config,
      agentId
    }).returning();
    return result[0];
  }

  async updatePixelConfig(id: string, config: Partial<InsertPixelConfig>): Promise<PixelConfig | undefined> {
    const result = await db.update(pixelConfigs)
      .set(config)
      .where(eq(pixelConfigs.id, id))
      .returning();
    return result[0];
  }

  async deletePixelConfig(id: string): Promise<boolean> {
    const result = await db.delete(pixelConfigs).where(eq(pixelConfigs.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Analytics operations
  async createAnalyticsEvent(agentId: string, event: InsertAnalyticsEvent): Promise<AnalyticsEvent> {
    const result = await db.insert(analyticsEvents).values({
      ...event,
      agentId
    }).returning();
    return result[0];
  }

  async getAnalyticsEventsByAgentId(agentId: string, limit = 100): Promise<AnalyticsEvent[]> {
    return await db.select().from(analyticsEvents)
      .where(eq(analyticsEvents.agentId, agentId))
      .orderBy(desc(analyticsEvents.createdAt))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
