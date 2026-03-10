import { createContext, useContext, useState, ReactNode } from "react";

export type World = "business" | "entrepreneur" | "kids" | "admin" | "seller" | "home";

interface WorldContextType {
  world: World;
  setWorld: (w: World) => void;
}

const WorldContext = createContext<WorldContextType>({ world: "home", setWorld: () => {} });

export const useWorld = () => useContext(WorldContext);

export function WorldProvider({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState<World>("home");
  return (
    <WorldContext.Provider value={{ world, setWorld }}>
      {children}
    </WorldContext.Provider>
  );
}
