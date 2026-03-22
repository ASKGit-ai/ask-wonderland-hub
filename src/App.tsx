import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WorldProvider } from "@/contexts/WorldContext";
import { AppLayout } from "@/components/layout/AppLayout";
import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";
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
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerProfile from "./pages/seller/SellerProfile";
import Products from "./pages/seller/Products";
import Inventory from "./pages/seller/Inventory";
import Orders from "./pages/seller/Orders";
import Earnings from "./pages/seller/Earnings";
import SalesAnalytics from "./pages/seller/SalesAnalytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <WorldProvider>
          <Routes>
            {/* Public pages without sidebar */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/signup" element={<Auth mode="signup" />} />

            {/* App pages with sidebar layout */}
            <Route path="/home" element={<AppLayout><HomePage /></AppLayout>} />
            <Route path="/business" element={<AppLayout><BusinessAppointments /></AppLayout>} />
            <Route path="/business/crm" element={<AppLayout><CRM /></AppLayout>} />
            <Route path="/business/billing" element={<AppLayout><Billing /></AppLayout>} />
            <Route path="/business/analytics" element={<AppLayout><BusinessAnalytics /></AppLayout>} />
            <Route path="/entrepreneur" element={<AppLayout><IdeaValidator /></AppLayout>} />
            <Route path="/entrepreneur/marketing" element={<AppLayout><MarketingGenerator /></AppLayout>} />
            <Route path="/kids" element={<AppLayout><KidsLibrary /></AppLayout>} />
            <Route path="/kids/stories" element={<AppLayout><StoryGenerator /></AppLayout>} />
            <Route path="/kids/future" element={<AppLayout><FutureVision /></AppLayout>} />
            <Route path="/seller" element={<AppLayout><SellerDashboard /></AppLayout>} />
            <Route path="/seller/profile" element={<AppLayout><SellerProfile /></AppLayout>} />
            <Route path="/seller/products" element={<AppLayout><Products /></AppLayout>} />
            <Route path="/seller/inventory" element={<AppLayout><Inventory /></AppLayout>} />
            <Route path="/seller/orders" element={<AppLayout><Orders /></AppLayout>} />
            <Route path="/seller/earnings" element={<AppLayout><Earnings /></AppLayout>} />
            <Route path="/seller/analytics" element={<AppLayout><SalesAnalytics /></AppLayout>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </WorldProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
