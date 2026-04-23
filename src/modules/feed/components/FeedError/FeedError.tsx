import Sticker from "@/assets/illustrations/sticker.svg";
import StatusView from "@/modules/shared/components/StatusView";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { View } from "react-native";
import { styles } from "./styles";

type Props = {
  message?: string;
  onRetry: () => void;
};

export default function FeedError({
  message = "Не удалось загрузить публикации",
  onRetry,
}: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <StatusView
        illustration={<Sticker width={160} height={160} />}
        title={message}
        actionLabel="Повторить"
        onAction={onRetry}
        style={styles.status}
      />
    </View>
  );
}
