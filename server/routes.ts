import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAIRecommendations } from "./ai";
import {
  searchFiltersSchema,
  aiRecommendationRequestSchema,
  CategoryType,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all locations with optional filtering
  app.get("/api/locations", async (req, res) => {
    try {
      const { category, minRating, maxDistance, priceRange, openNow, search } = req.query;

      let locations = await storage.getAllLocations();

      // Apply filters
      if (search && typeof search === "string") {
        locations = await storage.searchLocations(search);
      } else if (category && typeof category === "string") {
        locations = await storage.getLocationsByCategory(category);
      }

      // Filter by rating
      if (minRating) {
        const rating = parseFloat(minRating as string);
        locations = locations.filter((loc) => loc.rating >= rating);
      }

      // Filter by distance
      if (maxDistance) {
        const distance = parseFloat(maxDistance as string);
        locations = locations.filter((loc) => loc.distance <= distance);
      }

      // Filter by price range
      if (priceRange && typeof priceRange === "string") {
        const prices = priceRange.split(",").map((p) => parseInt(p));
        locations = locations.filter((loc) => prices.includes(loc.priceLevel));
      }

      // Filter by open now
      if (openNow === "true") {
        locations = locations.filter((loc) => loc.isOpen === true);
      }

      res.json(locations);
    } catch (error: any) {
      console.error("Error fetching locations:", error);
      res.status(500).json({ error: "Failed to fetch locations" });
    }
  });

  // Get a single location by ID
  app.get("/api/locations/:id", async (req, res) => {
    try {
      const location = await storage.getLocationById(req.params.id);
      if (!location) {
        return res.status(404).json({ error: "Location not found" });
      }
      res.json(location);
    } catch (error: any) {
      console.error("Error fetching location:", error);
      res.status(500).json({ error: "Failed to fetch location" });
    }
  });

  // Get AI recommendations
  app.post("/api/recommendations", async (req, res) => {
    try {
      const validatedRequest = aiRecommendationRequestSchema.parse(req.body);
      
      // Get user preferences if available
      const userPreferences = await storage.getUserPreferences();
      
      const recommendations = await getAIRecommendations({
        ...validatedRequest,
        userPreferences: userPreferences || validatedRequest.userPreferences,
      });

      res.json(recommendations);
    } catch (error: any) {
      console.error("Error getting AI recommendations:", error.message);
      
      // Return fallback recommendations instead of error
      // This ensures the app still works even if AI is unavailable
      res.json({
        recommendations: [],
        personalizedMessage: "AI recommendations are temporarily unavailable. Browse our curated locations below.",
      });
    }
  });

  // Update user preferences
  app.post("/api/preferences", async (req, res) => {
    try {
      const userId = req.body.userId || "default";
      await storage.updateUserPreferences(userId, req.body.preferences);
      res.json({ success: true });
    } catch (error: any) {
      console.error("Error updating preferences:", error);
      res.status(500).json({ error: "Failed to update preferences" });
    }
  });

  // Search locations
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: "Search query is required" });
      }

      const locations = await storage.searchLocations(query);
      res.json(locations);
    } catch (error: any) {
      console.error("Error searching locations:", error);
      res.status(500).json({ error: "Failed to search locations" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
