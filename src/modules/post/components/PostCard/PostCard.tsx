import Sticker from "@/assets/illustrations/sticker.svg";
import { usePost } from "@/modules/post/hooks/usePost";
import AppText from "@/modules/shared/components/AppText";
import Avatar from "@/modules/shared/components/Avatar";
import Button from "@/modules/shared/components/Button";
import StatusView from "@/modules/shared/components/StatusView";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { useStores } from "@/modules/shared/store/store.context";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { observer } from "mobx-react-lite";
import { memo, useEffect, useMemo, useReducer, useRef } from "react";
import { Pressable, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import LikeBurst, { type LikeBurstHandle } from "../LikeBurst";
import PaidOverlay from "../PaidOverlay";
import { PostActionsObserver } from "../PostActions";
import { styles } from "./styles";

type Props = {
  id: string;
  onPress?: (id: string) => void;
  onPressDonate?: (id: string) => void;
  onPressComments?: (id: string) => void;
};

const PREVIEW_COLLAPSED_LINES = 2;

type LocalState = {
  expanded: boolean;
  isTruncated: boolean;
  imageFailed: boolean;
  imageAttempt: number;
};

type LocalAction =
  | { type: "expand" }
  | { type: "truncated" }
  | { type: "imageFail" }
  | { type: "imageRetry" };

const initial: LocalState = {
  expanded: false,
  isTruncated: false,
  imageFailed: false,
  imageAttempt: 0,
};

function reducer(state: LocalState, a: LocalAction): LocalState {
  switch (a.type) {
    case "expand":
      return { ...state, expanded: true };
    case "truncated":
      return state.isTruncated ? state : { ...state, isTruncated: true };
    case "imageFail":
      return state.imageFailed ? state : { ...state, imageFailed: true };
    case "imageRetry":
      return {
        ...state,
        imageFailed: false,
        imageAttempt: state.imageAttempt + 1,
      };
  }
}

const PostCardInner = observer(function PostCardInner({
  id,
  onPress,
  onPressDonate,
  onPressComments,
}: Props) {
  const { colors } = useTheme();
  const { posts } = useStores();
  const post = usePost(id);

  const [state, dispatch] = useReducer(reducer, initial);
  const likeBurstRef = useRef<LikeBurstHandle>(null);

  const isPaid = post?.tier === "paid";
  const liked = post?.isLiked ?? false;

  const doubleTapGesture = useMemo(
    () =>
      Gesture.Tap()
        .numberOfTaps(2)
        .runOnJS(true)
        .onEnd(() => {
          likeBurstRef.current?.trigger(!liked);
          void posts.toggleLike(id);
        }),
    [posts, id, liked],
  );

  useEffect(() => {
    return () => {
      likeBurstRef.current = null;
    };
  }, []);

  if (!post) return null;

  return (
    <Pressable
      onPress={() => onPress?.(id)}
      style={[styles.container, { backgroundColor: colors.surface }]}
    >
      <View style={styles.header}>
        <Avatar
          uri={post.author.avatarUrl}
          name={post.author.displayName}
          size={40}
        />
        <AppText variant="h3" numberOfLines={1} style={styles.authorName}>
          {post.author.displayName}
        </AppText>
      </View>

      {isPaid ? (
        <>
          <PaidOverlay
            coverUrl={post.coverUrl}
            recyclingKey={post.id}
            onPressDonate={() => onPressDonate?.(id)}
          />
          <View style={styles.paidSkeleton}>
            <View
              style={[
                styles.paidSkeletonTop,
                { backgroundColor: colors.skeleton },
              ]}
            />
            <View
              style={[
                styles.paidSkeletonBottom,
                { backgroundColor: colors.skeleton },
              ]}
            />
          </View>
        </>
      ) : state.imageFailed ? (
        <StatusView
          illustration={<Sticker width={112} height={112} />}
          title="Не удалось загрузить публикацию"
          actionLabel="Повторить"
          onAction={() => dispatch({ type: "imageRetry" })}
        />
      ) : (
        <>
          {post.coverUrl ? (
            <GestureDetector gesture={doubleTapGesture}>
              <View style={styles.coverWrapper}>
                <Image
                  key={state.imageAttempt}
                  source={{ uri: post.coverUrl }}
                  style={[styles.cover, { backgroundColor: colors.skeleton }]}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                  recyclingKey={post.id}
                  transition={200}
                  onError={() => dispatch({ type: "imageFail" })}
                />
                <LikeBurst
                  ref={likeBurstRef}
                  filledColor={colors.like}
                  outlineColor={colors.onAccent}
                />
              </View>
            </GestureDetector>
          ) : null}

          <View style={styles.body}>
            {post.title ? (
              <AppText variant="h2" numberOfLines={2}>
                {post.title}
              </AppText>
            ) : null}

            <View style={styles.previewWrapper}>
              {!state.expanded && !state.isTruncated ? (
                <AppText
                  variant="bodyMedium"
                  style={styles.previewMeasure}
                  onTextLayout={(e) => {
                    if (e.nativeEvent.lines.length > PREVIEW_COLLAPSED_LINES) {
                      dispatch({ type: "truncated" });
                    }
                  }}
                >
                  {post.preview}
                </AppText>
              ) : null}

              <AppText
                variant="bodyMedium"
                style={styles.preview}
                numberOfLines={
                  state.expanded ? undefined : PREVIEW_COLLAPSED_LINES
                }
              >
                {state.expanded ? post.body : post.preview}
              </AppText>

              {state.isTruncated && !state.expanded ? (
                <View style={styles.showMoreOverlay} pointerEvents="box-none">
                  <LinearGradient
                    colors={[colors.surfaceTransparent, colors.surface]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.showMoreFade}
                    pointerEvents="none"
                  />
                  <Button
                    variant="link"
                    onPress={() => dispatch({ type: "expand" })}
                    style={[
                      styles.showMoreButton,
                      { backgroundColor: colors.surface },
                    ]}
                  >
                    Показать ещё
                  </Button>
                </View>
              ) : null}
            </View>
          </View>

          <View style={styles.footer}>
            <PostActionsObserver
              id={id}
              onPressComments={
                onPressComments ? () => onPressComments(id) : undefined
              }
            />
          </View>
        </>
      )}
    </Pressable>
  );
});

const PostCard = memo(function PostCard(props: Props) {
  return <PostCardInner key={props.id} {...props} />;
});

export default PostCard;
