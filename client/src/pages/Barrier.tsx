import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { barrierChecklist } from "@/lib/skinData";

const barrierDamageFactors = [
  { title: "Over-cleansing", description: "Washing too often or using harsh cleansers strips natural oils" },
  { title: "Too many actives", description: "Layering multiple potent ingredients overwhelms the skin" },
  { title: "Skipping moisturizer", description: "Even oily skin needs moisture to maintain barrier function" },
  { title: "Physical irritation", description: "Harsh scrubs, over-exfoliation, or rough towel drying" },
];

const recoverySteps = [
  {
    phase: "Immediate (Days 1-3)",
    description: "Stop all actives. Use only gentle cleanser, barrier cream, and SPF.",
    products: ["Gentle cream cleanser", "Rich barrier cream with ceramides", "Mineral sunscreen"],
  },
  {
    phase: "Short-term (Week 1-2)",
    description: "Continue minimal routine. Focus on hydration and occlusion.",
    products: ["Hydrating toner", "Soothing serum (centella, aloe)", "Occlusive night cream"],
  },
  {
    phase: "Gradual Return (Week 3-4)",
    description: "Slowly reintroduce one active at a time, starting with gentlest.",
    products: ["Niacinamide (gentle active)", "Lightweight moisturizer", "Continue SPF"],
  },
  {
    phase: "Maintenance",
    description: "Listen to your skin. Less is often more.",
    products: ["Balanced routine", "Regular barrier-supporting ingredients", "Consistent SPF"],
  },
];

const maintenanceTips = [
  "Use a gentle, pH-balanced cleanser (5.5)",
  "Always apply products to damp skin to lock in hydration",
  "Include ceramides, fatty acids, or cholesterol in your routine",
  "Limit active ingredients to 2-3 maximum",
  "Never skip moisturizer, even if you have oily skin",
  "Protect your barrier from environmental stressors with SPF",
  "Introduce new products slowly, one at a time",
  "Pay attention to how your skin feels, not just how it looks",
];

export default function Barrier() {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const handleCheckChange = (id: string, checked: boolean) => {
    setCheckedItems((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id)
    );
  };

  const totalWeight = barrierChecklist.reduce((acc, item) => acc + item.weight, 0);
  const checkedWeight = barrierChecklist
    .filter((item) => checkedItems.includes(item.id))
    .reduce((acc, item) => acc + item.weight, 0);
  const stressScore = Math.round((checkedWeight / totalWeight) * 100);

  const getStressLevel = () => {
    if (stressScore <= 20) return "Healthy";
    if (stressScore <= 50) return "Mildly Stressed";
    if (stressScore <= 75) return "Stressed";
    return "Severely Compromised";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-12">
          <Link href="/">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              <span className="uppercase tracking-[0.1em]">Back</span>
            </button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-20"
        >
          <div className="text-center space-y-6">
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground">
              Module D
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">
              THE SKIN BARRIER
            </h1>
            <p className="text-muted-foreground font-light max-w-lg mx-auto">
              Your barrier is the foundation of skin health. When it is compromised, 
              everything else suffers. Understanding it is the first step to protecting it.
            </p>
          </div>

          <div className="space-y-8">
            <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground text-center">
              What Damages the Barrier
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {barrierDamageFactors.map((factor, index) => (
                <motion.div
                  key={factor.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="border border-border p-6 space-y-3"
                >
                  <p className="uppercase tracking-wide text-sm">{factor.title}</p>
                  <p className="text-sm text-muted-foreground font-light">{factor.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8 border-t border-border pt-16">
            <div className="text-center space-y-4">
              <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground">
                Barrier Stress Test
              </p>
              <p className="text-muted-foreground font-light max-w-md mx-auto text-sm">
                Check any symptoms you are currently experiencing to assess your barrier health.
              </p>
            </div>

            <div className="space-y-3">
              {barrierChecklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-4 p-4 border border-border cursor-pointer hover:bg-muted/30 transition-colors"
                >
                  <Checkbox
                    id={item.id}
                    checked={checkedItems.includes(item.id)}
                    onCheckedChange={(checked) =>
                      handleCheckChange(item.id, checked as boolean)
                    }
                  />
                  <span className="font-light text-sm">{item.question}</span>
                </label>
              ))}
            </div>

            <div className="border border-border p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="uppercase tracking-[0.1em] text-xs text-muted-foreground">Barrier Stress Level</span>
                <span className="text-sm font-light">{getStressLevel()}</span>
              </div>
              <Progress value={stressScore} className="h-1" />
              <p className="text-xs text-muted-foreground font-light">
                {stressScore <= 20
                  ? "Your barrier appears healthy. Focus on maintenance."
                  : stressScore <= 50
                  ? "Some stress detected. Consider simplifying your routine."
                  : "Your barrier needs attention. See recovery protocol below."}
              </p>
            </div>
          </div>

          <Tabs defaultValue="recovery" className="border-t border-border pt-16">
            <TabsList className="w-full grid grid-cols-2 bg-transparent border-b border-border rounded-none h-auto p-0">
              <TabsTrigger 
                value="recovery" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
              >
                Recovery Protocol
              </TabsTrigger>
              <TabsTrigger 
                value="maintenance"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
              >
                Maintenance Tips
              </TabsTrigger>
            </TabsList>

            <TabsContent value="recovery" className="pt-8 space-y-6">
              {recoverySteps.map((step, index) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className="border-l-2 border-border pl-6 space-y-3"
                >
                  <p className="uppercase tracking-wide text-sm">{step.phase}</p>
                  <p className="text-sm text-muted-foreground font-light">{step.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.products.map((product) => (
                      <span key={product} className="text-xs border border-border px-3 py-1">
                        {product}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="maintenance" className="pt-8">
              <div className="space-y-0 divide-y divide-border">
                {maintenanceTips.map((tip, index) => (
                  <div key={index} className="py-4 flex items-start gap-4">
                    <Check className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-light">{tip}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between pt-8 border-t border-border">
            <Link href="/how-skin-works">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 uppercase tracking-[0.1em]" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                How Skin Works
              </button>
            </Link>
            <Link href="/routine">
              <Button className="btn-minimal rounded-none" data-testid="button-next-routine">
                Routine Builder
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
