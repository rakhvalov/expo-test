import { StoreProvider } from "@/modules/shared/store/store.context";
import type { ReactNode } from "react";
import { FontProvider } from "./FontProvider";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <QueryProvider>
        <ThemeProvider>
          <FontProvider>{children}</FontProvider>
        </ThemeProvider>
      </QueryProvider>
    </StoreProvider>
  );
}
