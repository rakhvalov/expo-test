import AppText from "@/modules/shared/components/AppText";
import Button from "@/modules/shared/components/Button";
import MoneyIcon from "@/modules/shared/components/icons/MoneyIcon";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { BlurView } from "expo-blur";
import { Image } from "expo-image";
import { View } from "react-native";
import { styles } from "./styles";

type Props = {
  coverUrl?: string | null;
  recyclingKey?: string;
  onPressDonate?: () => void;
};

export default function PaidOverlay({
  coverUrl,
  recyclingKey,
  onPressDonate,
}: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceAlt }]}>
      {coverUrl ? (
        <Image
          source={{ uri: coverUrl }}
          style={styles.cover}
          contentFit="cover"
          cachePolicy="memory-disk"
          recyclingKey={recyclingKey}
          transition={150}
        />
      ) : null}
      <BlurView
        intensity={40}
        tint="regular"
        experimentalBlurMethod="dimezisBlurView"
        style={styles.blur}
      />
      <View style={[styles.scrim, { backgroundColor: colors.overlay }]} />
      <View style={styles.content}>
        <View
          style={[styles.iconBubble, { backgroundColor: colors.buttonBase }]}
        >
          <MoneyIcon size={20} color={colors.onAccent} />
        </View>

        <AppText
          variant="bodySemiBold"
          color={colors.onAccent}
          style={styles.description}
        >
          Контент скрыт пользователем.{"\n"}Доступ откроется после доната
        </AppText>

        <Button onPress={onPressDonate} style={styles.button}>
          Отправить донат
        </Button>
      </View>
    </View>
  );
}
