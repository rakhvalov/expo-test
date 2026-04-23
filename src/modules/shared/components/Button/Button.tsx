import AppText, { type TextVariant } from "@/modules/shared/components/AppText";
import Loader from "@/modules/shared/components/Loader";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import type { ReactNode } from "react";
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { styles } from "./styles";

export type ButtonVariant = "primary" | "link" | "action";
export type ButtonTone = "default" | "active";

type Props = Omit<PressableProps, "style" | "children" | "disabled"> & {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export default function Button({
  variant = "primary",
  tone = "default",
  loading = false,
  disabled = false,
  onPress,
  style,
  children,
  ...rest
}: Props) {
  const { colors } = useTheme();
  const isBlocked = disabled || loading;

  return (
    <Pressable
      {...rest}
      onPress={onPress}
      disabled={isBlocked}
      hitSlop={variant === "primary" ? undefined : 6}
      style={({ pressed }) => [
        variant === "primary" && styles.base,
        variant === "action" && styles.action,
        variant === "primary" && {
          backgroundColor: disabled
            ? colors.buttonDisabled
            : loading || pressed
              ? colors.buttonPressed
              : colors.buttonBase,
        },
        variant === "action" && {
          backgroundColor: actionBackground({
            colors,
            tone,
            pressed,
            disabled,
          }),
        },
        style,
      ]}
    >
      {({ pressed }) =>
        renderContent({
          variant,
          tone,
          loading,
          disabled,
          pressed,
          children,
          colors,
        })
      }
    </Pressable>
  );
}

function actionBackground({
  colors,
  tone,
  pressed,
  disabled,
}: {
  colors: ReturnType<typeof useTheme>["colors"];
  tone: ButtonTone;
  pressed: boolean;
  disabled: boolean;
}): string {
  if (tone === "active") {
    if (disabled) return colors.chipActiveBackgroundDisabled;
    if (pressed) return colors.chipActiveBackgroundPressed;
    return colors.chipActiveBackground;
  }
  if (disabled) return colors.chipBackgroundDisabled;
  if (pressed) return colors.chipBackgroundPressed;
  return colors.chipBackground;
}

function renderContent({
  variant,
  loading,
  disabled,
  pressed,
  children,
  colors,
}: {
  variant: ButtonVariant;
  tone: ButtonTone;
  loading: boolean;
  disabled: boolean;
  pressed: boolean;
  children: ReactNode;
  colors: ReturnType<typeof useTheme>["colors"];
}) {
  if (variant === "action") {
    return children;
  }

  if (variant === "primary" && loading) {
    return <Loader size={22} color={colors.spinner} />;
  }

  const textVariant: TextVariant = variant === "link" ? "bodyMedium" : "button";
  const color =
    variant === "link"
      ? disabled
        ? colors.buttonDisabled
        : pressed
          ? colors.buttonPressed
          : colors.link
      : disabled
        ? colors.buttonTextDisabled
        : pressed
          ? colors.buttonTextPressed
          : colors.buttonText;

  if (typeof children === "string") {
    return (
      <AppText variant={textVariant} color={color}>
        {children}
      </AppText>
    );
  }
  return children;
}
