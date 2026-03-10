import { ReactNode } from "react";
import { IconSidebar } from "./IconSidebar";
import { ContextSidebar } from "./ContextSidebar";
import { TopBar } from "./TopBar";
import { useWorld } from "@/contexts/WorldContext";
import { cn } from "@/lib/utils";

export function AppLayout({ children }: { children: ReactNode }) {
  const { world } = useWorld();
  const hasContextSidebar = world !== "home";

  return (
    <div className={cn("min-h-screen", world === "kids" && "world-kids")}>
      <IconSidebar />
      <ContextSidebar />
      <div
        className={cn(
          "min-h-screen transition-all duration-300",
          hasContextSidebar ? "ml-[calc(4rem+220px)]" : "ml-16"
        )}
      >
        <TopBar />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
