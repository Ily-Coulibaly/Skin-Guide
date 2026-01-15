import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { diagnosticQuestions, calculateSkinType } from "@/lib/skinData";

export default function Diagnostic() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (showResults) {
      localStorage.setItem("kyn_diagnostic_complete", "true");
    }
  }, [showResults]);

  const currentQuestion = diagnosticQuestions[currentStep];
  const progress = ((currentStep + 1) / diagnosticQuestions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = () => {
    if (currentStep < diagnosticQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const results = calculateSkinType(answers);

  const skinTypeDescriptions: Record<string, string> = {
    dry: "Your skin tends to feel tight and may show flakiness. Rich, nourishing products that reinforce the moisture barrier work best.",
    oily: "Your skin produces more sebum than average, especially in the T-zone. Lightweight, non-comedogenic products are ideal.",
    combination: "You have multiple skin behaviors across different zones. This requires balancing hydration and oil control.",
    normal: "Your skin is well-balanced with minimal concerns. Focus on maintenance and prevention.",
    sensitive: "Your skin reacts easily to products and environmental changes. Gentle, barrier-supporting products are essential.",
  };

  const concernLabels: Record<string, string> = {
    acne: "Breakouts",
    aging: "Aging Signs",
    hyperpigmentation: "Uneven Tone",
    dehydration: "Dehydration",
    redness: "Redness",
    texture: "Texture",
    dullness: "Dullness",
    pigmentation: "Dark Spots",
    hydration: "Moisture",
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16"
          >
            <div className="text-center space-y-6">
              <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground">
                Assessment Complete
              </p>
              <h1 className="text-3xl md:text-4xl font-light tracking-tight">
                YOUR SKIN PROFILE
              </h1>
              <p className="text-muted-foreground font-light max-w-md mx-auto">
                Based on your responses, here is what we understand about your skin.
              </p>
            </div>

            <div className="space-y-12">
              <div className="border-t border-border pt-8">
                <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground mb-4">
                  Skin Type Tendency
                </p>
                <p className="text-2xl font-light uppercase tracking-wide mb-4">
                  {results.skinType}
                </p>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {skinTypeDescriptions[results.skinType]}
                </p>
              </div>

              <div className="border-t border-border pt-8">
                <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground mb-4">
                  Barrier Health
                </p>
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-2xl font-light">{results.barrierHealth}%</span>
                  <Progress value={results.barrierHealth} className="flex-1 h-1" />
                </div>
                <p className="text-muted-foreground font-light text-sm">
                  {results.barrierHealth >= 70
                    ? "Your barrier appears to be in good condition. Focus on maintenance."
                    : results.barrierHealth >= 40
                    ? "Your barrier may benefit from extra support. Consider gentle, nourishing products."
                    : "Your barrier seems compromised. Prioritize gentle care and barrier repair."}
                </p>
              </div>

              <div className="border-t border-border pt-8">
                <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground mb-4">
                  Sensitivity Level
                </p>
                <div className="flex items-center gap-6 mb-4">
                  <span className="text-2xl font-light">{results.sensitivity}%</span>
                  <Progress value={results.sensitivity} className="flex-1 h-1" />
                </div>
                <p className="text-muted-foreground font-light text-sm">
                  {results.sensitivity <= 30
                    ? "Your skin appears tolerant to most products."
                    : results.sensitivity <= 60
                    ? "You have moderate sensitivity. Patch test new products."
                    : "High sensitivity detected. Introduce new products very slowly."}
                </p>
              </div>

              {results.concerns.length > 0 && (
                <div className="border-t border-border pt-8">
                  <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground mb-4">
                    Key Concerns
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {results.concerns.map((concern) => (
                      <span 
                        key={concern} 
                        className="text-sm font-light uppercase tracking-wide border border-border px-4 py-2"
                      >
                        {concernLabels[concern] || concern}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-12 space-y-6">
              <Link href="/">
                <Button 
                  className="w-full btn-minimal rounded-none py-6" 
                  data-testid="button-continue-journey"
                >
                  Continue to Your Playbook
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>

              <div className="grid sm:grid-cols-2 gap-4">
                <Link href="/how-skin-works">
                  <Button 
                    variant="outline"
                    className="w-full btn-minimal rounded-none py-5" 
                    data-testid="button-chapter-1"
                  >
                    Start Chapter 1
                  </Button>
                </Link>
                <Link href="/barrier">
                  <Button 
                    variant="outline" 
                    className="w-full btn-minimal rounded-none py-5" 
                    data-testid="button-learn-barrier"
                  >
                    Learn About Barrier
                  </Button>
                </Link>
              </div>

              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentStep(0);
                  setAnswers({});
                }}
                className="w-full text-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors py-4"
                data-testid="button-retake"
              >
                Retake Assessment
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-12">
          <Link href="/">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              <span className="uppercase tracking-[0.1em]">Back</span>
            </button>
          </Link>
        </div>

        <div className="space-y-12">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground uppercase tracking-[0.15em]">
              <span>Question {currentStep + 1} of {diagnosticQuestions.length}</span>
            </div>
            <Progress value={progress} className="h-[2px]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <h2 className="text-xl md:text-2xl font-light leading-relaxed">
                  {currentQuestion.question}
                </h2>
                {currentQuestion.description && (
                  <p className="text-sm text-muted-foreground font-light">
                    {currentQuestion.description}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full text-left p-5 border transition-all ${
                      answers[currentQuestion.id] === option.value
                        ? "border-foreground bg-foreground/5"
                        : "border-border hover:border-foreground/30"
                    }`}
                    data-testid={`option-${option.value}`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`mt-0.5 w-5 h-5 border flex items-center justify-center flex-shrink-0 ${
                          answers[currentQuestion.id] === option.value
                            ? "border-foreground bg-foreground"
                            : "border-muted-foreground/30"
                        }`}
                      >
                        {answers[currentQuestion.id] === option.value && (
                          <Check className="w-3 h-3 text-background" />
                        )}
                      </div>
                      <div>
                        <p className="font-light">{option.label}</p>
                        {option.description && (
                          <p className="text-sm text-muted-foreground font-light mt-1">
                            {option.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between pt-8 border-t border-border">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed uppercase tracking-[0.1em]"
              data-testid="button-previous"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
            <Button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className="btn-minimal rounded-none px-8"
              data-testid="button-next"
            >
              {currentStep === diagnosticQuestions.length - 1 ? "See Results" : "Next"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
