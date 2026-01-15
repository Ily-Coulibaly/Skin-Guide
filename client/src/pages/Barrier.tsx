import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  Shield, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  Droplets,
  Leaf,
  Clock
} from "lucide-react";
import { barrierChecklist } from "@/lib/skinData";

const barrierDamageFactors = [
  {
    icon: Droplets,
    title: "Over-cleansing",
    description: "Washing too often or using harsh cleansers strips natural oils",
  },
  {
    icon: Sparkles,
    title: "Too many actives",
    description: "Layering multiple potent ingredients overwhelms the skin",
  },
  {
    icon: Clock,
    title: "Skipping moisturizer",
    description: "Even oily skin needs moisture to maintain barrier function",
  },
  {
    icon: AlertCircle,
    title: "Physical irritation",
    description: "Harsh scrubs, over-exfoliation, or rough towel drying",
  },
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
    if (stressScore <= 20) return { label: "Healthy", color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" };
    if (stressScore <= 50) return { label: "Mildly Stressed", color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-900/30" };
    if (stressScore <= 75) return { label: "Stressed", color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" };
    return { label: "Severely Compromised", color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" };
  };

  const stressLevel = getStressLevel();

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <div className="inline-flex p-4 rounded-full bg-amber-100 dark:bg-amber-950/30">
              <Shield className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              The Skin Barrier
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your skin barrier is the foundation of skin health. Understanding it 
              is the single most important thing you can do for your skincare journey.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What Is the Skin Barrier?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                The skin barrier (stratum corneum) is the outermost layer of your epidermis. 
                Think of it as a brick wall: skin cells are the bricks, and lipids (ceramides, 
                cholesterol, fatty acids) are the mortar holding everything together.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-md bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30">
                  <h4 className="font-medium text-emerald-700 dark:text-emerald-300 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Healthy Barrier
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Retains moisture effectively</li>
                    <li>Protects against irritants</li>
                    <li>Smooth, balanced appearance</li>
                    <li>Resilient to products and environment</li>
                  </ul>
                </div>
                <div className="p-4 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/30">
                  <h4 className="font-medium text-red-700 dark:text-red-300 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Damaged Barrier
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Increased water loss</li>
                    <li>Sensitive to previously tolerated products</li>
                    <li>Tight, flaky, or irritated</li>
                    <li>May overcorrect with excess oil</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What Damages the Barrier?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {barrierDamageFactors.map((factor) => (
                  <div key={factor.title} className="flex gap-3 p-3 rounded-md bg-muted/30">
                    <factor.icon className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">{factor.title}</h4>
                      <p className="text-sm text-muted-foreground">{factor.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Barrier Stress Test
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Check the statements that apply to you right now
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {barrierChecklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-md bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox
                      id={item.id}
                      checked={checkedItems.includes(item.id)}
                      onCheckedChange={(checked) => handleCheckChange(item.id, checked as boolean)}
                      data-testid={`checkbox-${item.id}`}
                    />
                    <span className="text-sm text-foreground leading-relaxed">
                      {item.question}
                    </span>
                  </label>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Barrier Stress Level</span>
                  <Badge className={stressLevel.bg}>
                    <span className={stressLevel.color}>{stressLevel.label}</span>
                  </Badge>
                </div>
                <Progress value={stressScore} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  {stressScore <= 20
                    ? "Your barrier appears healthy. Focus on maintenance."
                    : stressScore <= 50
                    ? "Your barrier may be under some stress. Consider simplifying your routine."
                    : stressScore <= 75
                    ? "Your barrier is showing signs of stress. Time to focus on repair."
                    : "Your barrier needs immediate attention. Switch to a recovery routine."}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recovery vs. Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="recovery">
                <TabsList className="w-full grid grid-cols-2 mb-6">
                  <TabsTrigger value="recovery" className="gap-2" data-testid="tab-recovery">
                    <Leaf className="w-4 h-4" />
                    Recovery Mode
                  </TabsTrigger>
                  <TabsTrigger value="maintenance" className="gap-2" data-testid="tab-maintenance">
                    <Shield className="w-4 h-4" />
                    Maintenance Mode
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="recovery" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    If your barrier is compromised, follow this phased approach to recovery:
                  </p>
                  {recoverySteps.map((step, index) => (
                    <div
                      key={step.phase}
                      className="p-4 rounded-md border border-border/50 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                          {index + 1}
                        </span>
                        <h4 className="font-medium">{step.phase}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8">
                        {step.description}
                      </p>
                      <div className="pl-8 flex flex-wrap gap-2">
                        {step.products.map((product) => (
                          <Badge key={product} variant="outline" className="text-xs">
                            {product}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="maintenance" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Once your barrier is healthy, these habits will keep it that way:
                  </p>
                  <div className="grid gap-2">
                    {maintenanceTips.map((tip, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-md bg-muted/30"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{tip}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4">
            <Link href="/how-skin-works">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                How Skin Works
              </Button>
            </Link>
            <Link href="/routine">
              <Button className="gap-2" data-testid="button-next-routine">
                Routine Builder
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
