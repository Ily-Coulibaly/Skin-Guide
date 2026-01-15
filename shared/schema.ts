import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const waitlistSignups = pgTable("waitlist_signups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  email: text("email").notNull().unique(),
  language: text("language").notNull().default("en"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertWaitlistSchema = createInsertSchema(waitlistSignups).omit({
  id: true,
  createdAt: true,
});

export type InsertWaitlist = z.infer<typeof insertWaitlistSchema>;
export type WaitlistSignup = typeof waitlistSignups.$inferSelect;

export type SkinType = "dry" | "oily" | "combination" | "normal" | "sensitive";
export type SkinConcern = "acne" | "aging" | "hyperpigmentation" | "dehydration" | "redness" | "texture" | "dullness";
export type Climate = "humid" | "dry" | "temperate" | "cold" | "tropical";
export type SkinState = "stable" | "sensitized" | "recovering";

export interface SkinProfile {
  id: string;
  skinType: SkinType;
  concerns: SkinConcern[];
  climate: Climate;
  skinState: SkinState;
  barrierHealth: number;
  oiliness: { tZone: number; cheeks: number };
  sensitivity: number;
  lifestyle: {
    stressLevel: number;
    sleepQuality: number;
    waterIntake: number;
  };
}

export interface DiagnosticQuestion {
  id: string;
  category: "observable" | "environmental" | "routine";
  question: string;
  description?: string;
  options: { value: string; label: string; description?: string }[];
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  function: string;
  description: string;
  bestFor: SkinType[];
  concerns: SkinConcern[];
  caution?: string;
  irritationPotential: "low" | "medium" | "high";
  barrierFriendly: boolean;
}

export interface RoutineStep {
  id: string;
  order: number;
  function: "cleanse" | "tone" | "treat" | "hydrate" | "moisturize" | "protect";
  name: string;
  description: string;
  timing: "morning" | "evening" | "both";
  skinTypes: SkinType[];
  optional: boolean;
  tips: string[];
}

export interface IngredientAnalysis {
  ingredient: string;
  function: string;
  irritationRisk: "low" | "medium" | "high";
  barrierFriendly: boolean;
  notes?: string;
}

export interface ProductAnalysis {
  ingredients: IngredientAnalysis[];
  redundancies: string[];
  barrierScore: number;
  overallAssessment: string;
  concerns: string[];
  recommendations: string[];
}

export const skinProfileSchema = z.object({
  skinType: z.enum(["dry", "oily", "combination", "normal", "sensitive"]),
  concerns: z.array(z.enum(["acne", "aging", "hyperpigmentation", "dehydration", "redness", "texture", "dullness"])),
  climate: z.enum(["humid", "dry", "temperate", "cold", "tropical"]),
  skinState: z.enum(["stable", "sensitized", "recovering"]),
  barrierHealth: z.number().min(0).max(100),
  oiliness: z.object({
    tZone: z.number().min(0).max(100),
    cheeks: z.number().min(0).max(100),
  }),
  sensitivity: z.number().min(0).max(100),
  lifestyle: z.object({
    stressLevel: z.number().min(0).max(100),
    sleepQuality: z.number().min(0).max(100),
    waterIntake: z.number().min(0).max(100),
  }),
});

export type InsertSkinProfile = z.infer<typeof skinProfileSchema>;
