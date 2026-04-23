import type { FeedPage } from "@/modules/feed/types/feed.types";
import { apiClient } from "@/modules/shared/api/client";

export type FetchFeedParams = {
  cursor?: string | null;
  limit?: number;
  simulateError?: boolean;
};

export async function fetchFeed({
  cursor,
  limit = 20,
  simulateError = false,
}: FetchFeedParams = {}): Promise<FeedPage> {
  const { data } = await apiClient.get<FeedPage>("/posts", {
    params: {
      limit,
      ...(cursor ? { cursor } : {}),
      ...(simulateError ? { simulate_error: true } : {}),
    },
  });

  return data;
}
