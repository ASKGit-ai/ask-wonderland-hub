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
              <Route path="/seller" element={<SellerDashboard />} />
              <Route path="/seller/profile" element={<SellerProfile />} />
              <Route path="/seller/products" element={<Products />} />
              <Route path="/seller/inventory" element={<Inventory />} />
              <Route path="/seller/orders" element={<Orders />} />
              <Route path="/seller/earnings" element={<Earnings />} />
              <Route path="/seller/analytics" element={<SalesAnalytics />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </WorldProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
