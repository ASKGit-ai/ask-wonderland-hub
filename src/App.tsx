import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WorldProvider } from "@/contexts/WorldContext";
import { AppLayout } from "@/components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import BusinessAppointments from "./pages/business/Appointments";
import CRM from "./pages/business/CRM";
import Billing from "./pages/business/Billing";
import BusinessAnalytics from "./pages/business/Analytics";
import IdeaValidator from "./pages/entrepreneur/IdeaValidator";
import MarketingGenerator from "./pages/entrepreneur/MarketingGenerator";
import KidsLibrary from "./pages/kids/Library";
import StoryGenerator from "./pages/kids/StoryGenerator";
import FutureVision from "./pages/kids/FutureVision";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <WorldProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/business" element={<BusinessAppointments />} />
              <Route path="/business/crm" element={<CRM />} />
              <Route path="/business/billing" element={<Billing />} />
              <Route path="/business/analytics" element={<BusinessAnalytics />} />
              <Route path="/entrepreneur" element={<IdeaValidator />} />
              <Route path="/entrepreneur/marketing" element={<MarketingGenerator />} />
              <Route path="/kids" element={<KidsLibrary />} />
              <Route path="/kids/stories" element={<StoryGenerator />} />
              <Route path="/kids/future" element={<FutureVision />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </WorldProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
