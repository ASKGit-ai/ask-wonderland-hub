import { Home, Briefcase, Rocket, Sparkles, Store, Settings, LayoutDashboard } from "lucide-react";
import { useWorld, World } from "@/contexts/WorldContext";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const worlds = [
  { id: "home" as World, icon: Home, label: "Home", path: "/" },
  { id: "business" as World, icon: Briefcase, label: "Business", path: "/business" },
  { id: "entrepreneur" as World, icon: Rocket, label: "Entrepreneur", path: "/entrepreneur" },
  { id: "seller" as World, icon: Store, label: "Seller Hub", path: "/seller" },
  { id: "kids" as World, icon: Sparkles, label: "Kids Zone", path: "/kids" },
  { id: "admin" as World, icon: Settings, label: "Admin", path: "/admin" },
];

export function IconSidebar() {
  const { world, setWorld } = useWorld();
  const navigate = useNavigate();

  return (
    <div className="fixed left-0 top-0 z-50 flex h-full w-16 flex-col items-center bg-sidebar py-4 border-r border-sidebar-border">
      <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
        <LayoutDashboard className="h-5 w-5 text-sidebar-primary-foreground" />
      </div>

      <nav className="flex flex-1 flex-col items-center gap-1">
        {worlds.map((w) => {
          const active = world === w.id;
          return (
            <button
              key={w.id}
              onClick={() => { setWorld(w.id); navigate(w.path); }}
              className={cn(
                "group relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors",
                active ? "bg-sidebar-accent text-sidebar-primary" : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              {active && (
                <motion.div
                  layoutId="activeWorld"
                  className="absolute inset-0 rounded-lg bg-sidebar-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <w.icon className="relative z-10 h-5 w-5" />
              <span className="absolute left-full ml-2 rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {w.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
