import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Search, AlertTriangle, Check, Loader2, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Ingredient, SkinType, SkinConcern } from "@shared/schema";

interface AnalysisResult {
  found: Ingredient[];
  notFound: string[];
  barrierScore: number;
  concerns: string[];
  totalAnalyzed: number;
}

const skinTypeLabels: Record<SkinType, string> = {
  dry: "Dry", oily: "Oily", combination: "Combination", normal: "Normal", sensitive: "Sensitive"
};

const concernLabels: Record<SkinConcern, string> = {
  acne: "Acne", aging: "Aging", hyperpigmentation: "Hyperpigmentation", dehydration: "Dehydration",
  redness: "Redness", texture: "Texture", dullness: "Dullness"
};

export default function Ingredients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [ingredientList, setIngredientList] = useState("");

  const { data: ingredients = [], isLoading } = useQuery<Ingredient[]>({
    queryKey: ["/api/ingredients"],
  });

  const analyzeMutation = useMutation({
    mutationFn: async (list: string) => {
      const res = await apiRequest("POST", "/api/analyze-ingredients", { ingredientList: list });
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
              Module F
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">
              INGREDIENT INTELLIGENCE
            </h1>
            <p className="text-muted-foreground font-light max-w-lg mx-auto">
              There are no good or bad ingredients—only contextual usefulness. 
              Understand what ingredients do and who they are best for.
            </p>
          </div>

          <Tabs defaultValue="explore">
            <TabsList className="w-full grid grid-cols-2 bg-transparent border-b border-border rounded-none h-auto p-0">
              <TabsTrigger 
                value="explore"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
                data-testid="tab-explore"
              >
                Explore
              </TabsTrigger>
              <TabsTrigger 
                value="analyze"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent py-4 uppercase tracking-[0.1em] text-xs"
                data-testid="tab-analyze"
              >
                Analyze Product
              </TabsTrigger>
            </TabsList>

            <TabsContent value="explore" className="pt-8 space-y-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, category, or function..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-11 rounded-none border-border"
                  data-testid="input-search"
                />
              </div>

              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="border border-border p-5">
                      <Skeleton className="h-5 w-48 mb-2" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-0 divide-y divide-border border-y border-border">
                  {filteredIngredients.map((ingredient) => (
                    <div key={ingredient.id}>
                      <button
                        onClick={() => setSelectedIngredient(selectedIngredient?.id === ingredient.id ? null : ingredient)}
                        className={`w-full text-left p-5 transition-colors hover:bg-muted/30 ${
                          selectedIngredient?.id === ingredient.id ? "bg-muted/30" : ""
                        }`}
                        data-testid={`ingredient-${ingredient.id}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="font-light">{ingredient.name}</span>
                              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                                {ingredient.category}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground font-light mt-1">
                              {ingredient.function}
                            </p>
                          </div>
                          <span className={`text-xs uppercase tracking-wide ${
                            ingredient.irritationPotential === "low" ? "text-foreground" :
                            ingredient.irritationPotential === "medium" ? "text-muted-foreground" : "text-muted-foreground"
                          }`}>
                            {ingredient.irritationPotential === "low" ? "Gentle" :
                             ingredient.irritationPotential === "medium" ? "Moderate" : "Potent"}
                          </span>
                        </div>
                      </button>

                      <AnimatePresence>
                        {selectedIngredient?.id === ingredient.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 space-y-6 border-t border-border/50 pt-5">
                              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                                {ingredient.description}
                              </p>

                              <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Best For</p>
                                  <div className="flex flex-wrap gap-2">
                                    {ingredient.bestFor.map((type) => (
                                      <span key={type} className="text-xs border border-border px-3 py-1">
                                        {skinTypeLabels[type]}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Targets</p>
                                  <div className="flex flex-wrap gap-2">
                                    {ingredient.concerns.map((concern) => (
                                      <span key={concern} className="text-xs border border-border px-3 py-1">
                                        {concernLabels[concern]}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {ingredient.caution && (
                                <div className="flex items-start gap-3 p-4 border border-border bg-muted/20">
                                  <AlertTriangle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                                  <p className="text-sm text-muted-foreground font-light">{ingredient.caution}</p>
                                </div>
                              )}

                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                {ingredient.barrierFriendly ? (
                                  <>
                                    <Check className="w-4 h-4" />
                                    <span className="font-light">Barrier-friendly</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertTriangle className="w-4 h-4" />
                                    <span className="font-light">May stress barrier if overused</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}

              {!isLoading && filteredIngredients.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground font-light">No ingredients found matching your search.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="analyze" className="pt-8 space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Paste Ingredient List</p>
                <Textarea
                  placeholder="Water, Glycerin, Niacinamide, Hyaluronic Acid, Ceramides..."
                  value={ingredientList}
                  onChange={(e) => setIngredientList(e.target.value)}
                  className="min-h-[120px] rounded-none border-border font-light"
                  data-testid="textarea-ingredients"
                />
                <p className="text-xs text-muted-foreground font-light">
                  Copy and paste an ingredient list from a product. Separate with commas or new lines.
                </p>
                <Button 
                  onClick={handleAnalyze} 
                  className="w-full btn-minimal rounded-none py-6" 
                  disabled={analyzeMutation.isPending || !ingredientList.trim()}
                  data-testid="button-analyze"
                >
                  {analyzeMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Ingredients"
                  )}
                </Button>
              </div>

              <AnimatePresence>
                {analyzeMutation.data && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 border-t border-border pt-8"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wide text-muted-foreground">Barrier Friendliness</span>
                        <span className="text-sm font-light">{analyzeMutation.data.barrierScore}%</span>
                      </div>
                      <Progress value={analyzeMutation.data.barrierScore} className="h-1" />
                      <p className="text-xs text-muted-foreground font-light">
                        {analyzeMutation.data.barrierScore >= 70
                          ? "This product appears barrier-friendly"
                          : analyzeMutation.data.barrierScore >= 40
                          ? "Mixed barrier impact - use with caution if sensitized"
                          : "Contains several potentially irritating ingredients"}
                      </p>
                    </div>

                    {analyzeMutation.data.concerns.length > 0 && (
                      <div className="space-y-3">
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">Potential Concerns</p>
                        <div className="space-y-2">
                          {analyzeMutation.data.concerns.map((concern, i) => (
                            <div key={i} className="text-sm text-muted-foreground font-light p-3 border border-border">
                              {concern}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        Recognized ({analyzeMutation.data.found.length})
                      </p>
                      <div className="divide-y divide-border border-y border-border">
                        {analyzeMutation.data.found.map((ing) => (
                          <div key={ing.id} className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-light">{ing.name}</span>
                              <span className="text-xs text-muted-foreground">{ing.function}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">{ing.irritationPotential}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {analyzeMutation.data.notFound.length > 0 && (
                      <div className="space-y-3">
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">
                          Not in Database ({analyzeMutation.data.notFound.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {analyzeMutation.data.notFound.slice(0, 10).map((item, i) => (
                            <span key={i} className="text-xs border border-border px-3 py-1">
                              {item}
                            </span>
                          ))}
                          {analyzeMutation.data.notFound.length > 10 && (
                            <span className="text-xs border border-border px-3 py-1">
                              +{analyzeMutation.data.notFound.length - 10} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => {
                        analyzeMutation.reset();
                        setIngredientList("");
                      }}
                      className="w-full text-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors py-4"
                      data-testid="button-clear"
                    >
                      Clear Analysis
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {analyzeMutation.isError && (
                <div className="border border-border p-4 flex items-start gap-3">
                  <X className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-light">Analysis Failed</p>
                    <p className="text-xs text-muted-foreground">Please try again.</p>
                  </div>
                </div>
              )}

              <p className="text-xs text-muted-foreground font-light text-center pt-4">
                Educational only. Not medical advice.
              </p>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between pt-8 border-t border-border">
            <Link href="/routine">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 uppercase tracking-[0.1em]" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Routines
              </button>
            </Link>
            <Link href="/literacy">
              <Button className="btn-minimal rounded-none" data-testid="button-next-literacy">
                Product Literacy
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
