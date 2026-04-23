import { Colors, type ThemeColors } from "@/modules/shared/constants/colors";
import { Radii, Spacing } from "@/modules/shared/constants/spacing";
import { Typography } from "@/modules/shared/constants/typography";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";

type ColorScheme = "light" | "dark";

export type ThemeContextType = {
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof Spacing;
  radii: typeof Radii;
  typography: typeof Typography;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const deviceScheme = useColorScheme() ?? "light";
  const [scheme, setScheme] = useState<ColorScheme>(deviceScheme);

  useEffect(() => {
    setScheme(deviceScheme);
  }, [deviceScheme]);

  const value = useMemo<ThemeContextType>(
    () => ({
      isDark: scheme === "dark",
      colors: Colors[scheme],
      spacing: Spacing,
      radii: Radii,
      typography: Typography,
    }),
    [scheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return ctx;
}
