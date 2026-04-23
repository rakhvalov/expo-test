import Sticker from "@/assets/illustrations/sticker.svg";
import FeedError from "@/modules/feed/components/FeedError";
import { useFeed } from "@/modules/feed/hooks/useFeed";
import PostCard from "@/modules/post/components/PostCard";
import PostCardSkeleton from "@/modules/post/components/PostCardSkeleton";
import StatusView from "@/modules/shared/components/StatusView";
import { useTheme } from "@/modules/shared/providers/ThemeProvider";
import { useStores } from "@/modules/shared/store/store.context";
import { FlashList } from "@shopify/flash-list";
import { observer } from "mobx-react-lite";
import { useCallback } from "react";
import { ActivityIndicator, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";

const SKELETON_KEYS = ["s1", "s2", "s3"] as const;

const renderItem = ({ item }: { item: string }) => <PostCard id={item} />;
const keyExtractor = (item: string) => item;
const ItemSeparator = () => <View style={styles.cardSpacer} />;

const Feed = observer(function Feed() {
  const { colors } = useTheme();
  const { ui } = useStores();

  const {
    ids,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeed();

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRefresh = useCallback(async () => {
    ui.setRefreshing(true);
    try {
      await refetch();
    } finally {
      ui.setRefreshing(false);
    }
  }, [ui, refetch]);

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {isLoading ? (
        <View style={styles.skeletonList}>
          {SKELETON_KEYS.map((key) => (
            <PostCardSkeleton key={key} />
          ))}
        </View>
      ) : isError && ids.length === 0 ? (
        <FeedError onRetry={() => refetch()} />
      ) : (
        <FlashList
          data={ids}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.4}
          refreshControl={
            <RefreshControl
              refreshing={ui.isRefreshing}
              onRefresh={handleRefresh}
              tintColor={colors.accent}
            />
          }
          ListEmptyComponent={
            <StatusView
              illustration={<Sticker width={160} height={160} />}
              title="По вашему запросу ничего не найдено"
              actionLabel="На главную"
              onAction={() => refetch()}
              style={styles.emptyState}
            />
          }
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footer}>
                <ActivityIndicator color={colors.accent} />
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
});

export default Feed;
