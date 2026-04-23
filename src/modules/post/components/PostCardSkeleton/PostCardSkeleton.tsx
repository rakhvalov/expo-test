import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { View } from "react-native";
import { styles } from "./styles";

export default function PostCardSkeleton() {
  const { colors } = useTheme();
  const blockStyle = { backgroundColor: colors.skeleton };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <View style={[styles.avatar, blockStyle]} />
        <View style={[styles.headerLine, blockStyle]} />
      </View>

      <View style={[styles.cover, blockStyle]} />

      <View style={styles.body}>
        <View style={[styles.bodyLineShort, blockStyle]} />
        <View style={[styles.bodyLineFull, blockStyle]} />
      </View>

      <View style={styles.footer}>
        <View style={[styles.actionPill, blockStyle]} />
        <View style={[styles.actionPill, blockStyle]} />
      </View>
    </View>
  );
}
