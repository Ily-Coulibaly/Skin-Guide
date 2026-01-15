import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Layers, AlertTriangle, Droplets, Wind, Flame } from "lucide-react";
import { skinLayerInfo } from "@/lib/skinData";

const effectScenarios = [
  {
    id: "overCleanse",
    label: "Over-Cleansing",
    icon: Wind,
    description: "What happens when you strip your skin",
    color: "text-orange-500",
  },
  {
    id: "underMoisturize",
    label: "Under-Moisturizing",
    icon: Droplets,
    description: "The effects of inadequate hydration",
    color: "text-blue-500",
  },
  {
    id: "barrierDisrupt",
    label: "Barrier Disruption",
    icon: Flame,
    description: "When your protective layer is compromised",
    color: "text-red-500",
  },
];

const layerColors = {
  epidermis: "from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30",
  dermis: "from-rose-100 to-rose-200 dark:from-rose-900/30 dark:to-rose-800/30",
  hypodermis: "from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30",
};

export default function HowSkinWorks() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);

  const selectedLayerInfo = skinLayerInfo.find((l) => l.id === selectedLayer);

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
            <div className="inline-flex p-4 rounded-full bg-sky-100 dark:bg-sky-950/30">
              <Layers className="w-8 h-8 text-sky-600 dark:text-sky-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              How Your Skin Works
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your skin is a dynamic, adaptive organ. Understanding its layers and functions 
              helps you make better decisions about how to care for it.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interactive Skin Layers</CardTitle>
              <p className="text-sm text-muted-foreground">
                Tap on each layer to learn more about its structure and function
              </p>
            </CardHeader>
            <CardContent>
              <div className="relative w-full max-w-md mx-auto">
                {skinLayerInfo.map((layer, index) => (
                  <motion.button
                    key={layer.id}
                    onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                    className={`w-full relative overflow-hidden transition-all ${
                      selectedLayer === layer.id
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : ""
                    }`}
                    style={{
                      height: index === 0 ? "60px" : index === 1 ? "100px" : "80px",
                      borderRadius:
                        index === 0
                          ? "16px 16px 0 0"
                          : index === 2
                          ? "0 0 16px 16px"
                          : "0",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`layer-${layer.id}`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${layerColors[layer.id as keyof typeof layerColors]}`}
                    />
                    <div className="relative z-10 h-full flex items-center justify-between px-6">
                      <span className="font-medium text-foreground">{layer.name}</span>
                      <ArrowRight className={`w-4 h-4 text-muted-foreground transition-transform ${selectedLayer === layer.id ? "rotate-90" : ""}`} />
                    </div>
                    {index < 2 && (
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-border/50" />
                    )}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {selectedLayerInfo && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 overflow-hidden"
                  >
                    <Card className="bg-muted/30">
                      <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-lg">{selectedLayerInfo.name}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {selectedLayerInfo.description}
                        </p>
                        <div>
                          <h4 className="text-sm font-medium mb-2">Key Functions:</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedLayerInfo.functions.map((func) => (
                              <Badge key={func} variant="secondary">
                                {func}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Cause and Effect
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                See how common skincare mistakes affect each layer of your skin
              </p>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overCleanse" className="w-full">
                <TabsList className="w-full grid grid-cols-3 mb-6">
                  {effectScenarios.map((scenario) => (
                    <TabsTrigger
                      key={scenario.id}
                      value={scenario.id}
                      className="text-xs sm:text-sm gap-1 sm:gap-2"
                      data-testid={`tab-${scenario.id}`}
                    >
                      <scenario.icon className={`w-4 h-4 ${scenario.color}`} />
                      <span className="hidden sm:inline">{scenario.label}</span>
                      <span className="sm:hidden">{scenario.label.split("-")[0]}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>

                {effectScenarios.map((scenario) => (
                  <TabsContent key={scenario.id} value={scenario.id} className="space-y-4">
                    <p className="text-sm text-muted-foreground mb-4">
                      {scenario.description}
                    </p>
                    {skinLayerInfo.map((layer) => (
                      <div
                        key={layer.id}
                        className="p-4 rounded-md bg-muted/30 border border-border/50"
                      >
                        <h4 className="font-medium text-sm mb-2">{layer.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {layer.effects[scenario.id as keyof typeof layer.effects]}
                        </p>
                      </div>
                    ))}
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-emerald-200 dark:border-emerald-800/30">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                  <Layers className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Key Insight</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Skin is adaptive, not static.</strong>{" "}
                    Your skin responds to everything—environment, stress, products, and time. 
                    The goal isn't perfection, but understanding and supporting its natural processes.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4">
            <Link href="/">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Home
              </Button>
            </Link>
            <Link href="/barrier">
              <Button className="gap-2" data-testid="button-next-barrier">
                The Skin Barrier
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
