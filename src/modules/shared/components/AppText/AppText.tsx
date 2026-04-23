import { Typography } from "@/modules/shared/constants/typography";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { Text, type TextProps } from "react-native";

export type TextVariant = keyof typeof Typography;

type Props = TextProps & {
  variant?: TextVariant;
  color?: string;
};

export default function AppText({
  variant = "body",
  color,
  style,
  ...rest
}: Props) {
  const { colors } = useTheme();
  return (
    <Text
      {...rest}
      style={[Typography[variant], { color: color ?? colors.text }, style]}
    />
  );
}
