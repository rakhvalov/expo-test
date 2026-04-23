import HeartFilledIcon from "@/modules/shared/components/icons/HeartFilledIcon";
import HeartOutlineIcon from "@/modules/shared/components/icons/HeartOutlineIcon";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { forwardRef, useImperativeHandle, useState } from "react";
import { View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { styles } from "./styles";

export type LikeBurstHandle = {
  trigger: (liked: boolean) => void;
};

type Props = {
  size?: number;
  filledColor?: string;
  outlineColor?: string;
};

const PEAK_OPACITY = 0.85;

const LikeBurst = forwardRef<LikeBurstHandle, Props>(function LikeBurst(
  { size = 120, filledColor, outlineColor },
  ref,
) {
  const { colors } = useTheme();
  const [liked, setLiked] = useState(true);

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0);

  useImperativeHandle(ref, () => ({
    trigger: (next: boolean) => {
      setLiked(next);

      cancelAnimation(opacity);
      cancelAnimation(scale);

      opacity.value = 0;
      scale.value = 0;

      opacity.value = withSequence(
        withTiming(PEAK_OPACITY, {
          duration: 140,
          easing: Easing.out(Easing.quad),
        }),
        withDelay(
          240,
          withTiming(0, { duration: 340, easing: Easing.in(Easing.quad) }),
        ),
      );

      scale.value = withSequence(
        withTiming(1.2, {
          duration: 220,
          easing: Easing.out(Easing.back(1.6)),
        }),
        withTiming(1.0, { duration: 140, easing: Easing.inOut(Easing.quad) }),
        withDelay(
          120,
          withTiming(1.15, {
            duration: 320,
            easing: Easing.in(Easing.quad),
          }),
        ),
      );
    },
  }));

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={[styles.shadow, { shadowColor: colors.shadow }]}>
        {liked ? (
          <HeartFilledIcon size={size} color={filledColor ?? colors.like} />
        ) : (
          <HeartOutlineIcon
            size={size}
            color={outlineColor ?? colors.onAccent}
            strokeWidth={1.2}
          />
        )}
      </View>
    </Animated.View>
  );
});

export default LikeBurst;
