import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CookiePopup } from "@/components/cookie-popup";
import { ScrollToTop } from "@/components/scroll-to-top";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { LanguageProvider } from "@/contexts/language-context";
import Home from "@/pages/home";
import ChiSiamo from "@/pages/chi-siamo";
import Servizi from "@/pages/servizi";
import { CamerePage } from "@/pages/camere";
import Contatti from "@/pages/contatti";
import PrivacyPolicy from "@/pages/privacy-policy";
import CookiePolicy from "@/pages/cookie-policy";
import AdminPage from "@/pages/admin";
import NotFound from "@/pages/not-found";

function Router() {
  // Hook per scroll automatico al cambio pagina
  useScrollToTop();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/chi-siamo" component={ChiSiamo} />
          <Route path="/servizi" component={Servizi} />
          <Route path="/camere" component={CamerePage} />
          <Route path="/contatti" component={Contatti} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/cookie-policy" component={CookiePolicy} />
          <Route path="/admin" component={AdminPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <CookiePopup />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Router />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
