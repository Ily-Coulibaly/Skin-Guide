import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useState, useEffect } from "react";

const chapters = [
  {
    number: "01",
    title: "Understand",
    subtitle: "How your skin actually works",
    description: "Learn the science of your skin — its layers, functions, and what it needs to thrive.",
    modules: ["Skin Basics", "Skin Types"],
    href: "/how-skin-works",
    storageKey: "kyn_chapter_1_complete",
  },
  {
    number: "02",
    title: "Protect",
    subtitle: "Your barrier is everything",
    description: "Discover why your skin barrier matters more than any single product, and how to keep it healthy.",
    modules: ["The Barrier", "Skin Concerns"],
    href: "/barrier",
    storageKey: "kyn_chapter_2_complete",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Routines that actually work",
    description: "Create simple, effective routines for face and body — morning and night.",
    modules: ["Routines"],
    href: "/routine",
    storageKey: "kyn_chapter_3_complete",
  },
  {
    number: "04",
    title: "Decode",
    subtitle: "Read beyond the marketing",
    description: "Learn to understand ingredient lists and evaluate products with confidence.",
    modules: ["Ingredients", "Product Literacy"],
    href: "/ingredients",
    storageKey: "kyn_chapter_4_complete",
  },
  {
    number: "05",
    title: "Embody",
    subtitle: "A calmer approach to skincare",
    description: "Embrace a philosophy of patience, self-knowledge, and long-term skin health.",
    modules: ["Philosophy"],
    href: "/philosophy",
    storageKey: "kyn_chapter_5_complete",
  },
];

export default function Home() {
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(new Set());
  const [diagnosticComplete, setDiagnosticComplete] = useState(false);

  useEffect(() => {
    const completed = new Set<string>();
    chapters.forEach((chapter) => {
      if (localStorage.getItem(chapter.storageKey) === "true") {
        completed.add(chapter.number);
      }
    });
    setCompletedChapters(completed);
    setDiagnosticComplete(localStorage.getItem("kyn_diagnostic_complete") === "true");
  }, []);

  const progress = diagnosticComplete 
    ? Math.round(((completedChapters.size + 1) / (chapters.length + 1)) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <section className="min-h-[90vh] flex flex-col justify-center items-center px-6 py-24">
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
            The KYN Playbook
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1]">
            YOUR SKIN
            <span className="block mt-2 text-muted-foreground">INTELLIGENCE GUIDE</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed font-light">
            A 5-chapter journey to understanding your skin. 
            No quick fixes. No fear marketing. Just clarity.
          </p>

          {progress > 0 && (
            <div className="max-w-xs mx-auto space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Your progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-foreground"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          )}

          <div className="pt-4">
            <Link href={diagnosticComplete ? "/how-skin-works" : "/diagnostic"}>
              <Button 
                size="lg" 
                className="btn-minimal gap-3 rounded-none px-10 py-6"
                data-testid="button-start-journey"
              >
                {diagnosticComplete ? "Continue Your Journey" : "Begin Your Journey"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground text-center">
              A Letter for You
            </p>

            <div className="space-y-8 font-light leading-relaxed text-center max-w-2xl mx-auto">
              <p className="text-lg">
                When I started my skincare journey, I was overwhelmed.
              </p>
              <p>
                Every brand promised miracles. Every influencer had a new must-have. 
                I spent years buying things I did not need, following advice that did not apply to me.
              </p>
              <p>
                What I really needed was not another product — it was understanding.
              </p>
              <p>
                This playbook is what I wish I had from the beginning. It will not tell you what 
                to buy. It will teach you how to think about your skin with clarity and confidence.
              </p>
              <p className="pt-4 italic text-muted-foreground">
                Welcome to your skin intelligence journey.
              </p>
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground pt-2">
                — The KYN Team
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/20">
        <div className="max-w-3xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-16"
          >
            <div className="text-center space-y-4">
              <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
                Start Here
              </p>
              <h2 className="text-2xl font-light">Discover Your Skin Profile</h2>
              <p className="text-muted-foreground font-light max-w-lg mx-auto">
                Take a quick diagnostic to personalize your journey. This helps us show you 
                what matters most for your unique skin.
              </p>
            </div>

            <div className="text-center">
              <Link href="/diagnostic">
                <div 
                  className="inline-flex items-center gap-6 group cursor-pointer"
                  data-testid="link-diagnostic"
                >
                  <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors ${
                    diagnosticComplete 
                      ? "border-foreground bg-foreground text-background" 
                      : "border-muted-foreground group-hover:border-foreground"
                  }`}>
                    {diagnosticComplete ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <span className="text-lg font-light">?</span>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="uppercase tracking-[0.15em] text-sm font-medium group-hover:underline underline-offset-4">
                      Skin Diagnostic
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {diagnosticComplete ? "Completed" : "5 minutes"}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-16"
          >
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground text-center">
              Your Journey
            </p>

            <div className="space-y-0">
              {chapters.map((chapter, index) => {
                const isComplete = completedChapters.has(chapter.number);
                const isLocked = !diagnosticComplete && index > 0;
                
                return (
                  <motion.div
                    key={chapter.number}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-border last:border-b-0"
                  >
                    <Link href={isLocked ? "/diagnostic" : chapter.href}>
                      <div 
                        className={`group py-10 cursor-pointer transition-opacity ${
                          isLocked ? "opacity-40" : "hover-elevate"
                        }`}
                        data-testid={`chapter-${chapter.number}`}
                      >
                        <div className="flex items-start gap-8">
                          <div className={`w-12 h-12 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                            isComplete 
                              ? "border-foreground bg-foreground text-background" 
                              : "border-muted-foreground"
                          }`}>
                            {isComplete ? (
                              <Check className="w-5 h-5" />
                            ) : (
                              <span className="text-sm font-light">{chapter.number}</span>
                            )}
                          </div>
                          
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center justify-between gap-4">
                              <div>
                                <h3 className="uppercase tracking-[0.15em] text-lg font-light group-hover:underline underline-offset-4">
                                  {chapter.title}
                                </h3>
                                <p className="text-muted-foreground text-sm mt-1">
                                  {chapter.subtitle}
                                </p>
                              </div>
                              <ArrowRight className={`w-5 h-5 text-muted-foreground transition-opacity ${
                                isLocked ? "opacity-0" : "opacity-0 group-hover:opacity-100"
                              }`} />
                            </div>
                            
                            <p className="text-sm text-muted-foreground font-light leading-relaxed">
                              {chapter.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-2 pt-1">
                              {chapter.modules.map((mod) => (
                                <span 
                                  key={mod} 
                                  className="text-xs text-muted-foreground border border-border px-2 py-1"
                                >
                                  {mod}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="max-w-3xl mx-auto px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <p className="text-xl md:text-2xl font-light leading-relaxed max-w-2xl mx-auto">
              SIMPLIFY SKINCARE. UNDERSTAND YOUR SKIN. 
              <span className="block mt-4 text-muted-foreground">
                FOCUS ON LONG-TERM HEALTH, NOT QUICK FIXES.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-3 gap-12 text-center"
          >
            <div className="space-y-4">
              <p className="text-xl font-light uppercase tracking-[0.1em]">Science-Backed</p>
              <p className="text-muted-foreground text-sm font-light">
                Every recommendation based on dermatological research
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-xl font-light uppercase tracking-[0.1em]">No Fear Marketing</p>
              <p className="text-muted-foreground text-sm font-light">
                Honest education without pressure or exaggeration
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-xl font-light uppercase tracking-[0.1em]">Your Pace</p>
              <p className="text-muted-foreground text-sm font-light">
                Take your time. Real change happens gradually
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-16">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em]">
            KYN Skin Intelligence
          </p>
          <p className="text-xs text-muted-foreground">
            A gift for those who want to understand their skin
          </p>
        </div>
      </footer>
    </div>
  );
}
