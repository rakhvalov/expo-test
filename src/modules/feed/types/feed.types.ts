import type { Post } from "@/modules/post/types/post.types";

export type FeedPage = {
  posts: Post[];
  hasMore: boolean;
  nextCursor: string | null;
};
