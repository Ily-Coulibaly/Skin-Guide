import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X, AlertTriangle } from "lucide-react";

const marketingVsReality = [
  {
    claim: "Clinically proven or Dermatologist tested",
    reality: "These phrases have no standardized meaning. A product can be dermatologist tested even if the dermatologist concluded it does not work. Look for published studies with specific results.",
    verdict: "caution",
  },
  {
    claim: "Natural or Clean",
    reality: "There is no regulatory definition for natural or clean in skincare. Many effective ingredients are synthetic, and many natural ingredients can be irritating. Judge ingredients individually.",
    verdict: "caution",
  },
  {
    claim: "Hypoallergenic",
    reality: "No ingredient can guarantee zero allergic reactions for everyone. This term is unregulated. Always patch test if you have sensitive skin.",
    verdict: "caution",
  },
  {
    claim: "Non-comedogenic",
    reality: "While helpful, this is based on general testing and does not account for individual reactions. What clogs one person's pores may not affect another's.",
    verdict: "neutral",
  },
  {
    claim: "Fragrance-free",
    reality: "Generally trustworthy and important for sensitive skin. However, check for parfum or aroma which can sneak in as masking fragrances.",
    verdict: "good",
  },
  {
    claim: "Contains [Active] at [X]%",
    reality: "This is useful information. Knowing the concentration helps you assess efficacy. For example, Vitamin C is most effective at 10-20%, Niacinamide at 2-5%.",
    verdict: "good",
  },
];

const ingredientListRules = [
  {
    title: "Order Matters",
    description: "Ingredients are listed in descending order of concentration. The first 5-6 ingredients make up the majority of the product.",
  },
  {
    title: "The 1% Line",
    description: "Ingredients at less than 1% can be listed in any order. Look for preservatives (like phenoxyethanol) which are typically used at less than 1%.",
  },
  {
    title: "Active Concentration",
    description: "For actives to work, they need adequate concentration. A serum with Vitamin C listed 7th might not deliver results.",
  },
  {
    title: "Filler Recognition",
    description: "Water is almost always first. Then look for the base (glycerin, oils, emulsifiers). The interesting ingredients usually come after these.",
  },
];

const redFlags = [
  "Fragrance/parfum high on the ingredient list",
  "Essential oils high on the list (can be sensitizing)",
  "Denatured alcohol as a main ingredient in leave-on products",
  "Exaggerated claims (erases wrinkles, miracle cure)",
  "No ingredient list provided",
  "Price as the only indicator of quality",
];

const greenFlags = [
  "Transparent ingredient percentages",
  "Backed by published research",
  "pH disclosed for pH-dependent products",
  "Clear instructions for use and frequency",
  "Acknowledges limitations or who it is NOT for",
  "Reasonable claims based on ingredient science",
];

export default function Literacy() {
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
              Module G
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight">
              PRODUCT LITERACY
            </h1>
            <p className="text-muted-foreground font-light max-w-lg mx-auto">
              Learn to read beyond marketing claims. Understand what products can 
              realistically deliver and how to evaluate them objectively.
            </p>
          </div>

          <div className="space-y-8">
            <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground text-center">
              Marketing Claims vs. Reality
            </p>

            <Accordion type="single" collapsible className="space-y-0 divide-y divide-border border-y border-border">
              {marketingVsReality.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-0">
                  <AccordionTrigger className="py-5 hover:no-underline">
                    <div className="flex items-center gap-4 text-left">
                      {item.verdict === "good" ? (
                        <Check className="w-4 h-4 text-foreground flex-shrink-0" />
                      ) : item.verdict === "caution" ? (
                        <AlertTriangle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 border border-muted-foreground rounded-full flex-shrink-0" />
                      )}
                      <span className="font-light text-sm">{item.claim}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-8">
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">
                      {item.reality}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="space-y-8 border-t border-border pt-16">
            <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground text-center">
              Reading Ingredient Lists
            </p>

            <div className="grid gap-6">
              {ingredientListRules.map((rule, index) => (
                <motion.div
                  key={rule.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="border border-border p-6 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <p className="uppercase tracking-wide text-sm">{rule.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed pl-8">
                    {rule.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 border-t border-border pt-16">
            <div className="space-y-6">
              <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground">
                Red Flags
              </p>
              <div className="space-y-0 divide-y divide-border border-y border-border">
                {redFlags.map((flag, index) => (
                  <div key={index} className="py-4 flex items-start gap-3">
                    <X className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-light">{flag}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <p className="uppercase tracking-[0.15em] text-xs text-muted-foreground">
                Green Flags
              </p>
              <div className="space-y-0 divide-y divide-border border-y border-border">
                {greenFlags.map((flag, index) => (
                  <div key={index} className="py-4 flex items-start gap-3">
                    <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-light">{flag}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-border p-8 space-y-4 bg-muted/20">
            <p className="uppercase tracking-wide text-sm">The Bottom Line</p>
            <p className="font-light leading-relaxed">
              The best skincare is not always the most expensive or the most marketed. 
              It is the product that delivers the right ingredients, at the right concentration, 
              for your specific skin needs—and that you will use consistently.
            </p>
          </div>

          <div className="flex justify-between pt-8 border-t border-border">
            <Link href="/ingredients">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 uppercase tracking-[0.1em]" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Ingredients
              </button>
            </Link>
            <Link href="/philosophy">
              <Button className="btn-minimal rounded-none" data-testid="button-next-philosophy">
                Final Word
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
