import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Eye,
  List,
  Percent,
  Package,
  Lightbulb
} from "lucide-react";

const marketingVsReality = [
  {
    claim: '"Clinically proven" or "Dermatologist tested"',
    reality: "These phrases have no standardized meaning. A product can be 'dermatologist tested' even if the dermatologist concluded it doesn't work. Look for published studies with specific results.",
    verdict: "caution",
  },
  {
    claim: '"Natural" or "Clean"',
    reality: "There's no regulatory definition for 'natural' or 'clean' in skincare. Many effective ingredients are synthetic, and many 'natural' ingredients can be irritating. Judge ingredients individually.",
    verdict: "caution",
  },
  {
    claim: '"Hypoallergenic"',
    reality: "No ingredient can guarantee zero allergic reactions for everyone. This term is unregulated. Always patch test if you have sensitive skin.",
    verdict: "caution",
  },
  {
    claim: '"Non-comedogenic"',
    reality: "While helpful, this is based on general testing and doesn't account for individual reactions. What clogs one person's pores may not affect another's.",
    verdict: "neutral",
  },
  {
    claim: '"Fragrance-free"',
    reality: "Generally trustworthy and important for sensitive skin. However, check for 'parfum' or 'aroma' which can sneak in as masking fragrances.",
    verdict: "good",
  },
  {
    claim: '"Contains [Active] at [X]%"',
    reality: "This is useful information! Knowing the concentration helps you assess efficacy. For example, Vitamin C is most effective at 10-20%, Niacinamide at 2-5%.",
    verdict: "good",
  },
];

const ingredientListRules = [
  {
    title: "Order Matters",
    icon: List,
    description: "Ingredients are listed in descending order of concentration. The first 5-6 ingredients make up the majority of the product. If an active is near the bottom, there's likely very little of it.",
  },
  {
    title: "The 1% Line",
    icon: Percent,
    description: "Ingredients at less than 1% can be listed in any order. Look for preservatives (like phenoxyethanol) which are typically used at less than 1% - anything after them is present in tiny amounts.",
  },
  {
    title: "Active Concentration",
    icon: Eye,
    description: "For actives to work, they need adequate concentration. A serum with Vitamin C listed 7th might not deliver results, while one listing it 2nd or 3rd likely will.",
  },
  {
    title: "Filler Recognition",
    icon: Package,
    description: "Water is almost always first. Then look for the 'base' (glycerin, oils, emulsifiers). The interesting ingredients usually come after these necessary fillers.",
  },
];

const redFlags = [
  "Fragrance/parfum high on the ingredient list (especially for sensitive skin)",
  "Essential oils high on the list (can be sensitizing)",
  "Denatured alcohol (alcohol denat.) as a main ingredient in leave-on products",
  "Exaggerated claims ('erases wrinkles,' 'miracle cure,' 'works instantly')",
  "No ingredient list provided",
  "Price as the only indicator of quality",
];

const greenFlags = [
  "Transparent ingredient percentages",
  "Backed by published research (with citations)",
  "pH disclosed for pH-dependent products (Vitamin C, acids)",
  "Clear instructions for use and frequency",
  "Acknowledges limitations or who it's NOT for",
  "Reasonable claims based on ingredient science",
];

const unnecessaryProducts = [
  {
    product: "Eye Cream (usually)",
    reason: "Most eye creams are just repackaged face moisturizers at higher prices. Unless it contains specific eye-area actives at proper concentrations, your regular moisturizer works fine.",
  },
  {
    product: "Toners (often)",
    reason: "Modern cleansers are pH-balanced, making 'pH-balancing' toners obsolete. Hydrating toners can be useful, but aren't essential if you have a good moisturizer.",
  },
  {
    product: "Expensive Cleansers",
    reason: "Cleansers wash off immediately. Fancy ingredients don't have time to work. A gentle, pH-balanced drugstore cleanser is often just as good.",
  },
  {
    product: "Physical Exfoliant Scrubs",
    reason: "Most are too harsh and can cause micro-tears. Chemical exfoliants (AHAs/BHAs) are gentler and more effective for most people.",
  },
  {
    product: "Pore Minimizers",
    reason: "Pore size is largely genetic. Products can temporarily make pores appear smaller, but can't permanently change their size. Focus on keeping them clean instead.",
  },
];

export default function Literacy() {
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
            <div className="inline-flex p-4 rounded-full bg-teal-100 dark:bg-teal-950/30">
              <BookOpen className="w-8 h-8 text-teal-600 dark:text-teal-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Product Literacy
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Learn to see beyond marketing claims and evaluate products for yourself. 
              The goal is to make you independent—not dependent on any brand or product.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Eye className="w-5 h-5 text-primary" />
                Reading Beyond Marketing Claims
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketingVsReality.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-md border border-border/50 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-medium text-foreground">{item.claim}</h4>
                      {item.verdict === "good" && (
                        <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Helpful
                        </Badge>
                      )}
                      {item.verdict === "caution" && (
                        <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 flex-shrink-0">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Caution
                        </Badge>
                      )}
                      {item.verdict === "neutral" && (
                        <Badge variant="secondary" className="flex-shrink-0">
                          Neutral
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.reality}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <List className="w-5 h-5 text-primary" />
                How to Read an Ingredient List
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {ingredientListRules.map((rule) => (
                  <div
                    key={rule.title}
                    className="p-4 rounded-md bg-muted/30 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <rule.icon className="w-5 h-5 text-primary" />
                      <h4 className="font-medium">{rule.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{rule.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-red-200 dark:border-red-900/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-red-600 dark:text-red-400">
                  <XCircle className="w-5 h-5" />
                  Red Flags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {redFlags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-red-500 mt-1">
                        <XCircle className="w-3 h-3" />
                      </span>
                      <span className="text-muted-foreground">{flag}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 dark:border-emerald-900/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  Green Flags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {greenFlags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-emerald-500 mt-1">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                      <span className="text-muted-foreground">{flag}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="w-5 h-5 text-primary" />
                Products That May Be Unnecessary
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Less can be more. These products are often marketed as essential but may not be worth the investment.
              </p>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {unnecessaryProducts.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left" data-testid={`accordion-${index}`}>
                      {item.product}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-muted-foreground">{item.reason}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20 border-teal-200 dark:border-teal-800/30">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-teal-100 dark:bg-teal-900/30">
                  <BookOpen className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">The Ultimate Goal</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Product literacy makes you independent.</strong>{" "}
                    You don't need to follow influencer recommendations or fall for marketing. 
                    When you understand ingredients and formulations, you can evaluate any product 
                    yourself—and often realize that simpler, cheaper options work just as well.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4">
            <Link href="/ingredients">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Ingredient Intelligence
              </Button>
            </Link>
            <Link href="/philosophy">
              <Button className="gap-2" data-testid="button-next-philosophy">
                Final Philosophy
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
