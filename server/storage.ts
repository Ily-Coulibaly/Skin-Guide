import { type User, type InsertUser, type SkinProfile, type Ingredient, type RoutineStep, type InsertWaitlist, type WaitlistSignup } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getSkinProfile(id: string): Promise<SkinProfile | undefined>;
  createSkinProfile(profile: Omit<SkinProfile, "id">): Promise<SkinProfile>;
  updateSkinProfile(id: string, profile: Partial<SkinProfile>): Promise<SkinProfile | undefined>;
  
  getIngredients(): Promise<Ingredient[]>;
  getIngredientById(id: string): Promise<Ingredient | undefined>;
  searchIngredients(query: string): Promise<Ingredient[]>;
  
  createWaitlistSignup(data: InsertWaitlist): Promise<WaitlistSignup>;
  getWaitlistByEmail(email: string): Promise<WaitlistSignup | undefined>;
}

const ingredientsData: Ingredient[] = [
  {
    id: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    category: "Humectant",
    function: "Hydration",
    description: "A powerful humectant that draws water into the skin, holding up to 1000x its weight in moisture.",
    bestFor: ["dry", "normal", "combination", "oily", "sensitive"],
    concerns: ["dehydration", "aging", "dullness"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "niacinamide",
    name: "Niacinamide (Vitamin B3)",
    category: "Active",
    function: "Multi-functional",
    description: "A versatile ingredient that regulates oil production, minimizes pore appearance, brightens skin tone, and strengthens the skin barrier.",
    bestFor: ["oily", "combination", "normal", "sensitive"],
    concerns: ["acne", "hyperpigmentation", "texture", "redness"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "retinol",
    name: "Retinol (Vitamin A)",
    category: "Active",
    function: "Cell Turnover",
    description: "The gold standard for anti-aging. Increases cell turnover, stimulates collagen production, and refines texture.",
    bestFor: ["normal", "oily", "combination"],
    concerns: ["aging", "acne", "hyperpigmentation", "texture"],
    caution: "Start slowly (2x/week), avoid with sensitized skin. Always use SPF.",
    irritationPotential: "high",
    barrierFriendly: false,
  },
  {
    id: "vitamin-c",
    name: "Vitamin C (L-Ascorbic Acid)",
    category: "Antioxidant",
    function: "Brightening & Protection",
    description: "A potent antioxidant that protects against environmental damage, brightens skin, and supports collagen synthesis.",
    bestFor: ["normal", "oily", "combination"],
    concerns: ["hyperpigmentation", "aging", "dullness"],
    caution: "Can be unstable. Store properly. May cause tingling in sensitive skin.",
    irritationPotential: "medium",
    barrierFriendly: true,
  },
  {
    id: "salicylic-acid",
    name: "Salicylic Acid (BHA)",
    category: "Exfoliant",
    function: "Pore Clearing",
    description: "Oil-soluble acid that penetrates into pores to clear congestion. Anti-inflammatory properties make it ideal for acne-prone skin.",
    bestFor: ["oily", "combination"],
    concerns: ["acne", "texture"],
    caution: "Can be drying. Avoid overuse.",
    irritationPotential: "medium",
    barrierFriendly: false,
  },
  {
    id: "ceramides",
    name: "Ceramides",
    category: "Barrier Repair",
    function: "Moisture Barrier",
    description: "Essential lipids that form the skin's protective barrier. They prevent moisture loss and protect against environmental stressors.",
    bestFor: ["dry", "sensitive", "normal", "combination", "oily"],
    concerns: ["dehydration", "redness", "aging"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "glycolic-acid",
    name: "Glycolic Acid (AHA)",
    category: "Exfoliant",
    function: "Surface Exfoliation",
    description: "The smallest AHA molecule, it penetrates effectively to dissolve dead skin cells. Improves texture, tone, and allows better product absorption.",
    bestFor: ["normal", "oily", "combination"],
    concerns: ["hyperpigmentation", "texture", "dullness", "aging"],
    caution: "Increases sun sensitivity. Start with lower concentrations.",
    irritationPotential: "medium",
    barrierFriendly: false,
  },
  {
    id: "squalane",
    name: "Squalane",
    category: "Emollient",
    function: "Moisture Lock",
    description: "A lightweight, stable oil that mimics skin's natural sebum. Provides non-greasy hydration and reinforces the moisture barrier.",
    bestFor: ["dry", "normal", "combination", "oily", "sensitive"],
    concerns: ["dehydration", "aging"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "azelaic-acid",
    name: "Azelaic Acid",
    category: "Active",
    function: "Brightening & Anti-inflammatory",
    description: "A gentle but effective acid that targets acne, rosacea, and hyperpigmentation. Safe for sensitive skin.",
    bestFor: ["sensitive", "normal", "oily", "combination"],
    concerns: ["acne", "hyperpigmentation", "redness", "texture"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "centella-asiatica",
    name: "Centella Asiatica (Cica)",
    category: "Soothing",
    function: "Calming & Repair",
    description: "A calming botanical that soothes irritation, promotes wound healing, and strengthens the skin barrier.",
    bestFor: ["sensitive", "dry", "normal", "combination", "oily"],
    concerns: ["redness", "acne", "aging"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "peptides",
    name: "Peptides",
    category: "Active",
    function: "Collagen Support",
    description: "Short chains of amino acids that signal skin to produce more collagen. Gentle but effective for firmness and elasticity.",
    bestFor: ["normal", "dry", "combination", "sensitive", "oily"],
    concerns: ["aging", "dehydration"],
    irritationPotential: "low",
    barrierFriendly: true,
  },
  {
    id: "benzoyl-peroxide",
    name: "Benzoyl Peroxide",
    category: "Antibacterial",
    function: "Acne Treatment",
    description: "Kills acne-causing bacteria and helps clear active breakouts. Can be drying and should be used with caution.",
    bestFor: ["oily"],
    concerns: ["acne"],
    caution: "Very drying. Bleaches fabrics. Start with low concentration.",
    irritationPotential: "high",
    barrierFriendly: false,
  },
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private skinProfiles: Map<string, SkinProfile>;
  private ingredients: Ingredient[];
  private waitlistSignups: Map<string, WaitlistSignup>;

  constructor() {
    this.users = new Map();
    this.skinProfiles = new Map();
    this.ingredients = ingredientsData;
    this.waitlistSignups = new Map();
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

  async getSkinProfile(id: string): Promise<SkinProfile | undefined> {
    return this.skinProfiles.get(id);
  }

  async createSkinProfile(profile: Omit<SkinProfile, "id">): Promise<SkinProfile> {
    const id = randomUUID();
    const fullProfile: SkinProfile = { ...profile, id };
    this.skinProfiles.set(id, fullProfile);
    return fullProfile;
  }

  async updateSkinProfile(id: string, updates: Partial<SkinProfile>): Promise<SkinProfile | undefined> {
    const existing = this.skinProfiles.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.skinProfiles.set(id, updated);
    return updated;
  }

  async getIngredients(): Promise<Ingredient[]> {
    return this.ingredients;
  }

  async getIngredientById(id: string): Promise<Ingredient | undefined> {
    return this.ingredients.find((ing) => ing.id === id);
  }

  async searchIngredients(query: string): Promise<Ingredient[]> {
    const lowerQuery = query.toLowerCase();
    return this.ingredients.filter(
      (ing) =>
        ing.name.toLowerCase().includes(lowerQuery) ||
        ing.category.toLowerCase().includes(lowerQuery) ||
        ing.function.toLowerCase().includes(lowerQuery) ||
        ing.concerns.some((c) => c.toLowerCase().includes(lowerQuery))
    );
  }

  async createWaitlistSignup(data: InsertWaitlist): Promise<WaitlistSignup> {
    const id = randomUUID();
    const signup: WaitlistSignup = {
      id,
      firstName: data.firstName,
      email: data.email,
      language: data.language || "en",
      createdAt: new Date(),
    };
    this.waitlistSignups.set(data.email, signup);
    return signup;
  }

  async getWaitlistByEmail(email: string): Promise<WaitlistSignup | undefined> {
    return this.waitlistSignups.get(email);
  }
}

export const storage = new MemStorage();
