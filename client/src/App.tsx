import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { LandingPage } from "@/components/LandingPage";
import { Dashboard } from "@/components/Dashboard";
import { ProfileBuilder } from "@/components/ProfileBuilder";
import { LeadManager } from "@/components/LeadManager";
import { PixelHub } from "@/components/PixelHub";
import { Analytics } from "@/components/Analytics";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard">
        <main className="container mx-auto p-6">
          <Dashboard />
        </main>
      </Route>
      <Route path="/profile">
        <main className="container mx-auto p-6">
          <ProfileBuilder />
        </main>
      </Route>
      <Route path="/leads">
        <main className="container mx-auto p-6">
          <LeadManager />
        </main>
      </Route>
      <Route path="/pixel-hub">
        <main className="container mx-auto p-6">
          <PixelHub />
        </main>
      </Route>
      <Route path="/analytics">
        <main className="container mx-auto p-6">
          <Analytics />
        </main>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <div className="min-h-screen bg-background">
            <Header />
            <Router />
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
