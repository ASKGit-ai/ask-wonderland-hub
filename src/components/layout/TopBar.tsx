import { Bell, Search, User } from "lucide-react";
import { useWorld } from "@/contexts/WorldContext";

const worldTitles: Record<string, string> = {
  home: "ASK Business Manager",
  business: "Business Tools",
  entrepreneur: "Entrepreneur OS",
  seller: "Seller Hub",
  kids: "Anime Wonderlands",
  admin: "Admin Panel",
};

export function TopBar() {
  const { world } = useWorld();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card/80 backdrop-blur-sm px-6">
      <h1 className="text-lg font-display font-semibold text-foreground">
        {worldTitles[world]}
      </h1>
      <div className="flex items-center gap-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
          <Search className="h-4 w-4" />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
          <Bell className="h-4 w-4" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
