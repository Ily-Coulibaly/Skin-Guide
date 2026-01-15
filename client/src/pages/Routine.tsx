import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sun, Moon, ChevronDown, ChevronUp, Check } from "lucide-react";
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
      description: "Gentle, pH-balanced cleanser that does not strip natural oils.",
      tips: ["Skip daily soap on arms and legs if skin is dry", "Use lukewarm water, not hot"],
      optional: false,
    },
    {
      id: "body-exfoliate",
      function: "treat" as const,
      name: "Exfoliation (1-2x/week)",
      description: "Physical or chemical exfoliation to remove dead skin cells.",
      tips: ["Do not over-exfoliate", "Avoid freshly shaved areas"],
      optional: true,
    },
    {
      id: "body-moisturize",
      function: "moisturize" as const,
      name: "Body Moisturizer",
      description: "Apply within 3 minutes of showering to lock in hydration.",
      tips: ["Focus on dry areas like elbows and knees", "Use richer formula in winter"],
      optional: false,
    },
    {
      id: "body-spf",
      function: "protect" as const,
      name: "SPF (Exposed Areas)",
      description: "Protect exposed skin from UV damage, especially hands, neck, and chest.",
      tips: ["Reapply every 2 hours if outdoors", "Do not forget ears and back of neck"],
      optional: false,
    },
  ];

  const RoutineStep = ({ step, index }: { step: typeof routineSteps[0]; index: number }) => {
    const isExpanded = expandedStep === step.id;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 * index }}
      >
        <button
          onClick={() => setExpandedStep(isExpanded ? null : step.id)}
          className="w-full text-left py-5 flex items-start justify-between gap-4 hover:bg-muted/30 transition-colors -mx-4 px-4"
        >
          <div className="flex items-start gap-4">
            <span className="text-xs text-muted-foreground w-6">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-light">{step.name}</span>
                {step.optional && (
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">Optional</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground font-light mt-1 capitalize">{step.function}</p>
            </div>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          )}
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pl-10 pb-5 space-y-4">
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {step.description}
                </p>
                {step.tips.length > 0 && (
                  <div className="space-y-2">
                    {step.tips.map((tip, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground font-light">{tip}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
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
          className="space-y-16"
        >
          <div className="text-center space-y-6">
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground">
              Module E
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">
              ROUTINE BUILDER
            </h1>
            <p className="text-muted-foreground font-light max-w-lg mx-auto">
              Build routines based on functions, not steps. Every product should serve 
              a purpose. Adjust based on your skin type and current state.
            </p>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Your Skin Type</p>
              <div className="flex flex-wrap gap-2">
                {skinTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedSkinType(type.value)}
                    className={`text-sm px-4 py-2 border transition-colors ${
                      selectedSkinType === type.value
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground/30"
                    }`}
                    data-testid={`skin-type-${type.value}`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Current Skin State</p>
              <div className="flex flex-wrap gap-2">
                {skinStates.map((state) => (
                  <button
                    key={state.value}
                    onClick={() => setSkinState(state.value)}
                    className={`text-sm px-4 py-2 border transition-colors ${
                      skinState === state.value
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground/30"
                    }`}
                    data-testid={`skin-state-${state.value}`}
                  >
                    {state.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground font-light">
                {skinStates.find((s) => s.value === skinState)?.description}
              </p>
            </div>

            <div className="flex items-center justify-between py-4 border-t border-b border-border">
              <span className="text-sm font-light">Show optional steps</span>
              <Switch checked={showOptional} onCheckedChange={setShowOptional} />
            </div>
          </div>

          <Tabs defaultValue="face" onValueChange={(v) => setRoutineType(v as "face" | "body")}>
            <TabsList className="w-full grid grid-cols-2 bg-transparent border-b border-border rounded-none h-auto p-0">
              <TabsTrigger 
                value="face"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
              >
                Face Routine
              </TabsTrigger>
              <TabsTrigger 
                value="body"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
              >
                Body Routine
              </TabsTrigger>
            </TabsList>

            <TabsContent value="face" className="pt-8 space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Sun className="w-4 h-4 text-muted-foreground" />
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Morning Routine</p>
                </div>
                <div className="divide-y divide-border border-y border-border">
                  {morningSteps.map((step, index) => (
                    <RoutineStep key={step.id} step={step} index={index} />
                  ))}
                </div>
                {morningSteps.length === 0 && (
                  <p className="text-sm text-muted-foreground font-light py-8 text-center">
                    No steps match your current filters.
                  </p>
                )}
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Moon className="w-4 h-4 text-muted-foreground" />
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Evening Routine</p>
                </div>
                <div className="divide-y divide-border border-y border-border">
                  {eveningSteps.map((step, index) => (
                    <RoutineStep key={step.id} step={step} index={index} />
                  ))}
                </div>
                {eveningSteps.length === 0 && (
                  <p className="text-sm text-muted-foreground font-light py-8 text-center">
                    No steps match your current filters.
                  </p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="body" className="pt-8 space-y-6">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Daily Body Routine</p>
              <div className="divide-y divide-border border-y border-border">
                {bodyRoutineSteps.map((step, index) => (
                  <RoutineStep key={step.id} step={step as typeof routineSteps[0]} index={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="border border-border p-6 space-y-4 bg-muted/20">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Key Principle</p>
            <p className="font-light">
              A routine is only as good as your consistency with it. Start simple, add complexity only when needed.
            </p>
          </div>

          <div className="flex justify-between pt-8 border-t border-border">
            <Link href="/barrier">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 uppercase tracking-[0.1em]" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Barrier
              </button>
            </Link>
            <Link href="/ingredients">
              <Button className="btn-minimal rounded-none" data-testid="button-next-ingredients">
                Ingredients
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
