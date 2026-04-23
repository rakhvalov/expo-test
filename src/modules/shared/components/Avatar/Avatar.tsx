import AppText from "@/modules/shared/components/AppText";
import { FontFamily } from "@/modules/shared/constants/typography";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { Image } from "expo-image";
import { View } from "react-native";
import { styles } from "./styles";

type Props = {
  uri?: string | null;
  name: string;
  size?: number;
};

export default function Avatar({ uri, name, size = 36 }: Props) {
  const { colors } = useTheme();
  const letter = name?.trim().charAt(0).toUpperCase() || "?";

  return (
    <View
      style={[
        styles.root,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.surfaceAlt,
        },
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={styles.image}
          contentFit="cover"
          cachePolicy="memory-disk"
          recyclingKey={uri}
        />
      ) : (
        <View style={styles.fallback}>
          <AppText
            color={colors.textMuted}
            style={[
              styles.fallbackLetter,
              { fontFamily: FontFamily.semiBold, fontSize: size * 0.45 },
            ]}
          >
            {letter}
          </AppText>
        </View>
      )}
    </View>
  );
}
