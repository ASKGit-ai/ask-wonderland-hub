import { useWorld } from "@/contexts/WorldContext";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Users, FileText, BarChart3, Mail,
  Lightbulb, Megaphone, Send, Search, Globe,
  BookOpen, Palette, Star, TrendingUp, ShoppingCart,
  UserCheck, Package, DollarSign, Shield,
  Brain, MessageSquare, Store, Boxes, ClipboardList, Wallet, PieChart
} from "lucide-react";

const menusByWorld = {
  business: {
    title: "Business Tools",
    items: [
      { label: "Appointments", icon: Calendar, path: "/business" },
      { label: "Customers", icon: Users, path: "/business/crm" },
      { label: "Billing", icon: FileText, path: "/business/billing" },
      { label: "Analytics", icon: BarChart3, path: "/business/analytics" },
      { label: "Emails", icon: Mail, path: "/business/emails" },
    ],
  },
  entrepreneur: {
    title: "Entrepreneur OS",
    items: [
      { label: "Idea Validator", icon: Lightbulb, path: "/entrepreneur" },
      { label: "Marketing AI", icon: Megaphone, path: "/entrepreneur/marketing" },
      { label: "Cold Email", icon: Send, path: "/entrepreneur/cold-email" },
      { label: "Product Research", icon: Search, path: "/entrepreneur/research" },
      { label: "Landing Pages", icon: Globe, path: "/entrepreneur/landing" },
      { label: "AI Co-Founder", icon: Brain, path: "/entrepreneur/cofounder" },
    ],
  },
  kids: {
    title: "Anime Wonderlands",
    items: [
      { label: "Book Library", icon: BookOpen, path: "/kids" },
      { label: "Story Generator", icon: Palette, path: "/kids/stories" },
      { label: "Future Vision", icon: Star, path: "/kids/future" },
      { label: "Progress", icon: TrendingUp, path: "/kids/progress" },
      { label: "Book Store", icon: ShoppingCart, path: "/kids/store" },
    ],
  },
  seller: {
    title: "Seller Hub",
    items: [
      { label: "Dashboard", icon: Store, path: "/seller" },
      { label: "Profile", icon: UserCheck, path: "/seller/profile" },
      { label: "Products", icon: Package, path: "/seller/products" },
      { label: "Inventory", icon: Boxes, path: "/seller/inventory" },
      { label: "Orders", icon: ClipboardList, path: "/seller/orders" },
      { label: "Earnings", icon: Wallet, path: "/seller/earnings" },
      { label: "Analytics", icon: PieChart, path: "/seller/analytics" },
    ],
  },
  admin: {
    title: "Admin Panel",
    items: [
      { label: "Users", icon: UserCheck, path: "/admin" },
      { label: "Publishers", icon: Shield, path: "/admin/publishers" },
      { label: "Orders", icon: Package, path: "/admin/orders" },
      { label: "Revenue", icon: DollarSign, path: "/admin/revenue" },
      { label: "Community", icon: MessageSquare, path: "/admin/community" },
    ],
  },
};

export function ContextSidebar() {
  const { world } = useWorld();
  const location = useLocation();
  const navigate = useNavigate();

  const menu = world !== "home" ? menusByWorld[world] : null;

  return (
    <AnimatePresence mode="wait">
      {menu && (
        <motion.div
          key={world}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 220, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed left-16 top-0 z-40 h-full overflow-hidden border-r border-border bg-card"
        >
          <div className="flex h-full w-[220px] flex-col py-6 px-3">
            <h2 className="mb-6 px-3 text-sm font-semibold font-display tracking-wide text-muted-foreground uppercase">
              {menu.title}
            </h2>
            <nav className="flex flex-col gap-0.5">
              {menu.items.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors text-left",
                      active
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
