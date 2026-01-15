import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { skinProfileSchema, insertWaitlistSchema, waitlistSignups } from "@shared/schema";
import { z } from "zod";
import { db } from "./db";
import { eq } from "drizzle-orm";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/ingredients", async (req, res) => {
    try {
      const { query } = req.query;
      let ingredients;
      if (query && typeof query === "string") {
        ingredients = await storage.searchIngredients(query);
      } else {
        ingredients = await storage.getIngredients();
      }
      res.json(ingredients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ingredients" });
    }
  });

  app.get("/api/ingredients/:id", async (req, res) => {
    try {
      const ingredient = await storage.getIngredientById(req.params.id);
      if (!ingredient) {
        return res.status(404).json({ error: "Ingredient not found" });
      }
      res.json(ingredient);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ingredient" });
    }
  });

  app.post("/api/skin-profile", async (req, res) => {
    try {
      const validatedData = skinProfileSchema.parse(req.body);
      const profile = await storage.createSkinProfile({
        ...validatedData,
        skinType: validatedData.skinType,
        concerns: validatedData.concerns,
        climate: validatedData.climate,
        skinState: validatedData.skinState,
        barrierHealth: validatedData.barrierHealth,
        oiliness: validatedData.oiliness,
        sensitivity: validatedData.sensitivity,
        lifestyle: validatedData.lifestyle,
      });
      res.status(201).json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid skin profile data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create skin profile" });
    }
  });

  app.get("/api/skin-profile/:id", async (req, res) => {
    try {
      const profile = await storage.getSkinProfile(req.params.id);
      if (!profile) {
        return res.status(404).json({ error: "Skin profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch skin profile" });
    }
  });

  app.patch("/api/skin-profile/:id", async (req, res) => {
    try {
      const profile = await storage.updateSkinProfile(req.params.id, req.body);
      if (!profile) {
        return res.status(404).json({ error: "Skin profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to update skin profile" });
    }
  });

  app.post("/api/analyze-ingredients", async (req, res) => {
    try {
      const { ingredientList } = req.body;
      if (!ingredientList || typeof ingredientList !== "string") {
        return res.status(400).json({ error: "ingredientList is required" });
      }

      const inputIngredients = ingredientList
        .toLowerCase()
        .split(/[,\n]/)
        .map((i: string) => i.trim())
        .filter(Boolean);

      const allIngredients = await storage.getIngredients();
      const found: typeof allIngredients = [];
      const notFound: string[] = [];

      inputIngredients.forEach((input: string) => {
        const match = allIngredients.find(
          (ing) =>
            ing.name.toLowerCase().includes(input) ||
            input.includes(ing.name.toLowerCase().split(" ")[0])
        );
        if (match && !found.some(f => f.id === match.id)) {
          found.push(match);
        } else if (!match) {
          notFound.push(input);
        }
      });

      const barrierFriendlyCount = found.filter((i) => i.barrierFriendly).length;
      const barrierScore = found.length > 0 ? Math.round((barrierFriendlyCount / found.length) * 100) : 0;

      const concerns: string[] = [];
      const highIrritation = found.filter((i) => i.irritationPotential === "high");
      if (highIrritation.length > 1) {
        concerns.push("Multiple high-irritation ingredients may overwhelm sensitive skin");
      }
      const exfoliants = found.filter((i) => i.category === "Exfoliant");
      if (exfoliants.length > 1) {
        concerns.push("Multiple exfoliants can lead to over-exfoliation");
      }
      if (found.length > 0 && !found.some((i) => i.barrierFriendly)) {
        concerns.push("Consider adding barrier-supporting ingredients");
      }

      res.json({
        found,
        notFound,
        barrierScore,
        concerns,
        totalAnalyzed: inputIngredients.length,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to analyze ingredients" });
    }
  });

  app.post("/api/waitlist", async (req, res) => {
    try {
      const validatedData = insertWaitlistSchema.parse(req.body);
      
      const [existing] = await db
        .select()
        .from(waitlistSignups)
        .where(eq(waitlistSignups.email, validatedData.email))
        .limit(1);
      
      if (existing) {
        return res.status(200).json({ message: "Already signed up", signup: existing });
      }
      
      const [signup] = await db
        .insert(waitlistSignups)
        .values({
          firstName: validatedData.firstName,
          email: validatedData.email,
          language: validatedData.language || "en",
        })
        .returning();
      
      res.status(201).json({ message: "Successfully signed up", signup });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid signup data", details: error.errors });
      }
      console.error("Waitlist signup error:", error);
      res.status(500).json({ error: "Failed to sign up" });
    }
  });

  app.get("/api/waitlist/check", async (req, res) => {
    try {
      const { email } = req.query;
      if (!email || typeof email !== "string") {
        return res.status(400).json({ error: "Email is required" });
      }
      
      const [signup] = await db
        .select()
        .from(waitlistSignups)
        .where(eq(waitlistSignups.email, email))
        .limit(1);
      
      res.json({ exists: !!signup, signup: signup || null });
    } catch (error) {
      res.status(500).json({ error: "Failed to check signup" });
    }
  });

  return httpServer;
}
