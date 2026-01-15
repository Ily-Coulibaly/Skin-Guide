import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { skinLayerInfo } from "@/lib/skinData";

export default function HowSkinWorks() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);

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
              Module A
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">
              HOW YOUR SKIN WORKS
            </h1>
            <p className="text-muted-foreground font-light max-w-lg mx-auto">
              Your skin is a dynamic, adaptive organ. Understanding its layers 
              and functions helps you make better decisions about how to care for it.
            </p>
          </div>

          <div className="space-y-8">
            <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground text-center">
              The Three Layers
            </p>

            <div className="relative border border-border overflow-hidden">
              {skinLayerInfo.map((layer, index) => (
                <div key={layer.id}>
                  <button
                    onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                    className={`w-full text-left p-6 transition-colors border-b border-border last:border-b-0 ${
                      selectedLayer === layer.id ? "bg-muted/30" : "hover:bg-muted/20"
                    }`}
                    style={{
                      minHeight: index === 0 ? "80px" : index === 1 ? "120px" : "100px",
                    }}
                    data-testid={`layer-${layer.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="uppercase tracking-wide text-sm">{layer.name}</p>
                        <p className="text-xs text-muted-foreground mt-1 font-light line-clamp-1">{layer.description.split('.')[0]}</p>
                      </div>
                      {selectedLayer === layer.id ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {selectedLayer === layer.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 space-y-6 bg-muted/10">
                          <div className="pt-4">
                            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Description</p>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed">
                              {layer.description}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Key Functions</p>
                            <div className="flex flex-wrap gap-2">
                              {layer.functions.map((fn) => (
                                <span key={fn} className="text-xs border border-border px-3 py-1">
                                  {fn}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">What Happens When...</p>
                            <div className="space-y-3">
                              <div className="border-l-2 border-border pl-4">
                                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Over-cleansing</p>
                                <p className="text-sm font-light">{layer.effects.overCleanse}</p>
                              </div>
                              <div className="border-l-2 border-border pl-4">
                                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Under-moisturizing</p>
                                <p className="text-sm font-light">{layer.effects.underMoisturize}</p>
                              </div>
                              <div className="border-l-2 border-border pl-4">
                                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Barrier Disruption</p>
                                <p className="text-sm font-light">{layer.effects.barrierDisrupt}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 border-t border-border pt-16">
            <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground text-center">
              Key Concepts
            </p>

            <div className="grid gap-6">
              <div className="border border-border p-6 space-y-3">
                <p className="uppercase tracking-wide text-sm">Skin Turnover</p>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  Your skin completely renews itself every 28-40 days. New cells form at the bottom 
                  of the epidermis and gradually move up, eventually shedding at the surface. This 
                  is why skincare results take time—you are waiting for new, improved cells to reach the surface.
                </p>
              </div>

              <div className="border border-border p-6 space-y-3">
                <p className="uppercase tracking-wide text-sm">The Acid Mantle</p>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  A thin, slightly acidic film (pH 4.5-5.5) on your skin's surface made of sebum and sweat. 
                  It protects against bacteria and maintains moisture. Harsh cleansers can disrupt this 
                  protective layer, which is why gentle, pH-balanced products matter.
                </p>
              </div>

              <div className="border border-border p-6 space-y-3">
                <p className="uppercase tracking-wide text-sm">Transepidermal Water Loss (TEWL)</p>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  Water naturally evaporates from your skin throughout the day. When the barrier is 
                  compromised, TEWL increases, leading to dehydration. Humectants attract water, 
                  while occlusives seal it in—most effective routines use both.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-8 border-t border-border">
            <Link href="/">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 uppercase tracking-[0.1em]" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Home
              </button>
            </Link>
            <Link href="/barrier">
              <Button className="btn-minimal rounded-none" data-testid="button-next-barrier">
                The Skin Barrier
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
