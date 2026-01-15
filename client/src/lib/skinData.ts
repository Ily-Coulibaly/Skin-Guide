import type { DiagnosticQuestion, Ingredient, RoutineStep } from "@shared/schema";

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "tightness",
    category: "observable",
    question: "After cleansing, how does your skin feel?",
    description: "This helps identify your skin's natural oil production and hydration levels.",
    options: [
      { value: "tight", label: "Tight and uncomfortable", description: "Skin feels stretched and dry" },
      { value: "normal", label: "Comfortable and balanced", description: "No discomfort, feels clean" },
      { value: "oily", label: "Still slightly oily", description: "T-zone or all over feels slick" },
      { value: "varies", label: "Different in different areas", description: "Oily in some spots, dry in others" },
    ],
  },
  {
    id: "oil-pattern",
    category: "observable",
    question: "By midday, where does your skin produce the most oil?",
    description: "Oil distribution patterns reveal your skin type tendencies.",
    options: [
      { value: "nowhere", label: "Minimal oil anywhere", description: "Skin stays matte throughout" },
      { value: "tzone", label: "Forehead, nose, and chin", description: "Classic T-zone oiliness" },
      { value: "everywhere", label: "All over my face", description: "Uniform shine or oiliness" },
      { value: "cheeks", label: "Cheeks feel dry, T-zone oily", description: "Mixed oil production" },
    ],
  },
  {
    id: "reaction",
    category: "observable",
    question: "How does your skin typically react to new products?",
    description: "Reaction patterns indicate sensitivity levels and barrier function.",
    options: [
      { value: "rarely", label: "Rarely reacts negatively", description: "Tolerates most products well" },
      { value: "sometimes", label: "Occasional irritation", description: "Some products cause mild reactions" },
      { value: "often", label: "Frequent sensitivity", description: "Many products cause redness or stinging" },
      { value: "always", label: "Almost always reacts", description: "Very selective about what works" },
    ],
  },
  {
    id: "texture",
    category: "observable",
    question: "How would you describe your skin's texture?",
    description: "Texture can reveal underlying concerns and barrier health.",
    options: [
      { value: "smooth", label: "Smooth and even", description: "No significant bumps or roughness" },
      { value: "bumpy", label: "Small bumps or congestion", description: "Closed comedones or texture" },
      { value: "rough", label: "Rough or flaky patches", description: "Areas of dryness or scaling" },
      { value: "mixed", label: "Varies by area", description: "Different textures in different zones" },
    ],
  },
  {
    id: "climate",
    category: "environmental",
    question: "What climate do you primarily live in?",
    description: "Your environment significantly affects how your skin behaves.",
    options: [
      { value: "humid", label: "Humid and warm", description: "Tropical or subtropical climate" },
      { value: "dry", label: "Dry and arid", description: "Desert or dry continental climate" },
      { value: "temperate", label: "Temperate with seasons", description: "Moderate with seasonal changes" },
      { value: "cold", label: "Cold or harsh winters", description: "Long cold seasons, indoor heating" },
    ],
  },
  {
    id: "indoor",
    category: "environmental",
    question: "How much time do you spend indoors with climate control?",
    description: "Air conditioning and heating affect skin hydration.",
    options: [
      { value: "minimal", label: "Minimal indoor time", description: "Mostly outdoors or natural ventilation" },
      { value: "moderate", label: "Half indoors, half outdoors", description: "Balanced indoor/outdoor time" },
      { value: "mostly", label: "Mostly indoors", description: "Work and live in climate-controlled spaces" },
      { value: "always", label: "Almost always indoors", description: "Rarely exposed to outdoor conditions" },
    ],
  },
  {
    id: "routine-frequency",
    category: "routine",
    question: "How consistent is your current skincare routine?",
    description: "Consistency matters more than complexity.",
    options: [
      { value: "none", label: "No real routine", description: "Occasional or minimal skincare" },
      { value: "basic", label: "Basic cleanse and moisturize", description: "Simple daily routine" },
      { value: "moderate", label: "Multiple products daily", description: "Established multi-step routine" },
      { value: "extensive", label: "Comprehensive routine", description: "Many products, morning and night" },
    ],
  },
  {
    id: "concerns",
    category: "routine",
    question: "What concerns you most about your skin right now?",
    description: "Select the primary issue you want to address.",
    options: [
      { value: "acne", label: "Breakouts and acne", description: "Active pimples or persistent acne" },
      { value: "aging", label: "Signs of aging", description: "Fine lines, wrinkles, loss of firmness" },
      { value: "pigmentation", label: "Uneven tone or dark spots", description: "Hyperpigmentation or discoloration" },
      { value: "hydration", label: "Dryness or dehydration", description: "Lack of moisture or plumpness" },
      { value: "redness", label: "Redness or irritation", description: "Persistent redness or sensitivity" },
      { value: "texture", label: "Texture and pores", description: "Rough texture or enlarged pores" },
    ],
  },
];

export const ingredients: Ingredient[] = [
  {
    id: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    category: "Humectant",
    function: "Hydration",
    description: "A powerful humectant that draws water into the skin, holding up to 1000x its weight in moisture. Creates a plumping effect and helps maintain skin's moisture barrier.",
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
    description: "A versatile ingredient that regulates oil production, minimizes pore appearance, brightens skin tone, and strengthens the skin barrier. Works well with most other ingredients.",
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
    description: "The gold standard for anti-aging. Increases cell turnover, stimulates collagen production, and refines texture. Requires gradual introduction and sun protection.",
    bestFor: ["normal", "oily", "combination"],
    concerns: ["aging", "acne", "hyperpigmentation", "texture"],
    caution: "Start slowly (2x/week), avoid with sensitized skin. Always use SPF. Not suitable during pregnancy.",
    irritationPotential: "high",
    barrierFriendly: false,
  },
  {
    id: "vitamin-c",
    name: "Vitamin C (L-Ascorbic Acid)",
    category: "Antioxidant",
    function: "Brightening & Protection",
    description: "A potent antioxidant that protects against environmental damage, brightens skin, and supports collagen synthesis. Most effective at 10-20% concentration.",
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
    description: "Oil-soluble acid that penetrates into pores to clear congestion. Anti-inflammatory properties make it ideal for acne-prone skin. Use 2% concentration for best results.",
    bestFor: ["oily", "combination"],
    concerns: ["acne", "texture"],
    caution: "Can be drying. Avoid overuse. Not recommended for dry or sensitive skin.",
    irritationPotential: "medium",
    barrierFriendly: false,
  },
  {
    id: "ceramides",
    name: "Ceramides",
    category: "Barrier Repair",
    function: "Moisture Barrier",
    description: "Essential lipids that form the skin's protective barrier. They prevent moisture loss and protect against environmental stressors. Crucial for healthy skin function.",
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
    caution: "Increases sun sensitivity. Start with lower concentrations (5-8%). Not for sensitive skin.",
    irritationPotential: "medium",
    barrierFriendly: false,
  },
  {
    id: "squalane",
    name: "Squalane",
    category: "Emollient",
    function: "Moisture Lock",
    description: "A lightweight, stable oil that mimics skin's natural sebum. Provides non-greasy hydration and reinforces the moisture barrier without clogging pores.",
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
    description: "A gentle but effective acid that targets acne, rosacea, and hyperpigmentation. Safe for sensitive skin and during pregnancy. Works well in 10-20% concentrations.",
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
    description: "A calming botanical that soothes irritation, promotes wound healing, and strengthens the skin barrier. Ideal for sensitized or recovering skin.",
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
    description: "Short chains of amino acids that signal skin to produce more collagen. Gentle but effective for firmness and elasticity. Various types target different concerns.",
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
    description: "Kills acne-causing bacteria and helps clear active breakouts. Can be drying and should be used with caution. 2.5% is often as effective as higher concentrations.",
    bestFor: ["oily"],
    concerns: ["acne"],
    caution: "Very drying. Bleaches fabrics. Start with low concentration. Can damage barrier if overused.",
    irritationPotential: "high",
    barrierFriendly: false,
  },
];

export const routineSteps: RoutineStep[] = [
  {
    id: "oil-cleanse",
    order: 1,
    function: "cleanse",
    name: "Oil Cleanser",
    description: "Dissolves makeup, sunscreen, and oil-based impurities without stripping the skin. The first step in double cleansing.",
    timing: "evening",
    skinTypes: ["dry", "normal", "combination", "oily", "sensitive"],
    optional: false,
    tips: [
      "Massage onto dry skin for 30-60 seconds",
      "Emulsifies with water for easy rinsing",
      "Essential for removing sunscreen properly",
    ],
  },
  {
    id: "water-cleanse",
    order: 2,
    function: "cleanse",
    name: "Water-Based Cleanser",
    description: "Removes water-based impurities like sweat and pollution. Should leave skin clean but not tight or stripped.",
    timing: "both",
    skinTypes: ["dry", "normal", "combination", "oily", "sensitive"],
    optional: false,
    tips: [
      "Choose pH-balanced formulas (5.5)",
      "Avoid foaming cleansers if you have dry skin",
      "Gel cleansers work well for oily skin",
    ],
  },
  {
    id: "toner",
    order: 3,
    function: "tone",
    name: "Toner / Essence",
    description: "Prepares skin for subsequent products and adds a layer of hydration. Modern toners focus on hydration rather than astringency.",
    timing: "both",
    skinTypes: ["dry", "normal", "combination", "sensitive"],
    optional: true,
    tips: [
      "Avoid alcohol-based toners",
      "Apply to slightly damp skin",
      "Pat in rather than wipe with cotton",
    ],
  },
  {
    id: "serum",
    order: 4,
    function: "treat",
    name: "Treatment Serum",
    description: "Concentrated actives that target specific concerns. This is where your active ingredients like Vitamin C, niacinamide, or retinol go.",
    timing: "both",
    skinTypes: ["dry", "normal", "combination", "oily", "sensitive"],
    optional: true,
    tips: [
      "Less is more - a few drops is enough",
      "Layer water-based before oil-based",
      "Give time to absorb before next step",
    ],
  },
  {
    id: "hydrator",
    order: 5,
    function: "hydrate",
    name: "Hydrating Serum / Ampoule",
    description: "Delivers water-binding ingredients to plump and hydrate the skin. Different from moisturizing, which locks moisture in.",
    timing: "both",
    skinTypes: ["dry", "normal", "combination", "sensitive"],
    optional: true,
    tips: [
      "Hyaluronic acid serums work best on damp skin",
      "Layer multiple hydrating products if needed",
      "Essential in dry climates",
    ],
  },
  {
    id: "moisturizer",
    order: 6,
    function: "moisturize",
    name: "Moisturizer",
    description: "Seals in all previous layers and provides occlusive protection. Forms a protective barrier to prevent moisture loss.",
    timing: "both",
    skinTypes: ["dry", "normal", "combination", "oily", "sensitive"],
    optional: false,
    tips: [
      "Even oily skin needs moisturizer",
      "Use heavier textures at night",
      "Look for ceramides and fatty acids",
    ],
  },
  {
    id: "sunscreen",
    order: 7,
    function: "protect",
    name: "Sunscreen",
    description: "Non-negotiable final step in the morning. Protects against UV damage, premature aging, and hyperpigmentation.",
    timing: "morning",
    skinTypes: ["dry", "normal", "combination", "oily", "sensitive"],
    optional: false,
    tips: [
      "SPF 30+ minimum, SPF 50 preferred",
      "Apply generously - 2 finger lengths for face",
      "Reapply every 2 hours if outdoors",
    ],
  },
];

export const skinLayerInfo = [
  {
    id: "epidermis",
    name: "Epidermis",
    description: "The outermost layer you can see and touch. Contains the stratum corneum (skin barrier), melanocytes for pigment, and constantly renewing cells.",
    functions: ["Protection from environment", "Water retention", "Color production", "Sensory reception"],
    effects: {
      overCleanse: "Strips natural oils, weakens barrier, causes irritation and sensitivity",
      underMoisturize: "Leads to dehydration, flakiness, and compromised barrier function",
      barrierDisrupt: "Makes skin vulnerable to irritants, increases water loss, triggers inflammation",
    },
  },
  {
    id: "dermis",
    name: "Dermis",
    description: "The middle layer containing collagen, elastin, and blood vessels. This is where aging truly happens and where ingredients need to reach for structural changes.",
    functions: ["Structural support", "Nutrient delivery", "Temperature regulation", "Sensation"],
    effects: {
      overCleanse: "Inflammation can trigger collagen breakdown over time",
      underMoisturize: "Chronic dehydration affects collagen quality",
      barrierDisrupt: "Chronic inflammation accelerates dermal aging",
    },
  },
  {
    id: "hypodermis",
    name: "Hypodermis",
    description: "The deepest layer made of fat and connective tissue. Provides insulation, cushioning, and energy storage. Changes here affect facial volume.",
    functions: ["Insulation", "Shock absorption", "Energy storage", "Anchoring skin"],
    effects: {
      overCleanse: "Minimal direct effect",
      underMoisturize: "Minimal direct effect",
      barrierDisrupt: "Minimal direct effect",
    },
  },
];

export const barrierChecklist = [
  { id: "sting", question: "Products that never stung before now cause discomfort", weight: 3 },
  { id: "tight", question: "Skin feels tight even after moisturizing", weight: 2 },
  { id: "flaky", question: "Visible flaking or dry patches", weight: 2 },
  { id: "red", question: "Increased redness or irritation", weight: 3 },
  { id: "breakout", question: "Unusual breakouts or texture changes", weight: 2 },
  { id: "shiny", question: "Skin looks waxy or overly shiny", weight: 1 },
  { id: "makeup", question: "Makeup doesn't sit well or pills", weight: 1 },
  { id: "oil", question: "Excessive oiliness as skin tries to compensate", weight: 2 },
];

export function calculateSkinType(answers: Record<string, string>): {
  skinType: string;
  concerns: string[];
  barrierHealth: number;
  sensitivity: number;
} {
  let dryScore = 0;
  let oilyScore = 0;
  let sensitivityScore = 0;
  
  if (answers.tightness === "tight") {
    dryScore += 3;
  } else if (answers.tightness === "oily") {
    oilyScore += 3;
  } else if (answers.tightness === "varies") {
    dryScore += 1;
    oilyScore += 1;
  }
  
  if (answers["oil-pattern"] === "nowhere") {
    dryScore += 3;
  } else if (answers["oil-pattern"] === "everywhere") {
    oilyScore += 3;
  } else if (answers["oil-pattern"] === "tzone" || answers["oil-pattern"] === "cheeks") {
    oilyScore += 1;
    dryScore += 1;
  }
  
  if (answers.reaction === "often" || answers.reaction === "always") {
    sensitivityScore = answers.reaction === "always" ? 80 : 60;
  } else if (answers.reaction === "sometimes") {
    sensitivityScore = 40;
  } else {
    sensitivityScore = 20;
  }
  
  let skinType = "normal";
  if (dryScore > oilyScore + 2) {
    skinType = sensitivityScore > 50 ? "sensitive" : "dry";
  } else if (oilyScore > dryScore + 2) {
    skinType = "oily";
  } else if (dryScore >= 2 && oilyScore >= 2) {
    skinType = "combination";
  }
  
  const concerns: string[] = [];
  if (answers.concerns) {
    concerns.push(answers.concerns);
  }
  if (answers.texture === "rough") concerns.push("texture");
  if (answers.texture === "bumpy") concerns.push("acne");
  
  const barrierHealth = Math.max(20, 100 - sensitivityScore - (answers.reaction === "always" ? 20 : 0));
  
  return { skinType, concerns, barrierHealth, sensitivity: sensitivityScore };
}
