import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Your skin is not a problem to fix",
    description: "It is an ecosystem to support. Shift from fighting your skin to working with it. This changes everything—from how you choose products to how you handle setbacks.",
  },
  {
    number: "02",
    title: "Consistency beats intensity",
    description: "A simple routine done daily will always outperform a complex routine done sporadically. The most effective skincare is the kind you will actually do.",
  },
  {
    number: "03",
    title: "Understanding beats accumulation",
    description: "Ten products you do not understand are less valuable than three you know deeply. Knowledge of what your skin needs is more powerful than any product.",
  },
  {
    number: "04",
    title: "Less is often more",
    description: "Many skin issues come from doing too much, not too little. A stripped routine often reveals what your skin actually needs versus what marketing told you it needs.",
  },
];

const reframes = [
  { from: "I need to fix my skin", to: "I want to support my skin's natural function" },
  { from: "This product will solve my problems", to: "This product may help if I use it consistently" },
  { from: "I have bad skin", to: "My skin is responding to something—what might it be?" },
  { from: "I need more products", to: "Do I need more, or do I need to use what I have better?" },
  { from: "Why isn't this working faster?", to: "Skin cycles every 28+ days. Am I giving this enough time?" },
];

export default function Philosophy() {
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
          className="space-y-24"
        >
          <div className="text-center space-y-8">
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground">
              Final Word
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-tight leading-tight">
              A PHILOSOPHY OF
              <span className="block">SKIN INTELLIGENCE</span>
            </h1>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground font-light leading-relaxed text-center max-w-xl mx-auto">
              You have explored how skin works, understood your barrier, learned about ingredients, 
              and gained the tools to build intelligent routines. But the most important lesson 
              is not about any product or ingredient.
            </p>
          </div>

          <div className="space-y-0 divide-y divide-border border-y border-border">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="py-10"
              >
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-2">
                    <span className="text-xs text-muted-foreground">{principle.number}</span>
                  </div>
                  <div className="md:col-span-10 space-y-4">
                    <h3 className="text-lg font-light uppercase tracking-wide">
                      {principle.title}
                    </h3>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-12">
            <div className="text-center">
              <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground mb-6">
                Reframing Your Mindset
              </p>
              <p className="text-muted-foreground font-light max-w-lg mx-auto">
                The language we use shapes how we think about our skin. Consider these shifts.
              </p>
            </div>

            <div className="space-y-0 divide-y divide-border border-y border-border">
              {reframes.map((reframe, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  className="py-6 grid md:grid-cols-2 gap-4"
                >
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Instead of</p>
                    <p className="text-sm font-light line-through text-muted-foreground">{reframe.from}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Try</p>
                    <p className="text-sm font-light">{reframe.to}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center space-y-8 py-12 bg-muted/30 -mx-6 px-6"
          >
            <p className="text-xl md:text-2xl font-light leading-relaxed max-w-lg mx-auto">
              SKINCARE IS A <span className="font-medium">RELATIONSHIP</span>, NOT A PROBLEM TO FIX.
            </p>
            <p className="text-muted-foreground font-light max-w-md mx-auto">
              Your skin will change with seasons, stress, age, and life. The goal is not perfection—it 
              is understanding. When you understand your skin, you can respond rather than react.
            </p>
          </motion.div>

          <div className="border-t border-border pt-12 space-y-6">
            <p className="text-center text-sm text-muted-foreground font-light">
              Ready to apply what you have learned?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/diagnostic">
                <Button className="btn-minimal rounded-none px-10 py-6" data-testid="button-retake">
                  Retake Skin Diagnostic
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/ingredients">
                <Button variant="outline" className="btn-minimal rounded-none px-10 py-6" data-testid="button-ingredients">
                  Explore Ingredients
                </Button>
              </Link>
            </div>
          </div>

          <footer className="text-center py-12 border-t border-border">
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground mb-2">
              KYN
            </p>
            <p className="text-xs text-muted-foreground font-light">
              Understanding the skin before treating it.
            </p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
}
