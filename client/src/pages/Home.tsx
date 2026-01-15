import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const modules = [
  {
    letter: "A",
    title: "Skin Basics",
    subtitle: "How skin works",
    href: "/how-skin-works",
  },
  {
    letter: "B",
    title: "Skin Types",
    subtitle: "How to identify yours",
    href: "/diagnostic",
  },
  {
    letter: "C",
    title: "Skin Concerns",
    subtitle: "Common concerns and what drives them",
    href: "/barrier",
  },
  {
    letter: "D",
    title: "The Barrier",
    subtitle: "What it is and how to protect it",
    href: "/barrier",
  },
  {
    letter: "E",
    title: "Routines",
    subtitle: "Face and body, day and night",
    href: "/routine",
  },
  {
    letter: "F",
    title: "Ingredients",
    subtitle: "How to read and understand them",
    href: "/ingredients",
  },
  {
    letter: "G",
    title: "Product Literacy",
    subtitle: "Evaluate beyond marketing",
    href: "/literacy",
  },
  {
    letter: "H",
    title: "Philosophy",
    subtitle: "A calm, empowering close",
    href: "/philosophy",
  },
];

const howToSteps = [
  {
    number: "01",
    title: "Start with the diagnostic",
    description: "Take our skin assessment to understand your unique profile. This will personalize your journey through the guide.",
  },
  {
    number: "02",
    title: "Follow at your own pace",
    description: "Work through the modules in order, or jump to what interests you most. There is no rush.",
  },
  {
    number: "03",
    title: "Apply what you learn",
    description: "Each module includes practical takeaways. Real change comes from consistent, informed action.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <section className="min-h-[85vh] flex flex-col justify-center items-center px-6 py-24">
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground">
            The KYN Guide
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1]">
            UNDERSTAND YOUR SKIN
            <span className="block mt-2 text-muted-foreground">BEFORE TREATING IT</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed font-light">
            A science-backed guide to long-term skin health. No quick fixes. 
            No fear marketing. Just calm, intelligent clarity.
          </p>

          <div className="pt-6">
            <Link href="/diagnostic">
              <Button 
                size="lg" 
                className="btn-minimal gap-3 rounded-none px-10 py-6"
                data-testid="button-start-diagnostic"
              >
                Begin the Guide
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
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground text-center">
              A Letter from the Founder
            </p>

            <div className="space-y-8 font-light leading-relaxed text-center max-w-2xl mx-auto">
              <p>
                When I started my skincare journey, I was overwhelmed. Every brand promised 
                miracles. Every influencer had a new must-have product. I spent years buying 
                things I did not need, following advice that did not apply to me.
              </p>
              <p>
                What I really needed was not another product — it was understanding. 
                Understanding how my skin actually works. What it needs. What it does not.
              </p>
              <p>
                This guide is what I wish I had from the beginning. It will not tell you what 
                to buy. It will teach you how to think about your skin with clarity and confidence. 
                Because when you truly understand your skin, you stop chasing trends — and start 
                making choices that actually work for you.
              </p>
              <p className="pt-4 text-muted-foreground italic">
                Welcome to your skin intelligence journey.
              </p>
              <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground pt-2">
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
            className="space-y-12"
          >
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground text-center">
              How to Use This Guide
            </p>

            <div className="grid gap-8 md:gap-12">
              {howToSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <span className="text-2xl font-light text-muted-foreground">{step.number}</span>
                  <div className="space-y-2">
                    <h3 className="text-sm uppercase tracking-[0.1em] font-medium">{step.title}</h3>
                    <p className="text-muted-foreground font-light leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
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
          >
            <p className="uppercase tracking-[0.2em] text-xs text-muted-foreground mb-16 text-center">
              What You Will Learn
            </p>

            <div className="grid gap-0 divide-y divide-border">
              {modules.map((module, index) => (
                <motion.div
                  key={module.href + index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={module.href}>
                    <div 
                      className="group py-6 flex items-center justify-between cursor-pointer hover-elevate"
                      data-testid={`module-${module.letter.toLowerCase()}`}
                    >
                      <div className="flex items-center gap-8">
                        <span className="text-xs text-muted-foreground font-light w-6">
                          {module.letter}.
                        </span>
                        <div>
                          <h3 className="uppercase tracking-[0.1em] text-sm font-medium group-hover:underline underline-offset-4">
                            {module.title}
                          </h3>
                          <p className="text-muted-foreground text-sm mt-1 font-light">
                            {module.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </Link>
                </motion.div>
              ))}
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
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              OUR MISSION IS TO <span className="font-medium">SIMPLIFY SKINCARE</span>, 
              INSPIRING YOU TO <span className="font-medium">UNDERSTAND YOUR SKIN</span> — 
              WE BELIEVE LESS IS MORE SO WE <span className="font-medium">FOCUS ON LONG-TERM HEALTH</span>, 
              NOT QUICK FIXES.
            </p>

            <Link href="/philosophy" className="inline-block">
              <span 
                className="text-sm uppercase tracking-[0.15em] underline underline-offset-4 decoration-1 hover:decoration-2 transition-all cursor-pointer"
                data-testid="link-learn-more"
              >
                Learn More
              </span>
            </Link>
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
              <p className="text-2xl font-light">Science-Backed</p>
              <p className="text-muted-foreground text-sm font-light">
                Every recommendation based on dermatological research, not trends
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-2xl font-light">No Fear Marketing</p>
              <p className="text-muted-foreground text-sm font-light">
                Honest education without pressure tactics or exaggerated claims
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-2xl font-light">Your Pace</p>
              <p className="text-muted-foreground text-sm font-light">
                Take your time. Real skin transformation happens gradually
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.15em]">
            KYN Skin Intelligence
          </p>
        </div>
      </footer>
    </div>
  );
}
