import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Diagnostic from "@/pages/Diagnostic";
import HowSkinWorks from "@/pages/HowSkinWorks";
import Barrier from "@/pages/Barrier";
import Routine from "@/pages/Routine";
import Ingredients from "@/pages/Ingredients";
import Literacy from "@/pages/Literacy";
import Philosophy from "@/pages/Philosophy";
import WaitlistGate from "@/components/WaitlistGate";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/diagnostic" component={Diagnostic} />
      <Route path="/how-skin-works" component={HowSkinWorks} />
      <Route path="/barrier" component={Barrier} />
      <Route path="/routine" component={Routine} />
      <Route path="/ingredients" component={Ingredients} />
      <Route path="/literacy" component={Literacy} />
      <Route path="/philosophy" component={Philosophy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    const completed = localStorage.getItem("kyn_waitlist_completed");
    setHasAccess(completed === "true");
  }, []);

  const handleWaitlistSuccess = () => {
    setHasAccess(true);
  };

  if (hasAccess === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          {!hasAccess ? (
            <WaitlistGate onSuccess={handleWaitlistSuccess} />
          ) : (
            <div className="min-h-screen bg-background">
              <div className="fixed top-4 right-4 z-50">
                <ThemeToggle />
              </div>
              <Router />
            </div>
          )}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
