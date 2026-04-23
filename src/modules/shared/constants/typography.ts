import type { StyleProp, TextStyle } from "react-native";

type TypographyMap = Record<string, StyleProp<TextStyle>>;

export const FontFamily = {
  regular: "Manrope_400Regular",
  medium: "Manrope_500Medium",
  semiBold: "Manrope_600SemiBold",
  bold: "Manrope_700Bold",
} as const;

export const Typography = {
  h1: { fontFamily: FontFamily.bold, fontSize: 22, lineHeight: 28 },
  h2: { fontFamily: FontFamily.bold, fontSize: 18, lineHeight: 24 },
  h3: { fontFamily: FontFamily.bold, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: FontFamily.regular, fontSize: 15, lineHeight: 21 },
  bodyMedium: { fontFamily: FontFamily.medium, fontSize: 15, lineHeight: 21 },
  bodySemiBold: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  caption: { fontFamily: FontFamily.regular, fontSize: 13, lineHeight: 18 },
  captionMedium: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    lineHeight: 18,
  },
  tabLabel: { fontFamily: FontFamily.semiBold, fontSize: 14, lineHeight: 18 },
  button: { fontFamily: FontFamily.semiBold, fontSize: 15, lineHeight: 20 },
} as const satisfies TypographyMap;
