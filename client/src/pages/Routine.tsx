import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Sun, 
  Moon, 
  Droplets, 
  Shield,
  Sparkles,
  Info,
  ChevronDown,
  ChevronUp,
  User,
  Heart
} from "lucide-react";
import { routineSteps } from "@/lib/skinData";
import type { SkinType, SkinState } from "@shared/schema";

const skinTypes: { value: SkinType; label: string }[] = [
  { value: "dry", label: "Dry" },
  { value: "oily", label: "Oily" },
  { value: "combination", label: "Combination" },
  { value: "normal", label: "Normal" },
  { value: "sensitive", label: "Sensitive" },
];

const skinStates: { value: SkinState; label: string; description: string }[] = [
  { value: "stable", label: "Stable", description: "Skin is balanced and tolerating products well" },
  { value: "sensitized", label: "Sensitized", description: "Skin is reactive, may need gentler approach" },
  { value: "recovering", label: "Recovering", description: "Actively healing from barrier damage" },
];

const functionIcons = {
  cleanse: Droplets,
  tone: Sparkles,
  treat: Sparkles,
  hydrate: Droplets,
  moisturize: Heart,
  protect: Shield,
};

const functionColors = {
  cleanse: "text-blue-500 bg-blue-100 dark:bg-blue-900/30",
  tone: "text-purple-500 bg-purple-100 dark:bg-purple-900/30",
  treat: "text-rose-500 bg-rose-100 dark:bg-rose-900/30",
  hydrate: "text-cyan-500 bg-cyan-100 dark:bg-cyan-900/30",
  moisturize: "text-amber-500 bg-amber-100 dark:bg-amber-900/30",
  protect: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30",
};

export default function Routine() {
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType>("normal");
  const [skinState, setSkinState] = useState<SkinState>("stable");
  const [showOptional, setShowOptional] = useState(true);
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [routineType, setRoutineType] = useState<"face" | "body">("face");

  const filterSteps = (timing: "morning" | "evening") => {
    let steps = routineSteps.filter(
      (step) =>
        (step.timing === timing || step.timing === "both") &&
        step.skinTypes.includes(selectedSkinType)
    );

    if (skinState === "recovering" || skinState === "sensitized") {
      steps = steps.filter((step) => step.function !== "treat" || !step.optional);
    }

    if (!showOptional) {
      steps = steps.filter((step) => !step.optional);
    }

    return steps.sort((a, b) => a.order - b.order);
  };

  const morningSteps = filterSteps("morning");
  const eveningSteps = filterSteps("evening");

  const bodyRoutineSteps = [
    {
      id: "body-cleanse",
      function: "cleanse" as const,
      name: "Body Cleanser",
      description: "Gentle, pH-balanced cleanser that doesn't strip natural oils. Focus on underarms, feet, and intimate areas; other areas often need just water.",
      tips: ["Skip daily soap on arms and legs if skin is dry", "Use lukewarm water, not hot", "Pat dry, don't rub"],
      optional: false,
    },
    {
      id: "body-exfoliate",
      function: "treat" as const,
      name: "Exfoliation (1-2x/week)",
      description: "Physical or chemical exfoliation to remove dead skin cells and prevent ingrown hairs. Focus on rough areas like elbows, knees, and heels.",
      tips: ["Don't over-exfoliate", "Avoid freshly shaved areas", "Follow with moisturizer"],
      optional: true,
    },
    {
      id: "body-moisturize",
      function: "moisturize" as const,
      name: "Body Moisturizer",
      description: "Apply within 3 minutes of showering to lock in moisture. Heavier creams for dry areas, lighter lotions for other areas.",
      tips: ["Apply to damp skin", "Pay attention to elbows, knees, heels", "Use fragrance-free if sensitive"],
      optional: false,
    },
    {
      id: "body-spf",
      function: "protect" as const,
      name: "SPF on Exposed Areas",
      description: "Apply sunscreen to any areas that will be exposed to sun. Don't forget hands, neck, and décolletage.",
      tips: ["Reapply every 2 hours if outdoors", "Don't forget the backs of hands", "SPF 30+ minimum"],
      optional: false,
    },
  ];

  const RoutineStep = ({ step, index }: { step: typeof routineSteps[0]; index: number }) => {
    const FunctionIcon = functionIcons[step.function];
    const isExpanded = expandedStep === step.id;

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
      >
        <Card className={`${step.optional ? "border-dashed" : ""}`}>
          <CardContent className="p-4">
            <button
              onClick={() => setExpandedStep(isExpanded ? null : step.id)}
              className="w-full text-left"
              data-testid={`step-${step.id}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-md ${functionColors[step.function]}`}>
                  <FunctionIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-medium text-foreground">{step.name}</h4>
                    {step.optional && (
                      <Badge variant="outline" className="text-xs">
                        Optional
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {step.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </div>
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-border/50 space-y-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium mb-2">Tips</p>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {step.tips.map((tip, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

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
            <div className="inline-flex p-4 rounded-full bg-violet-100 dark:bg-violet-950/30">
              <Calendar className="w-8 h-8 text-violet-600 dark:text-violet-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Routine Builder
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Build a routine based on functions, not fixed steps. Your routine adapts 
              to your skin type, current state, and time of day.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5" />
                Customize Your Routine
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-medium">Your Skin Type</label>
                <div className="flex flex-wrap gap-2">
                  {skinTypes.map((type) => (
                    <Button
                      key={type.value}
                      variant={selectedSkinType === type.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSkinType(type.value)}
                      data-testid={`skin-type-${type.value}`}
                    >
                      {type.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Current Skin State</label>
                <div className="grid sm:grid-cols-3 gap-3">
                  {skinStates.map((state) => (
                    <button
                      key={state.value}
                      onClick={() => setSkinState(state.value)}
                      className={`p-3 rounded-md border text-left transition-all ${
                        skinState === state.value
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                      data-testid={`skin-state-${state.value}`}
                    >
                      <p className="font-medium text-sm">{state.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{state.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">Show Optional Steps</label>
                  <p className="text-xs text-muted-foreground">Include non-essential but beneficial steps</p>
                </div>
                <Switch
                  checked={showOptional}
                  onCheckedChange={setShowOptional}
                  data-testid="switch-optional"
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="face" onValueChange={(v) => setRoutineType(v as "face" | "body")}>
            <TabsList className="w-full grid grid-cols-2 mb-6">
              <TabsTrigger value="face" className="gap-2" data-testid="tab-face">
                <Sparkles className="w-4 h-4" />
                Face Routine
              </TabsTrigger>
              <TabsTrigger value="body" className="gap-2" data-testid="tab-body">
                <Heart className="w-4 h-4" />
                Body Routine
              </TabsTrigger>
            </TabsList>

            <TabsContent value="face">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2">
                    <div className="p-2 rounded-md bg-amber-100 dark:bg-amber-900/30">
                      <Sun className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    </div>
                    <h3 className="font-semibold">Morning Routine</h3>
                    <Badge variant="secondary" className="ml-auto">
                      {morningSteps.length} steps
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {morningSteps.map((step, index) => (
                      <RoutineStep key={step.id} step={step} index={index} />
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2">
                    <div className="p-2 rounded-md bg-indigo-100 dark:bg-indigo-900/30">
                      <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h3 className="font-semibold">Evening Routine</h3>
                    <Badge variant="secondary" className="ml-auto">
                      {eveningSteps.length} steps
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {eveningSteps.map((step, index) => (
                      <RoutineStep key={step.id} step={step} index={index} />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="body">
              <Card className="mb-6">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Body care is often overlooked, but your body's skin deserves the same 
                    intelligent approach as your face. The key difference: body skin is generally 
                    more resilient but covers a larger area. Focus on efficiency and consistency.
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-3">
                {bodyRoutineSteps.map((step, index) => {
                  const FunctionIcon = functionIcons[step.function];
                  const isExpanded = expandedStep === step.id;

                  return (
                    <motion.div
                      key={step.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className={step.optional ? "border-dashed" : ""}>
                        <CardContent className="p-4">
                          <button
                            onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                            className="w-full text-left"
                            data-testid={`body-step-${step.id}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-md ${functionColors[step.function]}`}>
                                <FunctionIcon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-medium text-foreground">{step.name}</h4>
                                  {step.optional && (
                                    <Badge variant="outline" className="text-xs">Optional</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {step.description}
                                </p>
                              </div>
                              <div className="flex-shrink-0">
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                            </div>
                          </button>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 mt-4 border-t border-border/50">
                                  <ul className="text-sm text-muted-foreground space-y-1">
                                    {step.tips.map((tip, i) => (
                                      <li key={i} className="flex items-start gap-2">
                                        <span className="text-primary">•</span>
                                        {tip}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>

          <Card className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20 border-violet-200 dark:border-violet-800/30">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-violet-100 dark:bg-violet-900/30">
                  <Calendar className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Remember</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Routines should serve you, not stress you.</strong>{" "}
                    Start with the essentials (cleanse, moisturize, protect) and add steps only as needed. 
                    Consistency with a simple routine beats inconsistency with a complex one.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4">
            <Link href="/barrier">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Skin Barrier
              </Button>
            </Link>
            <Link href="/ingredients">
              <Button className="gap-2" data-testid="button-next-ingredients">
                Ingredient Intelligence
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
