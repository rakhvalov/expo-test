import AppText from "@/modules/shared/components/AppText";
import Button from "@/modules/shared/components/Button";
import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { styles } from "./styles";

type Props = {
  illustration: ReactNode;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function StatusView({
  illustration,
  title,
  actionLabel,
  onAction,
  style,
}: Props) {
  return (
    <View style={[styles.container, style]}>
      {illustration}
      <AppText variant="h2" style={styles.title}>
        {title}
      </AppText>
      {actionLabel ? (
        <Button onPress={onAction} style={styles.button}>
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
