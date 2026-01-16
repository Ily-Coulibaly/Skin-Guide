import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Check } from "lucide-react";
import { useState, useEffect } from "react";

const chapters = [
  {
    number: "01",
    title: "Understand",
    subtitle: "How your skin actually works",
    href: "/how-skin-works",
    storageKey: "kyn_chapter_1_complete",
  },
  {
    number: "02",
    title: "Protect",
    subtitle: "Your barrier is everything",
    href: "/barrier",
    storageKey: "kyn_chapter_2_complete",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Routines that work",
    href: "/routine",
    storageKey: "kyn_chapter_3_complete",
  },
  {
    number: "04",
    title: "Decode",
    subtitle: "Read beyond marketing",
    href: "/ingredients",
    storageKey: "kyn_chapter_4_complete",
  },
  {
    number: "05",
    title: "Embody",
    subtitle: "A calmer approach",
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

  const totalSteps = chapters.length + 1;
  const completedSteps = (diagnosticComplete ? 1 : 0) + completedChapters.size;
  const progress = Math.round((completedSteps / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <section className="min-h-screen relative flex items-center">
        <div className="absolute top-8 left-8 md:left-12 right-8 md:right-12 flex justify-between items-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            The KYN Playbook
          </p>
          {progress > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-24 h-[2px] bg-muted overflow-hidden">
                <motion.div 
                  className="h-full bg-foreground"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground tabular-nums" data-testid="progress-indicator">
                {progress}%
              </span>
            </div>
          )}
        </div>

        <div className="w-full px-8 md:px-12 lg:px-20 py-32">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-end">
            <motion.div 
              className="lg:col-span-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-light leading-[0.85] tracking-[-0.02em]">
                SKIN
                <br />
                <span className="text-muted-foreground">INTELLIGENCE</span>
              </h1>
            </motion.div>

            <motion.div 
              className="lg:col-span-4 lg:pb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-sm md:text-base font-light leading-relaxed text-muted-foreground max-w-sm">
                A 5-chapter journey to understanding your skin. 
                No quick fixes. No fear marketing. Just clarity.
              </p>
              <div className="mt-8">
                <Link href={diagnosticComplete ? "/how-skin-works" : "/diagnostic"}>
                  <Button 
                    size="lg" 
                    className="btn-minimal gap-3 rounded-none"
                    data-testid="button-start-journey"
                  >
                    {diagnosticComplete ? "Continue" : "Begin"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ArrowDown className="w-4 h-4 text-muted-foreground animate-bounce" />
        </motion.div>
      </section>

      <section className="border-t border-border">
        <div className="grid lg:grid-cols-2">
          <div className="bg-muted/30 px-8 md:px-12 lg:px-16 py-24 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">
                From the Founder
              </p>
              <div className="space-y-6 font-light leading-[1.8] text-[15px]">
                <p>
                  When I started my skincare journey, I was overwhelmed. Every brand promised miracles. 
                  Every influencer had a new must-have.
                </p>
                <p className="text-muted-foreground">
                  What I really needed was not another product — it was understanding.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="px-8 md:px-12 lg:px-16 py-24 lg:py-32 flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <p className="font-light leading-[1.8] text-[15px]">
                This playbook is what I wish I had from the beginning. It will not tell you what 
                to buy. It will teach you how to think about your skin with clarity and confidence.
              </p>
              <p className="text-sm italic text-muted-foreground">
                Welcome to your journey.
              </p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground pt-4">
                — The KYN Team
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="px-8 md:px-12 lg:px-20 py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="sticky top-24"
              >
                <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">
                  Start Here
                </p>
                <h2 className="text-3xl md:text-4xl font-light leading-tight mb-6">
                  Your Skin
                  <br />
                  <span className="text-muted-foreground">Profile</span>
                </h2>
                <p className="text-sm text-muted-foreground font-light leading-relaxed mb-8">
                  Take a quick diagnostic to personalize your journey.
                </p>
                <Link href="/diagnostic">
                  <div 
                    className="group inline-flex items-center gap-4 cursor-pointer"
                    data-testid="link-diagnostic"
                  >
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                      diagnosticComplete 
                        ? "border-foreground bg-foreground text-background" 
                        : "border-foreground group-hover:bg-foreground group-hover:text-background"
                    }`}>
                      {diagnosticComplete ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      )}
                    </div>
                    <span className="text-sm uppercase tracking-[0.15em] group-hover:underline underline-offset-4">
                      {diagnosticComplete ? "Completed" : "Take Diagnostic"}
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-12">
                5 Chapters
              </p>

              <div className="space-y-0">
                {chapters.map((chapter, index) => {
                  const isComplete = completedChapters.has(chapter.number);
                  const isLocked = !diagnosticComplete && index > 0;
                  
                  return (
                    <motion.div
                      key={chapter.number}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Link href={isLocked ? "/diagnostic" : chapter.href}>
                        <div 
                          className={`group py-8 border-b border-border cursor-pointer transition-all ${
                            isLocked ? "opacity-30" : ""
                          }`}
                          data-testid={`chapter-${chapter.number}`}
                        >
                          <div className="flex items-start justify-between gap-8">
                            <div className="flex items-baseline gap-6">
                              <span className={`text-5xl md:text-6xl font-light transition-colors ${
                                isComplete ? "text-foreground" : "text-muted-foreground/30 group-hover:text-muted-foreground"
                              }`}>
                                {chapter.number}
                              </span>
                              <div>
                                <h3 className="text-xl md:text-2xl font-light uppercase tracking-[0.05em] group-hover:underline underline-offset-8 decoration-1">
                                  {chapter.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-2 font-light">
                                  {chapter.subtitle}
                                </p>
                              </div>
                            </div>
                            
                            <div className="pt-2">
                              {isComplete ? (
                                <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                                  <Check className="w-4 h-4 text-background" />
                                </div>
                              ) : (
                                <ArrowRight className={`w-5 h-5 text-muted-foreground transition-all ${
                                  isLocked ? "opacity-0" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                                }`} />
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-foreground text-background">
        <div className="px-8 md:px-12 lg:px-20 py-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-50 mb-8">
              Our Philosophy
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-[1.4]">
              Simplify skincare.
              <br />
              <span className="opacity-50">Understand your skin.</span>
              <br />
              Focus on long-term health.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="grid md:grid-cols-3">
          {[
            { title: "Science", subtitle: "Backed", desc: "Research, not trends" },
            { title: "No Fear", subtitle: "Marketing", desc: "Honest education" },
            { title: "Your", subtitle: "Pace", desc: "Change takes time" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="px-8 md:px-12 py-16 md:py-24 border-b md:border-b-0 md:border-r border-border last:border-r-0 last:border-b-0"
            >
              <p className="text-3xl md:text-4xl font-light leading-tight">
                {item.title}
                <br />
                <span className="text-muted-foreground">{item.subtitle}</span>
              </p>
              <p className="text-sm text-muted-foreground mt-6 font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-16">
        <div className="px-8 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
            KYN Skin Intelligence
          </p>
          <p className="text-[10px] text-muted-foreground">
            A gift for those who want to understand their skin
          </p>
        </div>
      </footer>
    </div>
  );
}
