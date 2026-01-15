import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  FlaskConical, 
  Search, 
  AlertTriangle,
  CheckCircle2,
  Info,
  Sparkles,
  Shield,
  X,
  Loader2
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Ingredient, SkinType, SkinConcern } from "@shared/schema";

const categoryColors: Record<string, string> = {
  Humectant: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Active: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Antioxidant: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Exfoliant: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  "Barrier Repair": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  Emollient: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Soothing: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
  Antibacterial: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
};

const irritationColors = {
  low: "text-emerald-600 dark:text-emerald-400",
  medium: "text-amber-600 dark:text-amber-400",
  high: "text-red-600 dark:text-red-400",
};

interface AnalysisResult {
  found: Ingredient[];
  notFound: string[];
  barrierScore: number;
  concerns: string[];
  totalAnalyzed: number;
}

export default function Ingredients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [ingredientList, setIngredientList] = useState("");

  const { data: ingredients = [], isLoading: isLoadingIngredients } = useQuery<Ingredient[]>({
    queryKey: ["/api/ingredients"],
  });

  const analyzeMutation = useMutation({
    mutationFn: async (ingredientList: string) => {
      const res = await apiRequest("POST", "/api/analyze-ingredients", { ingredientList });
      return res.json() as Promise<AnalysisResult>;
    },
  });

  const filteredIngredients = ingredients.filter(
    (ing) =>
      ing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ing.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ing.function.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAnalyze = () => {
    if (ingredientList.trim()) {
      analyzeMutation.mutate(ingredientList);
    }
  };

  const skinTypeLabels: Record<SkinType, string> = {
    dry: "Dry",
    oily: "Oily",
    combination: "Combination",
    normal: "Normal",
    sensitive: "Sensitive",
  };

  const concernLabels: Record<SkinConcern, string> = {
    acne: "Acne",
    aging: "Aging",
    hyperpigmentation: "Hyperpigmentation",
    dehydration: "Dehydration",
    redness: "Redness",
    texture: "Texture",
    dullness: "Dullness",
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
            <div className="inline-flex p-4 rounded-full bg-rose-100 dark:bg-rose-950/30">
              <FlaskConical className="w-8 h-8 text-rose-600 dark:text-rose-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Ingredient Intelligence
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              There are no "good" or "bad" ingredients—only contextual usefulness. 
              Understand what ingredients do and who they're best for.
            </p>
          </div>

          <Tabs defaultValue="explore">
            <TabsList className="w-full grid grid-cols-2 mb-6">
              <TabsTrigger value="explore" className="gap-2" data-testid="tab-explore">
                <Search className="w-4 h-4" />
                Explore Ingredients
              </TabsTrigger>
              <TabsTrigger value="analyze" className="gap-2" data-testid="tab-analyze">
                <FlaskConical className="w-4 h-4" />
                Analyze a Product
              </TabsTrigger>
            </TabsList>

            <TabsContent value="explore" className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search ingredients by name, category, or function..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>

              {isLoadingIngredients ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-5 w-48" />
                            <Skeleton className="h-4 w-32" />
                          </div>
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid gap-3">
                  {filteredIngredients.map((ingredient) => (
                    <Card
                      key={ingredient.id}
                      className={`cursor-pointer transition-all hover-elevate ${
                        selectedIngredient?.id === ingredient.id
                          ? "ring-2 ring-primary"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedIngredient(
                          selectedIngredient?.id === ingredient.id ? null : ingredient
                        )
                      }
                      data-testid={`ingredient-${ingredient.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-medium text-foreground">{ingredient.name}</h3>
                              <Badge className={categoryColors[ingredient.category] || "bg-muted"}>
                                {ingredient.category}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {ingredient.function}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {ingredient.barrierFriendly && (
                              <Shield className="w-4 h-4 text-emerald-500" />
                            )}
                            <span className={`text-xs font-medium ${irritationColors[ingredient.irritationPotential]}`}>
                              {ingredient.irritationPotential === "low"
                                ? "Gentle"
                                : ingredient.irritationPotential === "medium"
                                ? "Moderate"
                                : "Potent"}
                            </span>
                          </div>
                        </div>

                        <AnimatePresence>
                          {selectedIngredient?.id === ingredient.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-4 mt-4 border-t border-border/50 space-y-4">
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {ingredient.description}
                                </p>

                                <div className="grid sm:grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-2">Best For</p>
                                    <div className="flex flex-wrap gap-1">
                                      {ingredient.bestFor.map((type) => (
                                        <Badge key={type} variant="outline" className="text-xs">
                                          {skinTypeLabels[type]}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-2">Targets</p>
                                    <div className="flex flex-wrap gap-1">
                                      {ingredient.concerns.map((concern) => (
                                        <Badge key={concern} variant="secondary" className="text-xs">
                                          {concernLabels[concern]}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {ingredient.caution && (
                                  <div className="flex items-start gap-2 p-3 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                                    <p className="text-sm text-amber-800 dark:text-amber-200">
                                      {ingredient.caution}
                                    </p>
                                  </div>
                                )}

                                <div className="flex items-center gap-4 text-sm">
                                  <div className="flex items-center gap-1">
                                    {ingredient.barrierFriendly ? (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    ) : (
                                      <Info className="w-4 h-4 text-amber-500" />
                                    )}
                                    <span className="text-muted-foreground">
                                      {ingredient.barrierFriendly
                                        ? "Barrier-friendly"
                                        : "May stress barrier if overused"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {!isLoadingIngredients && filteredIngredients.length === 0 && (
                <div className="text-center py-12">
                  <FlaskConical className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">No ingredients found matching your search.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="analyze" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Paste Ingredient List</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Copy and paste an ingredient list from a product. Separate ingredients with commas or new lines.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="e.g., Water, Glycerin, Niacinamide, Hyaluronic Acid, Ceramides..."
                    value={ingredientList}
                    onChange={(e) => setIngredientList(e.target.value)}
                    className="min-h-[120px]"
                    data-testid="textarea-ingredients"
                  />
                  <Button 
                    onClick={handleAnalyze} 
                    className="w-full gap-2" 
                    disabled={analyzeMutation.isPending || !ingredientList.trim()}
                    data-testid="button-analyze"
                  >
                    {analyzeMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Analyze Ingredients
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <AnimatePresence>
                {analyzeMutation.data && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Shield className="w-5 h-5 text-primary" />
                          Analysis Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Barrier Friendliness Score</span>
                            <span className="text-sm font-bold">{analyzeMutation.data.barrierScore}%</span>
                          </div>
                          <Progress value={analyzeMutation.data.barrierScore} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-2">
                            {analyzeMutation.data.barrierScore >= 70
                              ? "This product appears barrier-friendly"
                              : analyzeMutation.data.barrierScore >= 40
                              ? "Mixed barrier impact - use with caution if sensitized"
                              : "Contains several potentially irritating ingredients"}
                          </p>
                        </div>

                        {analyzeMutation.data.concerns.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-amber-500" />
                              Potential Concerns
                            </p>
                            <div className="space-y-2">
                              {analyzeMutation.data.concerns.map((concern, i) => (
                                <div
                                  key={i}
                                  className="text-sm text-muted-foreground p-2 rounded-md bg-amber-50 dark:bg-amber-950/20"
                                >
                                  {concern}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <p className="text-sm font-medium mb-3">
                            Recognized Ingredients ({analyzeMutation.data.found.length})
                          </p>
                          <div className="space-y-2">
                            {analyzeMutation.data.found.map((ing) => (
                              <div
                                key={ing.id}
                                className="flex items-center justify-between p-2 rounded-md bg-muted/30"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm">{ing.name}</span>
                                  <Badge className={`text-xs ${categoryColors[ing.category]}`}>
                                    {ing.function}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  {ing.barrierFriendly && (
                                    <Shield className="w-3 h-3 text-emerald-500" />
                                  )}
                                  <span className={`text-xs ${irritationColors[ing.irritationPotential]}`}>
                                    {ing.irritationPotential}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {analyzeMutation.data.notFound.length > 0 && (
                          <div>
                            <p className="text-sm font-medium mb-2 text-muted-foreground">
                              Not in Database ({analyzeMutation.data.notFound.length})
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {analyzeMutation.data.notFound.slice(0, 10).map((item, i) => (
                                <Badge key={i} variant="outline" className="text-xs">
                                  {item}
                                </Badge>
                              ))}
                              {analyzeMutation.data.notFound.length > 10 && (
                                <Badge variant="outline" className="text-xs">
                                  +{analyzeMutation.data.notFound.length - 10} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Button
                      variant="ghost"
                      onClick={() => {
                        analyzeMutation.reset();
                        setIngredientList("");
                      }}
                      className="w-full gap-2"
                      data-testid="button-clear"
                    >
                      <X className="w-4 h-4" />
                      Clear Analysis
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {analyzeMutation.isError && (
                <Card className="border-destructive">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      <div>
                        <p className="font-medium text-destructive">Analysis Failed</p>
                        <p className="text-sm text-muted-foreground">
                          There was an error analyzing your ingredients. Please try again.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>

          <div className="flex justify-between pt-4">
            <Link href="/routine">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Routine Builder
              </Button>
            </Link>
            <Link href="/literacy">
              <Button className="gap-2" data-testid="button-next-literacy">
                Product Literacy
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
