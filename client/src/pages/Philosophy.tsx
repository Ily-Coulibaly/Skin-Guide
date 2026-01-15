import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Leaf, Clock, Brain, Sparkles } from "lucide-react";

const principles = [
  {
    icon: Heart,
    title: "Your skin is not a problem to fix",
    description: "It's an ecosystem to support. Shift from fighting your skin to working with it. This changes everything—from how you choose products to how you handle setbacks.",
    color: "text-rose-500",
    bgColor: "bg-rose-100 dark:bg-rose-900/30",
  },
  {
    icon: Clock,
    title: "Consistency beats intensity",
    description: "A simple routine done daily will always outperform a complex routine done sporadically. The most effective skincare is the kind you'll actually do.",
    color: "text-amber-500",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    icon: Brain,
    title: "Understanding beats accumulation",
    description: "Ten products you don't understand are less valuable than three you know deeply. Knowledge of what your skin needs is more powerful than any product.",
    color: "text-violet-500",
    bgColor: "bg-violet-100 dark:bg-violet-900/30",
  },
  {
    icon: Leaf,
    title: "Less is often more",
    description: "Many skin issues come from doing too much, not too little. A stripped routine often reveals what your skin actually needs versus what marketing told you it needs.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
  },
];

const reframes = [
  {
    from: "I need to fix my skin",
    to: "I want to support my skin's natural function",
  },
  {
    from: "This product will solve my problems",
    to: "This product may help if I use it consistently and appropriately",
  },
  {
    from: "I have bad skin",
    to: "My skin is responding to something—what might it be?",
  },
  {
    from: "I need more products",
    to: "Do I need more, or do I need to use what I have better?",
  },
  {
    from: "Why isn't this working faster?",
    to: "Skin cycles every 28+ days. Am I giving this enough time?",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function Philosophy() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-3xl mx-auto px-6">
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
          className="space-y-12"
        >
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex p-5 rounded-full bg-gradient-to-br from-rose-100 to-amber-100 dark:from-rose-950/30 dark:to-amber-950/30"
            >
              <Sparkles className="w-10 h-10 text-rose-500" />
            </motion.div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground leading-tight">
              A Final Word on
              <span className="block text-primary">Skin Intelligence</span>
            </h1>
          </div>

          <div className="prose prose-lg dark:prose-invert mx-auto">
            <p className="text-xl text-muted-foreground leading-relaxed text-center">
              You've explored how skin works, understood your barrier, learned about ingredients, 
              and gained the tools to build intelligent routines. But the most important lesson 
              isn't about any product or ingredient.
            </p>
          </div>

          <div className="space-y-6">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-full ${principle.bgColor} flex-shrink-0`}>
                        <principle.icon className={`w-6 h-6 ${principle.color}`} />
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-xl text-foreground mb-2">
                          {principle.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <h3 className="font-serif font-semibold text-xl text-foreground mb-6 text-center">
                Reframing Your Thinking
              </h3>
              <div className="space-y-4">
                {reframes.map((reframe, index) => (
                  <div
                    key={index}
                    className="grid md:grid-cols-2 gap-3 p-4 rounded-md bg-background"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-red-400 text-xs font-medium uppercase tracking-wide">Instead of</span>
                      <p className="text-sm text-muted-foreground italic">"{reframe.from}"</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 text-xs font-medium uppercase tracking-wide">Try</span>
                      <p className="text-sm text-foreground">"{reframe.to}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center py-8 space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed">
                "Skincare becomes quieter.<br />
                Smarter.<br />
                <span className="text-primary">Intentional.</span>"
              </p>
            </motion.div>
          </div>

          <Card className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/20 dark:via-teal-950/20 dark:to-cyan-950/20 border-emerald-200 dark:border-emerald-800/30">
            <CardContent className="py-8 text-center space-y-4">
              <p className="text-lg text-foreground font-medium">
                Thank you for taking the time to truly understand your skin.
              </p>
              <p className="text-muted-foreground">
                This guide will continue to adapt as you do. Return whenever you need 
                a reminder, a reference, or a reset.
              </p>
              <p className="text-sm text-muted-foreground italic pt-4">
                — The Skin Intelligence System
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/diagnostic">
              <Button size="lg" className="w-full sm:w-auto gap-2" data-testid="button-retake-diagnostic">
                Retake Skin Diagnostic
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2" data-testid="button-explore-more">
                Explore More Modules
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
