import { useStores } from "@/modules/shared/store/store.context";
import type { ObservablePost } from "@/modules/post/store";

export function usePost(id: string): ObservablePost | undefined {
  const { posts } = useStores();
  return posts.get(id);
}
