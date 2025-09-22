import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAgentProfileSchema, updateAgentProfileSchema, insertLeadSchema, insertPixelConfigSchema, insertAnalyticsEventSchema } from "@shared/schema";
import { z } from "zod";
import QRCode from "qrcode";

export async function registerRoutes(app: Express): Promise<Server> {
  // Agent Profile Routes
  
  // Get agent profile by user ID
  app.get("/api/agent-profile", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      
      res.json(profile);
    } catch (error) {
      console.error("Error fetching agent profile:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Create or update agent profile
  app.post("/api/agent-profile", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const validatedData = insertAgentProfileSchema.parse(req.body);
      
      // Check if profile already exists
      const existingProfile = await storage.getAgentProfileByUserId(userId);
      
      let profile;
      if (existingProfile) {
        profile = await storage.updateAgentProfile(existingProfile.id, validatedData);
      } else {
        profile = await storage.createAgentProfile(userId, validatedData);
      }
      
      // Generate QR code if profile was created/updated successfully
      if (profile && profile.profileUrl) {
        try {
          const qrCodeUrl = await QRCode.toDataURL(profile.profileUrl, {
            errorCorrectionLevel: 'M',
            margin: 1,
            color: {
              dark: '#000000',
              light: '#FFFFFF'
            },
            width: 512
          });
          
          profile = await storage.updateAgentProfileMeta(profile.id, { qrCodeUrl });
        } catch (qrError) {
          console.error("Error generating QR code:", qrError);
          // Continue without QR code if generation fails
        }
      }
      
      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation error", details: error.errors });
      }
      console.error("Error creating/updating agent profile:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get public agent profile by URL
  app.get("/api/public/profile/:profileUrl", async (req, res) => {
    try {
      const { profileUrl } = req.params;
      const fullUrl = `https://agentlink.pl/p/${profileUrl}`;
      
      const profile = await storage.getAgentProfileByUrl(fullUrl);
      if (!profile || !profile.isActive) {
        return res.status(404).json({ error: "Profile not found" });
      }
      
      // Track profile view
      await storage.createAnalyticsEvent(profile.id, {
        eventType: 'profile_view',
        source: 'direct_link',
        metadata: {
          userAgent: req.headers['user-agent'],
          ip: req.ip,
          timestamp: new Date().toISOString()
        }
      });
      
      res.json(profile);
    } catch (error) {
      console.error("Error fetching public profile:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Lead Routes
  
  // Get leads for current agent
  app.get("/api/leads", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Agent profile not found" });
      }
      
      const leads = await storage.getLeadsByAgentId(profile.id);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Create new lead (public endpoint for contact forms)
  app.post("/api/public/leads/:profileId", async (req, res) => {
    try {
      const { profileId } = req.params;
      
      // Verify profile exists and is active
      const profile = await storage.getAgentProfile(profileId);
      if (!profile || !profile.isActive) {
        return res.status(404).json({ error: "Profile not found" });
      }
      
      const validatedData = insertLeadSchema.parse(req.body);
      
      const lead = await storage.createLead(profileId, {
        ...validatedData,
        metadata: {
          userAgent: req.headers['user-agent'],
          ip: req.ip,
          timestamp: new Date().toISOString()
        }
      });
      
      // Track lead creation event
      await storage.createAnalyticsEvent(profileId, {
        eventType: 'contact_form_submit',
        source: validatedData.source || 'direct_link',
        metadata: {
          leadId: lead.id,
          userAgent: req.headers['user-agent'],
          ip: req.ip
        }
      });
      
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation error", details: error.errors });
      }
      console.error("Error creating lead:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Update lead status
  app.patch("/api/leads/:id", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const { id } = req.params;
      const { status, message } = req.body;
      
      // Verify lead belongs to current user
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Agent profile not found" });
      }
      
      const lead = await storage.getLead(id);
      if (!lead || lead.agentId !== profile.id) {
        return res.status(404).json({ error: "Lead not found" });
      }
      
      const updatedLead = await storage.updateLead(id, { status, message });
      res.json(updatedLead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Pixel Configuration Routes
  
  // Get pixel configurations
  app.get("/api/pixel-configs", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Agent profile not found" });
      }
      
      const configs = await storage.getPixelConfigsByAgentId(profile.id);
      res.json(configs);
    } catch (error) {
      console.error("Error fetching pixel configs:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Create pixel configuration
  app.post("/api/pixel-configs", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Agent profile not found" });
      }
      
      const validatedData = insertPixelConfigSchema.parse(req.body);
      const config = await storage.createPixelConfig(profile.id, validatedData);
      
      res.status(201).json(config);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation error", details: error.errors });
      }
      console.error("Error creating pixel config:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Analytics Routes
  
  // Get analytics events
  app.get("/api/analytics", async (req, res) => {
    try {
      const userId = (req as any).session?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const profile = await storage.getAgentProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Agent profile not found" });
      }
      
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const events = await storage.getAnalyticsEventsByAgentId(profile.id, limit);
      
      res.json(events);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Track analytics event (public endpoint)
  app.post("/api/public/analytics/:profileId", async (req, res) => {
    try {
      const { profileId } = req.params;
      
      // Verify profile exists
      const profile = await storage.getAgentProfile(profileId);
      if (!profile || !profile.isActive) {
        return res.status(404).json({ error: "Profile not found" });
      }
      
      const validatedData = insertAnalyticsEventSchema.parse(req.body);
      
      const metadata = validatedData.metadata && typeof validatedData.metadata === 'object' ? validatedData.metadata : {};
      const event = await storage.createAnalyticsEvent(profileId, {
        ...validatedData,
        metadata: {
          ...(metadata as any),
          userAgent: req.headers['user-agent'],
          ip: req.ip,
          timestamp: new Date().toISOString()
        }
      });
      
      res.status(201).json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation error", details: error.errors });
      }
      console.error("Error creating analytics event:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
