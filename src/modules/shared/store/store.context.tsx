import { createContext, useContext, type ReactNode } from "react";
import { rootStore, RootStore } from "./root.store";

const StoreContext = createContext<RootStore>(rootStore);

export function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>
  );
}

export function useStores(): RootStore {
  return useContext(StoreContext);
}
