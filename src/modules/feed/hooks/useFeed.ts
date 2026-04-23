import { fetchFeed } from "@/modules/feed/api/feed.api";
import type { FeedPage } from "@/modules/feed/types/feed.types";
import { useStores } from "@/modules/shared/store/store.context";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { runInAction } from "mobx";
import { useEffect, useMemo } from "react";

export const feedQueryKey = ["feed"] as const;

export function useFeed() {
  const { posts: postsStore } = useStores();

  const query = useInfiniteQuery<
    FeedPage,
    Error,
    { pages: FeedPage[]; pageParams: (string | null)[] },
    typeof feedQueryKey,
    string | null
  >({
    queryKey: feedQueryKey,
    initialPageParam: null,
    queryFn: ({ pageParam }) => fetchFeed({ cursor: pageParam, limit: 20 }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextCursor : undefined,
    staleTime: 60_000,
  });

  const lastPage = query.data?.pages[query.data.pages.length - 1];

  useEffect(() => {
    if (!lastPage) return;
    runInAction(() => {
      postsStore.hydrate(lastPage.posts);
    });
    const urls = lastPage.posts
      .map((p) => p.coverUrl)
      .filter((u): u is string => Boolean(u));
    if (urls.length) {
      void Image.prefetch(urls, "memory-disk");
    }
  }, [lastPage, postsStore]);

  const ids = useMemo<string[]>(
    () =>
      query.data?.pages.flatMap((p) => p.posts.map((post) => post.id)) ?? [],
    [query.data],
  );

  return { ...query, ids };
}
