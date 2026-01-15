import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Eye, 
  CloudSun, 
  Sparkles,
  Droplets,
  Shield,
  Activity
} from "lucide-react";
import { diagnosticQuestions, calculateSkinType } from "@/lib/skinData";

const categoryIcons = {
  observable: Eye,
  environmental: CloudSun,
  routine: Sparkles,
};

const categoryLabels = {
  observable: "Observable Signals",
  environmental: "Environmental Context",
  routine: "Routine & Concerns",
};

export default function Diagnostic() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [, setLocation] = useLocation();

  const currentQuestion = diagnosticQuestions[currentStep];
  const progress = ((currentStep + 1) / diagnosticQuestions.length) * 100;
  const CategoryIcon = categoryIcons[currentQuestion?.category || "observable"];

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
    dry: "Your skin tends to feel tight and may show flakiness. It benefits from rich, nourishing products that reinforce the moisture barrier.",
    oily: "Your skin produces more sebum than average, especially in the T-zone. Lightweight, non-comedogenic products work best.",
    combination: "You have multiple skin behaviors across different zones. This requires balancing hydration and oil control.",
    normal: "Your skin is well-balanced with minimal concerns. Focus on maintenance and prevention.",
    sensitive: "Your skin reacts easily to products and environmental changes. Gentle, barrier-supporting products are essential.",
  };

  const concernLabels: Record<string, string> = {
    acne: "Breakouts & Acne",
    aging: "Signs of Aging",
    hyperpigmentation: "Uneven Tone",
    dehydration: "Dehydration",
    redness: "Redness",
    texture: "Texture Concerns",
    dullness: "Dullness",
    pigmentation: "Dark Spots",
    hydration: "Moisture Needs",
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <div className="inline-flex p-4 rounded-full bg-primary/10">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl font-serif font-bold text-foreground">
                Your Skin Profile
              </h1>
              <p className="text-muted-foreground">
                Based on your responses, here's what we understand about your skin.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-primary" />
                  Skin Type Tendency
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-base px-4 py-2 capitalize">
                    {results.skinType}
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {skinTypeDescriptions[results.skinType]}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary" />
                  Barrier Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current estimate</span>
                    <span className="font-medium">{results.barrierHealth}%</span>
                  </div>
                  <Progress value={results.barrierHealth} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {results.barrierHealth >= 70
                    ? "Your barrier appears to be in good condition. Focus on maintenance."
                    : results.barrierHealth >= 40
                    ? "Your barrier may benefit from extra support. Consider gentle, nourishing products."
                    : "Your barrier seems compromised. Prioritize gentle care and barrier repair."}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-primary" />
                  Sensitivity Level
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Reactivity</span>
                    <span className="font-medium">{results.sensitivity}%</span>
                  </div>
                  <Progress value={results.sensitivity} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {results.sensitivity <= 30
                    ? "Your skin appears tolerant to most products."
                    : results.sensitivity <= 60
                    ? "You have moderate sensitivity. Patch test new products."
                    : "High sensitivity detected. Introduce new products very slowly."}
                </p>
              </CardContent>
            </Card>

            {results.concerns.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Key Concerns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {results.concerns.map((concern) => (
                      <Badge key={concern} variant="outline">
                        {concernLabels[concern] || concern}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/routine" className="flex-1">
                <Button className="w-full gap-2" data-testid="button-build-routine">
                  Build Your Routine
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/barrier" className="flex-1">
                <Button variant="outline" className="w-full gap-2" data-testid="button-learn-barrier">
                  Learn About Skin Barrier
                </Button>
              </Link>
            </div>

            <Button
              variant="ghost"
              onClick={() => {
                setShowResults(false);
                setCurrentStep(0);
                setAnswers({});
              }}
              className="w-full text-muted-foreground"
              data-testid="button-retake"
            >
              Retake Diagnostic
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-6">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Question {currentStep + 1} of {diagnosticQuestions.length}</span>
              <div className="flex items-center gap-2">
                <CategoryIcon className="w-4 h-4" />
                <span>{categoryLabels[currentQuestion.category]}</span>
              </div>
            </div>
            <Progress value={progress} className="h-1" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold leading-relaxed">
                    {currentQuestion.question}
                  </CardTitle>
                  {currentQuestion.description && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {currentQuestion.description}
                    </p>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full text-left p-4 rounded-md border transition-all ${
                        answers[currentQuestion.id] === option.value
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border hover:border-muted-foreground/30 hover:bg-muted/30"
                      }`}
                      data-testid={`option-${option.value}`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            answers[currentQuestion.id] === option.value
                              ? "border-primary bg-primary"
                              : "border-muted-foreground/30"
                          }`}
                        >
                          {answers[currentQuestion.id] === option.value && (
                            <Check className="w-3 h-3 text-primary-foreground" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{option.label}</p>
                          {option.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {option.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between pt-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
              data-testid="button-previous"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className="gap-2"
              data-testid="button-next"
            >
              {currentStep === diagnosticQuestions.length - 1 ? "See Results" : "Next"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
