import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Layers, 
  Shield, 
  Calendar, 
  FlaskConical, 
  BookOpen,
  Heart,
  ArrowRight,
  Leaf
} from "lucide-react";

const modules = [
  {
    icon: Sparkles,
    title: "Skin Diagnostic",
    description: "Discover your skin profile through observable signals, not marketing labels",
    href: "/diagnostic",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: Layers,
    title: "How Skin Works",
    description: "Interactive, intuitive exploration of your skin's layers and functions",
    href: "/how-skin-works",
    color: "text-sky-600 dark:text-sky-400",
    bgColor: "bg-sky-50 dark:bg-sky-950/30",
  },
  {
    icon: Shield,
    title: "The Skin Barrier",
    description: "Understand the foundation of skin health and how to protect it",
    href: "/barrier",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    icon: Calendar,
    title: "Routine Builder",
    description: "Build routines based on functions, not steps. For face and body.",
    href: "/routine",
    color: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: FlaskConical,
    title: "Ingredient Intelligence",
    description: "Understand what ingredients do and who they're best for",
    href: "/ingredients",
    color: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50 dark:bg-rose-950/30",
  },
  {
    icon: BookOpen,
    title: "Product Literacy",
    description: "Learn to read beyond marketing claims and evaluate products",
    href: "/literacy",
    color: "text-teal-600 dark:text-teal-400",
    bgColor: "bg-teal-50 dark:bg-teal-950/30",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 via-background to-background dark:from-emerald-950/20 dark:via-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/30 dark:bg-emerald-800/10 rounded-full blur-3xl" />
          <div className="absolute top-20 -left-20 w-60 h-60 bg-amber-200/20 dark:bg-amber-800/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-32">
          <motion.div 
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
              <Leaf className="w-4 h-4" />
              <span>Education-first skincare intelligence</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-foreground">
              The Skin Intelligence
              <span className="block text-emerald-600 dark:text-emerald-400">System</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
              A living guide to understanding, respecting, and caring for your skin. 
              No trends. No quick fixes. Just science-backed clarity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/diagnostic">
                <Button size="lg" className="gap-2 text-base" data-testid="button-start-diagnostic">
                  Start Your Skin Diagnostic
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/how-skin-works">
                <Button size="lg" variant="outline" className="gap-2 text-base" data-testid="button-explore">
                  Explore the Guide
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground mb-4">
            A guide that responds to you
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This is not a static guide. It adapts based on your skin type, environment, 
            concerns, and current routine. No two paths are the same.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {modules.map((module) => (
            <motion.div key={module.href} variants={fadeInUp}>
              <Link href={module.href}>
                <Card className="h-full hover-elevate cursor-pointer group border-transparent hover:border-border transition-colors">
                  <CardContent className="p-6 space-y-4">
                    <div className={`inline-flex p-3 rounded-md ${module.bgColor}`}>
                      <module.icon className={`w-6 h-6 ${module.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                        {module.description}
                      </p>
                    </div>
                    <div className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="bg-muted/30 dark:bg-muted/10">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
          <motion.div 
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex p-4 rounded-full bg-rose-100 dark:bg-rose-950/30">
              <Heart className="w-8 h-8 text-rose-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground">
              Skincare is a relationship, not a problem to fix
            </h2>
            <div className="grid sm:grid-cols-3 gap-8 text-center pt-4">
              <div>
                <p className="text-3xl font-serif font-bold text-primary mb-2">Adapts</p>
                <p className="text-sm text-muted-foreground">Instead of prescribing one-size-fits-all solutions</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary mb-2">Teaches</p>
                <p className="text-sm text-muted-foreground">Thinking and understanding, not just rules to follow</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary mb-2">Empowers</p>
                <p className="text-sm text-muted-foreground">You to make independent, informed decisions</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-muted-foreground italic font-serif">
            "Consistency beats intensity. Understanding beats accumulation."
          </p>
          <Link href="/philosophy" className="inline-block mt-6">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground" data-testid="button-philosophy">
              Read Our Philosophy
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
