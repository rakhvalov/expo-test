import AppText from "@/modules/shared/components/AppText";
import Button from "@/modules/shared/components/Button";
import CommentIcon from "@/modules/shared/components/icons/CommentIcon";
import HeartFilledIcon from "@/modules/shared/components/icons/HeartFilledIcon";
import HeartIcon from "@/modules/shared/components/icons/HeartIcon";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { formatCount } from "@/modules/shared/utils/formatCount";
import { View } from "react-native";
import { styles } from "./styles";

type Props = {
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  onPressLike?: () => void;
  onPressComments?: () => void;
  disabled?: boolean;
};

export default function PostActions({
  likesCount,
  commentsCount,
  isLiked,
  onPressLike,
  onPressComments,
  disabled,
}: Props) {
  const { colors } = useTheme();

  const likeContentColor = isLiked
    ? colors.chipActiveText
    : disabled
      ? colors.chipTextDisabled
      : colors.chipText;
  const commentContentColor = colors.chipText;

  return (
    <View style={styles.container}>
      <Button
        variant="action"
        tone={isLiked ? "active" : "default"}
        onPress={onPressLike}
        disabled={disabled}
      >
        {isLiked ? (
          <HeartFilledIcon size={22} color={likeContentColor} />
        ) : (
          <HeartIcon size={22} color={likeContentColor} />
        )}
        <AppText variant="captionMedium" color={likeContentColor}>
          {formatCount(likesCount)}
        </AppText>
      </Button>
      <Button variant="action" onPress={onPressComments}>
        <CommentIcon size={22} color={commentContentColor} />
        <AppText variant="captionMedium" color={commentContentColor}>
          {formatCount(commentsCount)}
        </AppText>
      </Button>
    </View>
  );
}
