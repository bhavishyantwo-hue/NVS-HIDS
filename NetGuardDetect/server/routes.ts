import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for cybersecurity application
  
  // Get scan results
  app.get("/api/scans", async (_req, res) => {
    try {
      // In a real implementation, this would fetch from storage
      const scans = await storage.getAllScans();
      res.json(scans);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scans" });
    }
  });

  // Create new scan
  app.post("/api/scans", async (req, res) => {
    try {
      const { targetIp, scanType } = req.body;
      
      if (!targetIp || !scanType) {
        return res.status(400).json({ error: "Target IP and scan type are required" });
      }

      // In a real implementation, this would trigger actual scanning
      const scanResult = await storage.createScan({
        targetIp,
        scanType,
        status: "completed",
        vulnerabilities: [],
        openPorts: [],
        scanDuration: Math.floor(Math.random() * 120) + 30
      });

      res.json(scanResult);
    } catch (error) {
      res.status(500).json({ error: "Failed to create scan" });
    }
  });

  // Get system events for H-IDS
  app.get("/api/events", async (_req, res) => {
    try {
      const events = await storage.getAllEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  // Create system event
  app.post("/api/events", async (req, res) => {
    try {
      const { eventType, severity, description, details } = req.body;
      
      if (!eventType || !severity || !description) {
        return res.status(400).json({ error: "Event type, severity, and description are required" });
      }

      const event = await storage.createEvent({
        eventType,
        severity,
        description,
        details: details || {}
      });

      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to create event" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
