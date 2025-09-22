import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users/Agents table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Agent profiles table
export const agentProfiles = pgTable("agent_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  description: text("description"),
  specialties: text("specialties").array(),
  profileUrl: text("profile_url").unique(),
  qrCodeUrl: text("qr_code_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Leads table
export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => agentProfiles.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  source: text("source").notNull(), // 'qr_code', 'nfc', 'direct_link', 'pixel_tracking'
  status: text("status").default("new"), // 'new', 'contacted', 'qualified', 'converted', 'lost'
  metadata: json("metadata"), // Additional tracking data
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Pixel tracking configurations
export const pixelConfigs = pgTable("pixel_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => agentProfiles.id, { onDelete: "cascade" }),
  platform: text("platform").notNull(), // 'meta', 'google_analytics', 'google_ads'
  pixelId: text("pixel_id").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Analytics events table
export const analyticsEvents = pgTable("analytics_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => agentProfiles.id, { onDelete: "cascade" }),
  eventType: text("event_type").notNull(), // 'profile_view', 'contact_form_submit', 'qr_scan', 'nfc_tap'
  source: text("source").notNull(),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema exports for forms and API
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAgentProfileSchema = createInsertSchema(agentProfiles).omit({
  id: true,
  userId: true,
  profileUrl: true,
  qrCodeUrl: true,
  createdAt: true,
  updatedAt: true,
});

export const updateAgentProfileSchema = createInsertSchema(agentProfiles).omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
}).partial();

// Allow updating QR code and profile URL
export const updateAgentProfileMetaSchema = updateAgentProfileSchema.extend({
  qrCodeUrl: z.string().optional(),
  profileUrl: z.string().optional()
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  agentId: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPixelConfigSchema = createInsertSchema(pixelConfigs).omit({
  id: true,
  agentId: true,
  createdAt: true,
});

export const insertAnalyticsEventSchema = createInsertSchema(analyticsEvents).omit({
  id: true,
  agentId: true,
  createdAt: true,
});

// Type exports
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAgentProfile = z.infer<typeof insertAgentProfileSchema>;
export type AgentProfile = typeof agentProfiles.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertPixelConfig = z.infer<typeof insertPixelConfigSchema>;
export type PixelConfig = typeof pixelConfigs.$inferSelect;
export type InsertAnalyticsEvent = z.infer<typeof insertAnalyticsEventSchema>;
export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;
