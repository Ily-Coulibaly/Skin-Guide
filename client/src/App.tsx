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
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background">
            <div className="fixed top-4 right-4 z-50">
              <ThemeToggle />
            </div>
            <Router />
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
